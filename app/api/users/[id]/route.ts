import { NextRequest, NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import { parseUserInput } from '@/lib/user-input';
import { deleteUser, findUserById, updateUser } from '@/lib/users';

type Context = { params: Promise<{ id: string }> };

export async function PUT(request: NextRequest, { params }: Context) {
	const admin = await getSessionUser(request);
	if (admin?.role !== 'admin') {
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
	}
	const input = parseUserInput(await request.json().catch(() => null), true);
	if (!input.value) return NextResponse.json({ error: input.error }, { status: 400 });
	try {
		const { id } = await params;
		const user = await updateUser(id, input.value);
		if (user === 'conflict') {
			return NextResponse.json({ error: 'A user with this email already exists' }, { status: 409 });
		}
		if (!user) return NextResponse.json({ error: 'Not found' }, { status: 404 });
		return NextResponse.json(user);
	} catch (error) {
		console.error('user update failed', error);
		return NextResponse.json({ error: 'Could not update user' }, { status: 500 });
	}
}

export async function DELETE(request: NextRequest, { params }: Context) {
	const admin = await getSessionUser(request);
	if (admin?.role !== 'admin') {
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
	}
	try {
		const { id } = await params;
		const target = await findUserById(id);
		if (!target) return NextResponse.json({ error: 'Not found' }, { status: 404 });
		if (target.role === 'admin') {
			return NextResponse.json({ error: 'The admin account cannot be deleted' }, { status: 400 });
		}
		await deleteUser(id);
		return NextResponse.json({ success: true });
	} catch (error) {
		console.error('user delete failed', error);
		return NextResponse.json({ error: 'Could not delete user' }, { status: 500 });
	}
}
