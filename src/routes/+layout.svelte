<script>
    import Navbar from "$lib/components/Navbar.svelte";
    import "../app.css";
    import { dev } from '$app/environment';
    import { injectAnalytics } from '@vercel/analytics/sveltekit';
    import { injectSpeedInsights } from '@vercel/speed-insights/sveltekit';
  import { onMount } from 'svelte';
  import { getInitialTheme, applyTheme } from '$lib/theme';
  import { SITE_URL, SITE_NAME, PERSON_ID, WEBSITE_ID, jsonLdScript } from '$lib/seo.js';

    injectAnalytics({ mode: dev ? 'development' : 'production' });
    injectSpeedInsights();

    onMount(() => {
      const theme = getInitialTheme();
      applyTheme(theme);
    });

    // Site-wide entities. Page-specific title, description, canonical and
    // Open Graph tags live in each page's <Seo> component, never here.
    const websiteSchema = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: SITE_NAME,
      url: SITE_URL,
      description:
        "Portfolio of Tim Bluthardt, Interaction Designer focused on UX, product design, and physical computing.",
      inLanguage: "en",
      publisher: { "@id": PERSON_ID }
    };

    const personSchema = {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Tim Bluthardt",
      url: SITE_URL,
      jobTitle: "Interaction Designer",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Schwäbisch Gmünd",
        addressCountry: "DE"
      },
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "HfG Schwäbisch Gmünd",
        url: "https://www.hfg-gmuend.de"
      },
      knowsAbout: [
        "Interaction Design",
        "UX Design",
        "Product Design",
        "Spatial Computing",
        "Physical Computing",
        "Prototyping"
      ]
      // TODO (Phase 3): add sameAs: [LinkedIn, Behance, GitHub, Instagram URLs]
    };
</script>

<svelte:head>
  <meta name="author" content="Tim Bluthardt" />
  <meta property="og:site_name" content={SITE_NAME} />
  <meta property="og:locale" content="en_US" />
  <meta name="twitter:card" content="summary_large_image" />

  <!-- Structured data for search engines and AI crawlers -->
  {@html jsonLdScript(websiteSchema)}
  {@html jsonLdScript(personSchema)}
</svelte:head>

<main>
  <slot />
  <Navbar />
</main>
