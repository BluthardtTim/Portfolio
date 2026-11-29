export const SITE_URL = 'https://timbluthardt.com';
export const SITE_NAME = 'Tim Bluthardt';
export const DEFAULT_OG_IMAGE = '/og/default.jpg';

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** Turn a site-relative path into an absolute URL. */
export function absoluteUrl(path = '/') {
	if (/^https?:\/\//.test(path)) return path;
	return `${SITE_URL}${path.startsWith('/') ? '' : '/'}${path}`;
}

/** Serialize JSON-LD safely for inlining inside a <script> tag. */
export function jsonLdScript(data) {
	const json = JSON.stringify(data).replace(/</g, '\\u003c');
	return `<script type="application/ld+json">${json}</script>`;
}
