import { SITE_URL, PERSON_ID, WEBSITE_ID, absoluteUrl } from '$lib/seo.js';

/**
 * Single source of truth for each project's search metadata and facts.
 *
 * - title / description: what Google and link previews show.
 * - summary: an answer-first, self-contained paragraph that AI assistants
 *   can quote. Used in structured data (abstract).
 * - context: confirm these! Add `year` (e.g. "2025") once known: it becomes
 *   `dateCreated` and is shown in the facts box.
 */
const HFG = 'Interaction Design, HfG Schwäbisch Gmünd';

export const projects = {
	spot: {
		name: 'Spot',
		path: '/spot',
		title: 'Spot — Spatial Computing Tool for Ideas | Tim Bluthardt',
		description:
			'Spot is a spatial computing concept for capturing, organising and recalling ideas in mixed reality — an Invention Design project by Tim Bluthardt.',
		summary:
			'Spot is a spatial computing concept that lets people store thoughts and ideas in one place and recall them where they are needed, using location-based information in mixed reality. It was designed by Tim Bluthardt with Amelie Schlütter and Julia Zöllner in the Invention Design course, prototyped on Apple Vision Pro and shown at the "Make" exhibition.',
		role: 'Concept, visual design, video (filming and editing)',
		duration: 'Four months',
		context: `Invention Design — ${HFG}`,
		team: [
			{ name: 'Amelie Schlütter', portfolio: 'amelieschlueter.com' },
			{ name: 'Julia Zöllner', portfolio: 'juliazoellner.com' }
		],
		image: '/og/spot.jpg',
		keywords: ['spatial computing', 'mixed reality', 'augmented reality', 'Apple Vision Pro', 'idea management', 'interaction design'],
		genre: 'Spatial computing concept'
	},
	lys: {
		name: 'LYS',
		path: '/lys',
		title: 'LYS — Adaptive Smart Home Interactions | Tim Bluthardt',
		description:
			'LYS is an intelligent home system that learns from your routines, with Pilot as its tangible interface — a product design project by Tim Bluthardt.',
		summary:
			'LYS is an intelligent home system that learns from routines and behaviour to create personal, natural interactions with everyday objects. Pilot, a family of tangible objects, serves as both the interface and a transparent window into what LYS is doing. Designed by Tim Bluthardt with Amelie Schlütter and Julia Zöllner, including working electronic prototypes.',
		role: 'Concept, visual design, video (filming and editing)',
		duration: 'Two months',
		context: HFG,
		team: [
			{ name: 'Amelie Schlütter', portfolio: 'amelieschlueter.com' },
			{ name: 'Julia Zöllner', portfolio: 'juliazoellner.com' }
		],
		image: '/og/lys.jpg',
		keywords: ['smart home', 'adaptive interfaces', 'tangible interaction', 'physical computing', 'product design', 'prototyping'],
		genre: 'Product and interaction design'
	},
	ben: {
		name: 'BEN — Better Evidence News',
		path: '/ben',
		title: 'BEN — Evidence-Based News App Concept | Tim Bluthardt',
		description:
			'BEN is an app concept for evidence-based news: it links sources as related, supportive or contrary to show the full context — by Tim Bluthardt.',
		summary:
			'BEN (Better Evidence News) is a news app concept that collects content from different platforms and links it as related, supportive or contrary sources, so readers see the full context of a topic instead of an algorithmic echo chamber. Designed by Tim Bluthardt with Amelie Schlütter and Julia Zöllner.',
		role: 'Research, concept, UX design, UI design',
		duration: 'Two months',
		context: HFG,
		team: [
			{ name: 'Amelie Schlütter', portfolio: 'amelieschlueter.com' },
			{ name: 'Julia Zöllner', portfolio: 'juliazoellner.com' }
		],
		image: '/og/ben.jpg',
		keywords: ['news app', 'misinformation', 'fact checking', 'echo chambers', 'UX design', 'app concept'],
		genre: 'App concept'
	},
	growceries: {
		name: 'Growceries',
		path: '/growceries',
		title: 'Growceries — Local Food App from a Google Design Sprint | Tim Bluthardt',
		description:
			'Growceries connects local farmers with consumers to reduce food waste — an MVP designed in a one-week Google Design Sprint by Tim Bluthardt.',
		summary:
			'Growceries is a platform where farmers and private growers can sell surplus harvest and customers can find regional, ecological food, reducing food waste. It was created as a minimum viable product in a one-week Google Design Sprint by Tim Bluthardt with Mark Schade, Julia Zöllner and Hannah Moser, covering user research, prototyping, branding and user testing.',
		role: 'User research, information architecture, visual design, user testing, video',
		duration: 'One week (Google Design Sprint)',
		context: HFG,
		team: [
			{ name: 'Mark Schade', portfolio: 'mshd.de' },
			{ name: 'Julia Zöllner', portfolio: 'juliazoellner.com' },
			{ name: 'Hannah Moser', portfolio: 'hannahsofie.de' }
		],
		image: '/og/growceries.jpg',
		keywords: ['food waste', 'local farmers', 'Google Design Sprint', 'MVP', 'UX design', 'sustainability'],
		genre: 'App concept'
	},
	traumpalast: {
		name: 'Traumpalast App Redesign',
		path: '/traumpalast',
		title: 'Traumpalast — Cinema App UX Redesign | Tim Bluthardt',
		description:
			'A UX redesign of the Traumpalast cinema app: new navigation, feature set and visual design, from user research to tested prototype — by Tim Bluthardt.',
		summary:
			'A redesign of the app of Traumpalast, a cinema chain in southern Germany. Tim Bluthardt, Joshua Quere and Dimitri Wagner analysed the existing customer journey and competitors, cut features using a Kano model, rebuilt the navigation and created a new visual design system so that the app reflects the cinema experience.',
		role: 'User research, information architecture, visual design, user testing, video',
		duration: 'Four months',
		context: HFG,
		team: [{ name: 'Joshua Quere' }, { name: 'Dimitri Wagner' }],
		image: '/og/traumpalast.jpg',
		keywords: ['app redesign', 'cinema app', 'UX research', 'information architecture', 'Kano model', 'design system'],
		genre: 'App redesign'
	},
	xtend: {
		name: 'Xtend',
		path: '/playground/xtend',
		title: 'Xtend — One-Hand Controller for a Jenga Robot | Tim Bluthardt',
		description:
			'Xtend is a one-hand physical controller for steering a Jenga-playing robot, exploring affordance in physical interfaces — by Tim Bluthardt.',
		summary:
			'Xtend is a one-hand controller for a robot that pushes blocks out of a Jenga tower. Each of the robot\'s degrees of freedom (driving, strafing, rotating and moving its measuring wheel) is mapped to a single finger. The university project explored how physical interfaces differ from digital ones and how affordance tells users which control does what.',
		role: 'Concept, prototype, video',
		duration: 'Four months',
		context: HFG,
		team: [{ name: 'Amelie' }, { name: 'Julia' }],
		image: '/og/xtend.jpg',
		keywords: ['physical interface', 'controller design', 'affordance', 'robotics', 'prototyping', 'industrial design'],
		genre: 'Physical interface design'
	},
	respiratorysystem: {
		name: 'Discover your Respiratory System',
		path: '/playground/respiratorysystem',
		title: 'Respiratory System — Interactive Exhibition Design | Tim Bluthardt',
		description:
			'An interactive exhibit that lets visitors scan and explore their own lungs in real time, built with Arduino — by Tim Bluthardt.',
		summary:
			'"Discover your Respiratory System" is an interactive exhibition design that simulates an x-ray view of the visitor\'s own lungs and shows their breathing in real time on a screen, combining learning with an immersive experience. Tim Bluthardt designed the concept with Moritz Schneidawind and Ceren Celik and built the prototype with Arduino.',
		role: 'Concept design, Arduino prototype',
		duration: 'Four months',
		context: HFG,
		team: [{ name: 'Moritz Schneidawind' }, { name: 'Ceren Celik' }],
		image: '/og/respiratorysystem.jpg',
		keywords: ['exhibition design', 'interactive installation', 'Arduino', 'physical computing', 'science communication'],
		genre: 'Interactive exhibition design'
	}
};

const breadcrumb = (items) => ({
	'@context': 'https://schema.org',
	'@type': 'BreadcrumbList',
	itemListElement: items.map(([name, path], i) => ({
		'@type': 'ListItem',
		position: i + 1,
		name,
		item: absoluteUrl(path)
	}))
});

/** Props for <Seo> on a project page, including structured data. */
export function projectSeo(key) {
	const p = projects[key];
	const inPlayground = p.path.startsWith('/playground');
	const work = {
		'@context': 'https://schema.org',
		'@type': 'CreativeWork',
		'@id': `${absoluteUrl(p.path)}#project`,
		name: p.name,
		headline: p.title.split(' | ')[0],
		description: p.description,
		abstract: p.summary,
		url: absoluteUrl(p.path),
		image: absoluteUrl(p.image),
		genre: p.genre,
		keywords: p.keywords.join(', '),
		inLanguage: 'en',
		creator: { '@id': PERSON_ID },
		contributor: p.team
			.filter((t) => t.name.includes(' '))
			.map((t) => ({
				'@type': 'Person',
				name: t.name,
				...(t.portfolio ? { url: `https://${t.portfolio}` } : {})
			})),
		sourceOrganization: {
			'@type': 'CollegeOrUniversity',
			name: 'HfG Schwäbisch Gmünd',
			url: 'https://www.hfg-gmuend.de'
		},
		isPartOf: { '@id': WEBSITE_ID },
		...(p.year ? { dateCreated: p.year } : {})
	};
	return {
		title: p.title,
		description: p.description,
		path: p.path,
		image: p.image,
		imageAlt: `${p.name} by Tim Bluthardt`,
		type: 'article',
		jsonLd: [
			work,
			breadcrumb([
				['Home', '/'],
				...(inPlayground ? [['Playground', '/playground']] : []),
				[p.name, p.path]
			])
		]
	};
}

export { SITE_URL };
