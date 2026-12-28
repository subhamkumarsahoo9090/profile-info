import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { NextRequest } from 'next/server';
import { findUserById, type PublicUser } from '@/lib/users';

const COOKIE_NAME = 'admin_token';

function getSecret() {
	const secret = process.env.JWT_SECRET;
	if (!secret) throw new Error('JWT_SECRET is not set');
	return new TextEncoder().encode(secret);
}

export async function createSessionToken(user: PublicUser) {
	return new SignJWT({ role: user.role })
		.setProtectedHeader({ alg: 'HS256' })
		.setSubject(user.id)
		.setIssuedAt()
		.setExpirationTime('7d')
		.sign(getSecret());
}

// Loads the current user from storage so deleted accounts lose access immediately.
export async function getSessionUser(request?: NextRequest): Promise<PublicUser | null> {
	const token = request?.cookies.get(COOKIE_NAME)?.value || (await cookies()).get(COOKIE_NAME)?.value;
	if (!token) return null;
	try {
		const { payload } = await jwtVerify(token, getSecret());
		return payload.sub ? await findUserById(payload.sub) : null;
	} catch {
		return null;
	}
}

export async function setAdminCookie(token: string) {
	const cookieStore = await cookies();
	cookieStore.set(COOKIE_NAME, token, {
		httpOnly: true,
		secure: process.env.NODE_ENV === 'production',
		sameSite: 'lax',
		path: '/',
		maxAge: 60 * 60 * 24 * 7,
	});
}

export async function clearAdminCookie() {
	const cookieStore = await cookies();
	cookieStore.delete(COOKIE_NAME);
}

export async function requireAdmin(request?: NextRequest) {
	return (await getSessionUser(request))?.role === 'admin';
}
