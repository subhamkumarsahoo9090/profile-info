import { promises as fs } from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';

import { requireMongoOrLocal } from '@/lib/data-service';

export type UserRole = 'admin' | 'user';

type StoredUser = {
	_id: string;
	name: string;
	email: string;
	passwordHash: string;
	role: UserRole;
	createdAt?: string | Date;
};

export type PublicUser = {
	id: string;
	name: string;
	email: string;
	role: UserRole;
	createdAt?: string | Date;
};

const USERS_FILE = path.join(process.cwd(), 'data', 'users.json');

async function readLocalUsers(): Promise<StoredUser[]> {
	try {
		return JSON.parse(await fs.readFile(USERS_FILE, 'utf8'));
	} catch (error) {
		if ((error as NodeJS.ErrnoException).code === 'ENOENT') return [];
		throw error;
	}
}

async function writeLocalUsers(users: StoredUser[]) {
	await fs.mkdir(path.dirname(USERS_FILE), { recursive: true });
	await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2), 'utf8');
}

async function userModel() {
	return (await requireMongoOrLocal())?.User ?? null;
}

const isObjectId = (id: string) => /^[a-f\d]{24}$/i.test(id);
const normalizeEmail = (email: string) => email.trim().toLowerCase();

function toPublic(user: StoredUser): PublicUser {
	return {
		id: String(user._id),
		name: user.name,
		email: user.email,
		role: user.role === 'admin' ? 'admin' : 'user',
		createdAt: user.createdAt,
	};
}

async function findByEmail(email: string): Promise<StoredUser | null> {
	const Model = await userModel();
	const key = normalizeEmail(email);
	if (Model) return Model.findOne({ email: key }).lean();
	return (await readLocalUsers()).find((user) => user.email === key) ?? null;
}

export async function findUserById(id: string): Promise<PublicUser | null> {
	const Model = await userModel();
	const user: StoredUser | null | undefined = Model
		? isObjectId(id)
			? await Model.findById(id).lean()
			: null
		: (await readLocalUsers()).find((item) => item._id === id);
	return user ? toPublic(user) : null;
}

export async function authenticateUser(email: string, password: string) {
	const user = await findByEmail(email);
	if (!user || !(await bcrypt.compare(password, user.passwordHash))) return null;
	return toPublic(user);
}

export async function listUsers() {
	const Model = await userModel();
	const users: StoredUser[] = Model ? await Model.find().sort({ createdAt: 1 }).lean() : await readLocalUsers();
	return users.map(toPublic);
}

export async function createUser({ name, email, password }: { name: string; email: string; password: string }) {
	if (await findByEmail(email)) return null;
	const data = {
		name: name.trim(),
		email: normalizeEmail(email),
		passwordHash: await bcrypt.hash(password, 10),
		role: 'user' as const,
	};
	const Model = await userModel();
	if (Model) return toPublic((await Model.create(data)).toObject());
	const users = await readLocalUsers();
	const created: StoredUser = { ...data, _id: `user_${Date.now()}`, createdAt: new Date().toISOString() };
	await writeLocalUsers([...users, created]);
	return toPublic(created);
}

export async function updateUser(
	id: string,
	changes: { name?: string; email?: string; password?: string }
): Promise<PublicUser | 'conflict' | null> {
	const existing = await findUserById(id);
	if (!existing) return null;
	const update: Partial<StoredUser> = {};
	if (changes.name) update.name = changes.name.trim();
	if (changes.email) {
		update.email = normalizeEmail(changes.email);
		const other = await findByEmail(update.email);
		if (other && String(other._id) !== id) return 'conflict';
	}
	if (changes.password) update.passwordHash = await bcrypt.hash(changes.password, 10);

	const Model = await userModel();
	if (Model) {
		const updated = await Model.findByIdAndUpdate(id, update, { new: true, runValidators: true }).lean();
		return updated ? toPublic(updated) : null;
	}
	const users = await readLocalUsers();
	const index = users.findIndex((user) => user._id === id);
	if (index === -1) return null;
	users[index] = { ...users[index], ...update };
	await writeLocalUsers(users);
	return toPublic(users[index]);
}

export async function deleteUser(id: string) {
	const Model = await userModel();
	if (Model) {
		if (!isObjectId(id)) return false;
		return Boolean(await Model.findByIdAndDelete(id));
	}
	const users = await readLocalUsers();
	const next = users.filter((user) => user._id !== id);
	if (next.length === users.length) return false;
	await writeLocalUsers(next);
	return true;
}
