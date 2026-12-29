import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { createSiteMemory, listSiteMemory, parseSiteMemoryInput } from '@/lib/site-memory';

export async function GET(request: NextRequest) {
	if (!(await requireAdmin(request))) {
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
	}
	try {
		return NextResponse.json(await listSiteMemory());
	} catch (error) {
		console.error('site memory list failed', error);
		return NextResponse.json({ error: 'Could not load saved websites' }, { status: 500 });
	}
}

export async function POST(request: NextRequest) {
	if (!(await requireAdmin(request))) {
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
	}
	const parsed = parseSiteMemoryInput(await request.json().catch(() => null));
	if (!parsed.value) {
		return NextResponse.json({ error: parsed.error }, { status: 400 });
	}
	try {
		return NextResponse.json(await createSiteMemory(parsed.value), { status: 201 });
	} catch (error) {
		console.error('site memory create failed', error);
		return NextResponse.json({ error: 'Could not save website' }, { status: 500 });
	}
}
