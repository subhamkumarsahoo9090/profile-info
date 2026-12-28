import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { parseUserInput } from '@/lib/user-input';
import { createUser, listUsers } from '@/lib/users';

export async function GET(request: NextRequest) {
	if (!(await requireAdmin(request))) {
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
	}
	try {
		return NextResponse.json(await listUsers());
	} catch (error) {
		console.error('user list failed', error);
		return NextResponse.json({ error: 'Could not load users' }, { status: 500 });
	}
}

export async function POST(request: NextRequest) {
	if (!(await requireAdmin(request))) {
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
	}
	const input = parseUserInput(await request.json().catch(() => null));
	if (!input.value) return NextResponse.json({ error: input.error }, { status: 400 });
	try {
		const user = await createUser(input.value);
		if (!user) return NextResponse.json({ error: 'A user with this email already exists' }, { status: 409 });
		return NextResponse.json(user, { status: 201 });
	} catch (error) {
		console.error('user create failed', error);
		return NextResponse.json({ error: 'Could not create user' }, { status: 500 });
	}
}
