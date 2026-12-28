import { revalidatePath } from 'next/cache';
import {
	createLocal,
	deleteLocal,
	getLocalProfile,
	getLocalResume,
	listLocal,
	resetLocalStore,
	saveLocalProfile,
	saveLocalResume,
	updateLocal,
	readLocalClientResumes,
	writeLocalClientResumes,
} from '@/lib/local-store';
import {
	seedProfile,
	seedProjects,
	seedExperiences,
	seedEducation,
	seedSkills,
	seedCertificates,
	seedBlogPosts,
} from '@/lib/seed-data';
import { blankResume, defaultResume } from '@/lib/resume-defaults';
import type { ResumeData } from '@/types/resume';

export type Collection = 'projects' | 'experiences' | 'education' | 'skills' | 'certificates' | 'blogs';

type Mongo = typeof import('@/lib/mongo-models');

const seedMap: Record<Collection, unknown[]> = {
	projects: seedProjects,
	experiences: seedExperiences,
	education: seedEducation,
	skills: seedSkills,
	certificates: seedCertificates,
	blogs: seedBlogPosts,
};

const MONGO_TTL_MS = 60_000;
const MONGO_TIMEOUT_MS = 2500;

type MongoState = { failedAt: number; pending: Promise<Mongo | null> | null };
const globalMongo = globalThis as typeof globalThis & { __mongoState?: MongoState };
const state: MongoState = (globalMongo.__mongoState ??= { failedAt: 0, pending: null });

function markMongoDown() {
	state.failedAt = Date.now();
}

async function connectMongo(): Promise<Mongo | null> {
	let timer: ReturnType<typeof setTimeout> | undefined;
	try {
		const mongo = await import('@/lib/mongo-models');
		await Promise.race([
			mongo.connectDB(),
			new Promise((_, reject) => {
				timer = setTimeout(() => reject(new Error('Mongo timeout')), MONGO_TIMEOUT_MS);
			}),
		]);
		state.failedAt = 0;
		return mongo;
	} catch {
		markMongoDown();
		return null;
	} finally {
		clearTimeout(timer);
	}
}

async function getMongo(): Promise<Mongo | null> {
	if (!process.env.MONGODB_URI?.trim()) return null;
	if (state.failedAt && Date.now() - state.failedAt < MONGO_TTL_MS) return null;
	if (!state.pending) {
		state.pending = connectMongo().finally(() => {
			state.pending = null;
		});
	}
	return state.pending;
}

function revalidateSite() {
	revalidatePath('/', 'layout');
}

export async function listItems(collection: Collection) {
	const mongo = await getMongo();
	if (mongo) {
		try {
			const ModelRef = mongo.modelMap[collection];
			const items = await ModelRef.find().sort({ order: 1 }).lean();
			if (items.length > 0) return items;
			await ModelRef.insertMany(seedMap[collection]);
			return await ModelRef.find().sort({ order: 1 }).lean();
		} catch (error) {
			console.error('mongo list failed, using local store', error);
			markMongoDown();
		}
	}
	return listLocal(collection);
}

export async function createItem(collection: Collection, body: Record<string, unknown>) {
	const mongo = await getMongo();
	if (mongo) {
		try {
			const created = await mongo.modelMap[collection].create(body);
			revalidateSite();
			return created.toObject();
		} catch (error) {
			console.error('mongo create failed, using local store', error);
			markMongoDown();
		}
	}
	const created = await createLocal(collection, body);
	revalidateSite();
	return created;
}

export async function updateItem(
	collection: Collection,
	id: string,
	body: Record<string, unknown>
) {
	const mongo = await getMongo();
	if (mongo) {
		try {
			const updated = await mongo.modelMap[collection].findByIdAndUpdate(id, body, {
				new: true,
			});
			if (updated) {
				revalidateSite();
				return updated.toObject();
			}
		} catch (error) {
			console.error('mongo update failed, using local store', error);
			markMongoDown();
		}
	}
	const updated = await updateLocal(collection, id, body);
	revalidateSite();
	return updated;
}

export async function deleteItem(collection: Collection, id: string) {
	const mongo = await getMongo();
	if (mongo) {
		try {
			const deleted = await mongo.modelMap[collection].findByIdAndDelete(id);
			if (deleted) {
				revalidateSite();
				return true;
			}
		} catch (error) {
			console.error('mongo delete failed, using local store', error);
			markMongoDown();
		}
	}
	const deleted = await deleteLocal(collection, id);
	revalidateSite();
	return deleted;
}

const legacyLinks: Record<'github' | 'linkedin' | 'naukri', string[]> = {
	github: ['https://github.com/', 'https://github.com/subhamkumarsahoo9090'],
	linkedin: ['https://linkedin.com/in/'],
	naukri: ['https://www.naukri.com/'],
};

// Replace outdated placeholder links still stored in the database.
function withCurrentLinks<T extends { links?: Record<string, string | undefined> }>(profile: T): T {
	const links = { ...profile.links };
	for (const key of Object.keys(legacyLinks) as (keyof typeof legacyLinks)[]) {
		const value = links[key];
		if (value === undefined || legacyLinks[key].includes(value)) links[key] = seedProfile.links[key];
	}
	return { ...profile, links };
}

export async function getProfile() {
	const mongo = await getMongo();
	if (mongo) {
		try {
			const profile = await mongo.Profile.findOne().lean();
			if (profile) return withCurrentLinks(profile);
			return (await mongo.Profile.create(seedProfile)).toObject();
		} catch (error) {
			console.error('mongo profile failed, using local store', error);
			markMongoDown();
		}
	}
	return withCurrentLinks(await getLocalProfile());
}

export async function saveProfile(body: Record<string, unknown>) {
	const mongo = await getMongo();
	if (mongo) {
		try {
			let profile = await mongo.Profile.findOne();
			if (!profile) {
				profile = await mongo.Profile.create(body);
			} else {
				Object.assign(profile, body);
				await profile.save();
			}
			revalidateSite();
			return profile.toObject();
		} catch (error) {
			console.error('mongo profile save failed, using local store', error);
			markMongoDown();
		}
	}
	const profile = await saveLocalProfile(body);
	revalidateSite();
	return profile;
}

export async function getResume() {
	const mongo = await getMongo();
	if (mongo) {
		try {
			const resume = await mongo.Resume.findOne().lean();
			if (resume) return resume;
			return (await mongo.Resume.create(defaultResume)).toObject();
		} catch (error) {
			console.error('mongo resume failed, using local store', error);
			markMongoDown();
		}
	}
	return getLocalResume();
}

export async function saveResume(body: Record<string, unknown>) {
	const mongo = await getMongo();
	if (mongo) {
		try {
			let resume = await mongo.Resume.findOne();
			if (!resume) {
				resume = await mongo.Resume.create(body);
			} else {
				Object.assign(resume, body);
				await resume.save();
			}
			return resume.toObject();
		} catch (error) {
			console.error('mongo resume save failed, using local store', error);
			markMongoDown();
		}
	}
	return saveLocalResume(body);
}

const isObjectId = (id: string) => /^[a-f\d]{24}$/i.test(id);
const clientResumeFields = Object.keys(blankResume) as (keyof ResumeData)[];

function pickResume(body: Record<string, unknown>) {
	const picked: Record<string, unknown> = {};
	for (const key of clientResumeFields) {
		if (body[key] !== undefined) picked[key] = body[key];
	}
	return picked;
}

export async function requireMongoOrLocal() {
	const mongo = await getMongo();
	if (mongo) return mongo;
	// Don't silently split private data into local files while MongoDB is configured but unreachable.
	if (process.env.MONGODB_URI?.trim()) throw new Error('Database unavailable');
	return null;
}

async function clientResumeModel() {
	return (await requireMongoOrLocal())?.ClientResume ?? null;
}

type ResumeOwner = { id: string; role: 'admin' | 'user' };

// Admins can manage every client resume; other users only their own.
const ownerScope = (user: ResumeOwner) => (user.role === 'admin' ? {} : { owner: user.id });
const canAccess = (item: Record<string, unknown>, user: ResumeOwner) =>
	user.role === 'admin' || item.owner === user.id;

export async function listClientResumes(user: ResumeOwner) {
	const Model = await clientResumeModel();
	if (Model) {
		return Model.find(ownerScope(user))
			.select('name headline email template updatedAt')
			.sort({ updatedAt: -1 })
			.lean();
	}
	const list = await readLocalClientResumes();
	return list
		.filter((item) => canAccess(item, user))
		.sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
}

export async function getClientResume(user: ResumeOwner, id: string) {
	const Model = await clientResumeModel();
	if (Model) return isObjectId(id) ? Model.findOne({ _id: id, ...ownerScope(user) }).lean() : null;
	return (await readLocalClientResumes()).find((item) => item._id === id && canAccess(item, user)) ?? null;
}

export async function createClientResume(user: ResumeOwner, body: Record<string, unknown>) {
	const data = { ...blankResume, ...pickResume(body), owner: user.id };
	const Model = await clientResumeModel();
	if (Model) return (await Model.create(data)).toObject();
	const list = await readLocalClientResumes();
	const created = { ...data, _id: `client_${Date.now()}`, updatedAt: new Date().toISOString() };
	await writeLocalClientResumes([...list, created]);
	return created;
}

export async function updateClientResume(user: ResumeOwner, id: string, body: Record<string, unknown>) {
	const data = pickResume(body);
	const Model = await clientResumeModel();
	if (Model) {
		if (!isObjectId(id)) return null;
		return Model.findOneAndUpdate({ _id: id, ...ownerScope(user) }, data, {
			new: true,
			runValidators: true,
		}).lean();
	}
	const list = await readLocalClientResumes();
	const index = list.findIndex((item) => item._id === id && canAccess(item, user));
	if (index === -1) return null;
	list[index] = { ...list[index], ...data, _id: id, updatedAt: new Date().toISOString() };
	await writeLocalClientResumes(list);
	return list[index];
}

export async function deleteClientResume(user: ResumeOwner, id: string) {
	const Model = await clientResumeModel();
	if (Model) {
		if (!isObjectId(id)) return false;
		return Boolean(await Model.findOneAndDelete({ _id: id, ...ownerScope(user) }));
	}
	const list = await readLocalClientResumes();
	const next = list.filter((item) => !(item._id === id && canAccess(item, user)));
	if (next.length === list.length) return false;
	await writeLocalClientResumes(next);
	return true;
}

export async function reseedAll() {
	const local = await resetLocalStore();
	const mongo = await getMongo();
	if (mongo) {
		try {
			const collections = Object.keys(seedMap) as Collection[];
			await Promise.all([
				mongo.Profile.deleteMany({}),
				mongo.Resume.deleteMany({}),
				...collections.map((key) => mongo.modelMap[key].deleteMany({})),
			]);
			await Promise.all([
				mongo.Profile.create(seedProfile),
				mongo.Resume.create(defaultResume),
				...collections.map((key) => mongo.modelMap[key].insertMany(seedMap[key])),
			]);
		} catch (error) {
			console.error('mongo reseed failed, local store reset done', error);
			markMongoDown();
		}
	}
	revalidateSite();
	return local;
}
