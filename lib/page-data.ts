import { cache } from 'react';
import { publicImageSrc } from '@/lib/profile-image';
import { getProfile, listItems, type Collection } from '@/lib/data-service';
import {
	blogPosts,
	certificates,
	education,
	experiences,
	profile,
	projects,
	skills,
	type Profile,
} from '@/lib/constants';

const fallbacks = {
	projects,
	experiences,
	education,
	skills,
	certificates,
	blogs: blogPosts,
};

type CollectionData = { [K in Collection]: (typeof fallbacks)[K] };

// Mongoose ObjectIds and Dates must be plain values before reaching client components.
function toPlain<T>(value: unknown): T {
	return JSON.parse(JSON.stringify(value)) as T;
}

export const getPageProfile = cache(async (): Promise<Profile> => {
	try {
		const data = await getProfile();
		if (!data) return profile;
		const plain = toPlain<Profile>(data);
		return { ...plain, image: publicImageSrc(plain.image) };
	} catch (error) {
		console.error('profile load failed, using defaults', error);
		return profile;
	}
});

const loadCollection = cache(async (collection: Collection) => {
	try {
		const data = await listItems(collection);
		return data ? toPlain<unknown[]>(data) : fallbacks[collection];
	} catch (error) {
		console.error(`${collection} load failed, using defaults`, error);
		return fallbacks[collection];
	}
});

export async function getPageItems<K extends Collection>(collection: K): Promise<CollectionData[K]> {
	return (await loadCollection(collection)) as CollectionData[K];
}
