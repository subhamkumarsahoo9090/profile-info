import { NextRequest, NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import { deleteClientResume, getClientResume, updateClientResume } from '@/lib/data-service';
import type { PublicUser } from '@/lib/users';

type Context = { params: Promise<{ id: string }> };

async function handle(
	request: NextRequest,
	context: Context,
	action: (user: PublicUser, id: string) => Promise<unknown>
) {
	const user = await getSessionUser(request);
	if (!user) {
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
	}
	try {
		const { id } = await context.params;
		const result = await action(user, id);
		if (!result) return NextResponse.json({ error: 'Not found' }, { status: 404 });
		return NextResponse.json(result === true ? { success: true } : result);
	} catch (error) {
		console.error('client resume request failed', error);
		return NextResponse.json({ error: 'Client resume request failed' }, { status: 500 });
	}
}

export function GET(request: NextRequest, context: Context) {
	return handle(request, context, getClientResume);
}

export function PUT(request: NextRequest, context: Context) {
	return handle(request, context, async (user, id) => updateClientResume(user, id, await request.json()));
}

export function DELETE(request: NextRequest, context: Context) {
	return handle(request, context, deleteClientResume);
}
