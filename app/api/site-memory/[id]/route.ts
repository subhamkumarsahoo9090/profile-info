import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { deleteSiteMemory, parseSiteMemoryInput, updateSiteMemory } from '@/lib/site-memory';

type Context = { params: Promise<{ id: string }> };

export async function PUT(request: NextRequest, context: Context) {
	if (!(await requireAdmin(request))) {
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
	}
	const parsed = parseSiteMemoryInput(await request.json().catch(() => null), true);
	if (!parsed.value) {
		return NextResponse.json({ error: parsed.error }, { status: 400 });
	}
	try {
		const { id } = await context.params;
		const updated = await updateSiteMemory(id, parsed.value);
		if (!updated) return NextResponse.json({ error: 'Not found' }, { status: 404 });
		return NextResponse.json(updated);
	} catch (error) {
		console.error('site memory update failed', error);
		return NextResponse.json({ error: 'Could not update website' }, { status: 500 });
	}
}

export async function DELETE(request: NextRequest, context: Context) {
	if (!(await requireAdmin(request))) {
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
	}
	try {
		const { id } = await context.params;
		const deleted = await deleteSiteMemory(id);
		if (!deleted) return NextResponse.json({ error: 'Not found' }, { status: 404 });
		return NextResponse.json({ success: true });
	} catch (error) {
		console.error('site memory delete failed', error);
		return NextResponse.json({ error: 'Could not delete website' }, { status: 500 });
	}
}
