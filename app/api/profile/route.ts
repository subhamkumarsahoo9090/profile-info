import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { getProfile, saveProfile } from '@/lib/data-service';
import { MAX_PROFILE_IMAGE_LENGTH, parseUploadedImage } from '@/lib/profile-image';

export async function GET() {
	const profile = await getProfile();
	return NextResponse.json(profile);
}

export async function PUT(request: NextRequest) {
	if (!(await requireAdmin(request))) {
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
	}
	const body = await request.json();
	if (typeof body.image === 'string' && body.image.startsWith('data:')) {
		if (!parseUploadedImage(body.image) || body.image.length > MAX_PROFILE_IMAGE_LENGTH) {
			return NextResponse.json({ error: 'Invalid or too large image' }, { status: 400 });
		}
	}
	const profile = await saveProfile(body);
	return NextResponse.json(profile);
}
