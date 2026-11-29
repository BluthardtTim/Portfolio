import { execSync } from 'node:child_process';
import { SITE_URL } from '$lib/seo.js';

export const prerender = true;

// Indexable pages only (imprint is noindex, /playground/growceries
// canonicalises to /growceries).
const routes = [
	{ path: '/', priority: '1.0' },
	{ path: '/aboutme', priority: '0.8' },
	{ path: '/spot', priority: '0.9' },
	{ path: '/lys', priority: '0.9' },
	{ path: '/ben', priority: '0.9' },
	{ path: '/growceries', priority: '0.9' },
	{ path: '/traumpalast', priority: '0.9' },
	{ path: '/eventphotography', priority: '0.7' },
	{ path: '/playground', priority: '0.7' },
	{ path: '/playground/xtend', priority: '0.8' },
	{ path: '/playground/respiratorysystem', priority: '0.8' },
	{ path: '/playground/photo', priority: '0.6' }
];

/** Last commit date of the page's source file; omitted if git is unavailable. */
function lastmod(path) {
	const file = `src/routes${path === '/' ? '' : path}/+page.svelte`;
	try {
		const date = execSync(`git log -1 --format=%cs -- "${file}"`, { stdio: ['ignore', 'pipe', 'ignore'] })
			.toString()
			.trim();
		return date || null;
	} catch {
		return null;
	}
}

export function GET() {
	const urls = routes
		.map(({ path, priority }) => {
			const mod = lastmod(path);
			return [
				'  <url>',
				`    <loc>${SITE_URL}${path}</loc>`,
				mod ? `    <lastmod>${mod}</lastmod>` : null,
				`    <priority>${priority}</priority>`,
				'  </url>'
			]
				.filter(Boolean)
				.join('\n');
		})
		.join('\n');

	const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

	return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
