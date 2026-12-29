import { createCipheriv, createDecipheriv, randomBytes, scryptSync } from 'crypto';
import { promises as fs } from 'fs';
import path from 'path';

import { requireMongoOrLocal } from '@/lib/data-service';

export type SiteMemoryInput = {
	name: string;
	url: string;
	adminId?: string;
	password?: string;
	notes?: string;
};

export type SiteMemoryItem = {
	_id: string;
	name: string;
	url: string;
	adminId: string;
	password: string;
	notes: string;
	createdAt?: string;
	updatedAt?: string;
};

type StoredSite = Omit<SiteMemoryItem, 'password'> & { password: string };

const DATA_FILE = path.join(process.cwd(), 'data', 'site-memory.json');
const PREFIX = 'enc:v1:';

const STARTER_SITES: SiteMemoryInput[] = [
	{ name: 'Node Concept', url: 'https://nodeconcept.vercel.app/' },
	{ name: 'JS Concept', url: 'https://jsconcept.vercel.app/' },
];

function secretKey() {
	const secret = process.env.JWT_SECRET;
	if (!secret) throw new Error('JWT_SECRET is not set');
	return scryptSync(secret, 'site-memory-v1', 32);
}

function encryptSecret(plain: string) {
	if (!plain) return '';
	const iv = randomBytes(12);
	const cipher = createCipheriv('aes-256-gcm', secretKey(), iv);
	const encrypted = Buffer.concat([cipher.update(plain, 'utf8'), cipher.final()]);
	const tag = cipher.getAuthTag();
	return `${PREFIX}${iv.toString('base64url')}:${tag.toString('base64url')}:${encrypted.toString('base64url')}`;
}

function decryptSecret(value: string) {
	if (!value) return '';
	if (!value.startsWith(PREFIX)) return value;
	const [, , ivPart, tagPart, dataPart] = value.split(':');
	if (!ivPart || !tagPart || !dataPart) return '';
	const decipher = createDecipheriv('aes-256-gcm', secretKey(), Buffer.from(ivPart, 'base64url'));
	decipher.setAuthTag(Buffer.from(tagPart, 'base64url'));
	return Buffer.concat([
		decipher.update(Buffer.from(dataPart, 'base64url')),
		decipher.final(),
	]).toString('utf8');
}

function normalizeUrl(url: string) {
	const trimmed = url.trim();
	if (!trimmed) return '';
	if (/^https?:\/\//i.test(trimmed)) return trimmed;
	return `https://${trimmed}`;
}

function toPublic(item: StoredSite): SiteMemoryItem {
	return {
		_id: String(item._id),
		name: item.name,
		url: item.url,
		adminId: item.adminId || '',
		password: decryptSecret(item.password || ''),
		notes: item.notes || '',
		createdAt: item.createdAt,
		updatedAt: item.updatedAt,
	};
}

function toStored(input: SiteMemoryInput, existingPassword = '') {
	return {
		name: input.name.trim(),
		url: normalizeUrl(input.url),
		adminId: String(input.adminId || '').trim(),
		password:
			input.password === undefined
				? existingPassword
				: encryptSecret(String(input.password)),
		notes: String(input.notes || '').trim(),
	};
}

async function readLocal(): Promise<StoredSite[] | null> {
	try {
		return JSON.parse(await fs.readFile(DATA_FILE, 'utf8')) as StoredSite[];
	} catch (error) {
		if ((error as NodeJS.ErrnoException).code === 'ENOENT') return null;
		throw error;
	}
}

async function writeLocal(items: StoredSite[]) {
	await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
	await fs.writeFile(DATA_FILE, JSON.stringify(items, null, 2), 'utf8');
}

function starterRows(): StoredSite[] {
	const now = new Date().toISOString();
	return STARTER_SITES.map((site, index) => ({
		_id: `memory_${index + 1}`,
		name: site.name,
		url: site.url,
		adminId: '',
		password: '',
		notes: '',
		createdAt: now,
		updatedAt: now,
	}));
}

async function siteModel() {
	return (await requireMongoOrLocal())?.SiteMemory ?? null;
}

async function ensureLocal(): Promise<StoredSite[]> {
	const existing = await readLocal();
	if (existing) return existing;
	const seeded = starterRows();
	await writeLocal(seeded);
	return seeded;
}

export async function listSiteMemory(): Promise<SiteMemoryItem[]> {
	const Model = await siteModel();
	if (Model) {
		const count = await Model.countDocuments();
		if (count === 0) await Model.insertMany(STARTER_SITES.map((site) => toStored(site)));
		const items = await Model.find().sort({ createdAt: 1 }).lean();
		return items.map((item) => toPublic(item as StoredSite));
	}
	return (await ensureLocal()).map(toPublic);
}

export async function createSiteMemory(input: SiteMemoryInput): Promise<SiteMemoryItem> {
	const stored = toStored(input);
	const Model = await siteModel();
	if (Model) return toPublic((await Model.create(stored)).toObject());
	const items = await ensureLocal();
	const created: StoredSite = {
		...stored,
		_id: `memory_${Date.now()}`,
		createdAt: new Date().toISOString(),
		updatedAt: new Date().toISOString(),
	};
	await writeLocal([...items, created]);
	return toPublic(created);
}

export async function updateSiteMemory(
	id: string,
	input: Partial<SiteMemoryInput>
): Promise<SiteMemoryItem | null> {
	const Model = await siteModel();
	if (Model) {
		const existing = await Model.findById(id).lean();
		if (!existing) return null;
		const next = toStored(
			{
				name: input.name ?? existing.name,
				url: input.url ?? existing.url,
				adminId: input.adminId ?? existing.adminId,
				password: input.password,
				notes: input.notes ?? existing.notes,
			},
			existing.password || ''
		);
		const updated = await Model.findByIdAndUpdate(id, next, { new: true }).lean();
		return updated ? toPublic(updated as StoredSite) : null;
	}

	const items = await ensureLocal();
	const index = items.findIndex((item) => item._id === id);
	if (index === -1) return null;
	const current = items[index];
	items[index] = {
		...current,
		...toStored(
			{
				name: input.name ?? current.name,
				url: input.url ?? current.url,
				adminId: input.adminId ?? current.adminId,
				password: input.password,
				notes: input.notes ?? current.notes,
			},
			current.password
		),
		_id: id,
		updatedAt: new Date().toISOString(),
	};
	await writeLocal(items);
	return toPublic(items[index]);
}

export async function deleteSiteMemory(id: string) {
	const Model = await siteModel();
	if (Model) return Boolean(await Model.findByIdAndDelete(id));
	const items = await ensureLocal();
	const next = items.filter((item) => item._id !== id);
	if (next.length === items.length) return false;
	await writeLocal(next);
	return true;
}

export function parseSiteMemoryInput(body: unknown, partial = false) {
	const data = (body || {}) as Record<string, unknown>;
	const name = String(data.name || '').trim();
	const url = normalizeUrl(String(data.url || ''));
	if (!partial && (!name || !url)) {
		return { error: 'Name and website URL are required' };
	}
	if (url) {
		try {
			const parsed = new URL(url);
			if (!['http:', 'https:'].includes(parsed.protocol)) {
				return { error: 'Website URL must start with http or https' };
			}
		} catch {
			return { error: 'Enter a valid website URL' };
		}
	}
	return {
		value: {
			...(name ? { name } : {}),
			...(url ? { url } : {}),
			adminId: String(data.adminId || '').trim(),
			password: data.password === undefined ? undefined : String(data.password),
			notes: String(data.notes || '').trim(),
		} as Partial<SiteMemoryInput> & SiteMemoryInput,
	};
}
