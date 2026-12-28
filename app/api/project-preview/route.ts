import { createHash } from 'crypto';
import { promises as fs } from 'fs';
import os from 'os';
import path from 'path';
import { NextRequest, NextResponse } from 'next/server';

import { getPageItems } from '@/lib/page-data';
import { parseSiteUrl, siteHomepage } from '@/lib/project-preview';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const TTL = 24 * 60 * 60 * 1000;
const FAIL_TTL = 10 * 60 * 1000;
const CACHE_DIR = path.join(os.tmpdir(), 'portfolio-project-previews');
// mShots returns this placeholder image when it cannot capture a site.
const FAILED_SHOT = '56b50c0f09a1938fa2ecedd080a51a80';

type Entry = { data: Buffer | null; at: number };
type Result = Buffer | null | 'pending';
type Store = { entries: Map<string, Entry>; pending: Map<string, Promise<Result>> };

const globalStore = globalThis as typeof globalThis & { __projectPreviews?: Store };
const store: Store = (globalStore.__projectPreviews ??= { entries: new Map(), pending: new Map() });

const hash = (value: string | Buffer, algo = 'sha1') => createHash(algo).update(value).digest('hex');
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function capture(target: string): Promise<Buffer | null | 'pending'> {
	const endpoint = `https://s.wordpress.com/mshots/v1/${encodeURIComponent(target)}?w=800&h=500`;
	const deadline = Date.now() + 25_000;
	while (Date.now() < deadline) {
		const res = await fetch(endpoint, {
			redirect: 'manual',
			cache: 'no-store',
			signal: AbortSignal.timeout(10_000),
		});
		if (res.status === 200 && res.headers.get('content-type')?.startsWith('image/')) {
			const data = Buffer.from(await res.arrayBuffer());
			return hash(data, 'md5') === FAILED_SHOT ? null : data;
		}
		await res.body?.cancel();
		if (res.status < 300 || res.status >= 400) return null;
		await sleep(2500);
	}
	return 'pending';
}

async function homepageMissing(home: string) {
	try {
		const res = await fetch(home, {
			cache: 'no-store',
			signal: AbortSignal.timeout(6000),
			headers: { 'user-agent': 'Mozilla/5.0' },
		});
		await res.body?.cancel();
		return res.status === 404 || res.status === 410;
	} catch {
		return false;
	}
}

async function load(home: string, fallback: string) {
	const file = path.join(CACHE_DIR, `${hash(home)}.jpg`);
	try {
		const stat = await fs.stat(file);
		if (Date.now() - stat.mtimeMs < TTL) return await fs.readFile(file);
	} catch {}

	const target = fallback !== home && (await homepageMissing(home)) ? fallback : home;
	const data = await capture(target).catch(() => null);
	if (data && data !== 'pending') {
		try {
			await fs.mkdir(CACHE_DIR, { recursive: true });
			await fs.writeFile(file, data);
		} catch {}
		return data;
	}
	return fs.readFile(file).catch(() => data);
}

export async function GET(request: NextRequest) {
	const home = request.nextUrl.searchParams.get('url');
	const projects = await getPageItems('projects');
	const project = home ? projects.find((item) => siteHomepage(item.link) === home) : undefined;
	if (!home || !project) return new NextResponse('Not found', { status: 404 });

	const cached = store.entries.get(home);
	let data: Result;
	if (cached && Date.now() - cached.at < (cached.data ? TTL : FAIL_TTL)) {
		data = cached.data;
	} else {
		let job = store.pending.get(home);
		if (!job) {
			job = load(home, parseSiteUrl(project.link)!.href).then((result) => {
				if (result !== 'pending') store.entries.set(home, { data: result, at: Date.now() });
				store.pending.delete(home);
				return result;
			});
			store.pending.set(home, job);
		}
		data = await job;
	}

	if (data === 'pending') {
		return new NextResponse('Preview is being generated', {
			status: 503,
			headers: { 'Cache-Control': 'no-store' },
		});
	}
	if (!data) {
		return new NextResponse('Preview unavailable', {
			status: 404,
			headers: { 'Cache-Control': 'public, max-age=300' },
		});
	}
	return new NextResponse(new Uint8Array(data), {
		headers: {
			'Content-Type': 'image/jpeg',
			'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
		},
	});
}
