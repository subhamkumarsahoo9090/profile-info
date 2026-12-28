export function parseUserInput(body: Record<string, unknown> | null, partial = false) {
	const name = String(body?.name ?? '').trim();
	const email = String(body?.email ?? '').trim().toLowerCase();
	const password = String(body?.password ?? '');

	if (!partial && !name) return { error: 'Name is required' };
	if (!partial || email) {
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'Enter a valid email' };
	}
	if ((!partial || password) && password.length < 6) {
		return { error: 'Password must be at least 6 characters' };
	}
	return { value: { name, email, password } };
}
