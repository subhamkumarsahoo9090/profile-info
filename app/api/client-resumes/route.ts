import { NextRequest, NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import { createClientResume, listClientResumes } from '@/lib/data-service';

export async function GET(request: NextRequest) {
	const user = await getSessionUser(request);
	if (!user) {
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
	}
	try {
		return NextResponse.json(await listClientResumes(user));
	} catch (error) {
		console.error('client resume list failed', error);
		return NextResponse.json({ error: 'Could not load client resumes' }, { status: 500 });
	}
}

export async function POST(request: NextRequest) {
	const user = await getSessionUser(request);
	if (!user) {
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
	}
	try {
		const body = await request.json().catch(() => ({}));
		return NextResponse.json(await createClientResume(user, body || {}), { status: 201 });
	} catch (error) {
		console.error('client resume create failed', error);
		return NextResponse.json({ error: 'Could not create client resume' }, { status: 500 });
	}
}
