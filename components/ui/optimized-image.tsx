'use client';

import NextImage, { type ImageLoaderProps, type ImageProps } from 'next/image';

const OPTIMIZABLE_HOSTS = new Set(['images.pexels.com', 'images.unsplash.com']);

function cdnLoader({ src, width, quality }: ImageLoaderProps) {
	const url = new URL(src);
	if (url.hostname === 'images.pexels.com') {
		url.searchParams.set('auto', 'compress');
		url.searchParams.set('cs', 'tinysrgb');
		url.searchParams.set('w', String(width));
	} else {
		url.searchParams.set('auto', 'format');
		url.searchParams.set('fit', 'crop');
		url.searchParams.set('w', String(width));
		url.searchParams.set('q', String(quality || 75));
	}
	return url.toString();
}

function canOptimize(src: ImageProps['src']) {
	if (typeof src !== 'string') return false;
	try {
		return OPTIMIZABLE_HOSTS.has(new URL(src).hostname);
	} catch {
		return false;
	}
}

export default function Image(props: ImageProps) {
	if (!props.src) return null;
	if (canOptimize(props.src)) {
		return <NextImage {...props} loader={cdnLoader} />;
	}
	return <NextImage {...props} unoptimized />;
}
