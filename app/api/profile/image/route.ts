import { NextRequest, NextResponse } from 'next/server';
import { getProfile } from '@/lib/data-service';
import { imageVersion, parseUploadedImage } from '@/lib/profile-image';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
	const profile = await getProfile();
	const value = profile?.image;
	const image = parseUploadedImage(value);
	if (!image) return new NextResponse('Not found', { status: 404 });

	const current = request.nextUrl.searchParams.get('v') === imageVersion(value);
	return new NextResponse(new Uint8Array(Buffer.from(image.base64, 'base64')), {
		headers: {
			'Content-Type': image.type,
			'Cache-Control': current ? 'public, max-age=31536000, immutable' : 'no-store',
			'X-Content-Type-Options': 'nosniff',
		},
	});
}
