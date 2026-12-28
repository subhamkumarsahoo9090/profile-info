import { createHash } from 'crypto';

export const MAX_PROFILE_IMAGE_LENGTH = 2_000_000;

const DATA_URL = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/]+={0,2})$/;

export function parseUploadedImage(value: unknown) {
	if (typeof value !== 'string') return null;
	const match = DATA_URL.exec(value);
	if (!match) return null;
	return { type: match[1], base64: match[2] };
}

export function imageVersion(value: string) {
	return createHash('sha1').update(value).digest('hex').slice(0, 12);
}

// Keeps large uploaded images out of the rendered page payload.
export function publicImageSrc(value: string) {
	return parseUploadedImage(value) ? `/api/profile/image?v=${imageVersion(value)}` : value;
}
