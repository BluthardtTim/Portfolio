<script>
	import { SITE_NAME, DEFAULT_OG_IMAGE, absoluteUrl, jsonLdScript } from '$lib/seo.js';

	/**
	 * One <Seo> per page. Emits exactly one title, description, canonical,
	 * Open Graph / Twitter set and optional JSON-LD blocks.
	 */
	let {
		title,
		description,
		path = '/',
		image = DEFAULT_OG_IMAGE,
		imageAlt = title,
		type = 'website',
		noindex = false,
		jsonLd = []
	} = $props();

	const url = $derived(absoluteUrl(path));
	const imageUrl = $derived(absoluteUrl(image));
	const schemas = $derived(Array.isArray(jsonLd) ? jsonLd : [jsonLd]);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta name="robots" content={noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'} />
	<link rel="canonical" href={url} />

	<meta property="og:type" content={type} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content={imageUrl} />
	<meta property="og:image:alt" content={imageAlt} />

	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={imageUrl} />

	{#each schemas as schema}
		{@html jsonLdScript(schema)}
	{/each}
</svelte:head>
