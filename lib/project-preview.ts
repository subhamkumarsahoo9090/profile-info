export function parseSiteUrl(link?: string) {
	const value = link?.trim();
	if (!value) return null;
	try {
		const url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
		if (!/^https?:$/.test(url.protocol) || !url.hostname.includes('.')) return null;
		return url;
	} catch {
		return null;
	}
}

export function siteHomepage(link?: string) {
	const url = parseSiteUrl(link);
	return url ? `${url.origin}/` : null;
}

export function siteHost(link?: string) {
	return parseSiteUrl(link)?.hostname.replace(/^www\./, '') || '';
}

export function projectPreviewSrc(link?: string) {
	const home = siteHomepage(link);
	return home ? `/api/project-preview?url=${encodeURIComponent(home)}` : null;
}
