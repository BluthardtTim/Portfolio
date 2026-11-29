# SEO and AI Search Optimization Plan: timbluthardt.com

_Research and audit date: 27 Nov 2026_

**Goal:** when someone searches "Tim Bluthardt", a project name ("Spot spatial computing", "BEN evidence news app", "LYS"…), or a topic plus HfG Schwäbisch Gmünd, Google, Bing, ChatGPT, Perplexity, Claude, Gemini and Copilot should all find the right page. AI assistants should also describe each project correctly and cite it.

---

## Part 1: Research summary

### 1.1 Classic SEO (Google and Bing), late 2026

| Factor | What the evidence says | What it means for a portfolio |
|---|---|---|
| **Helpful, people-first content** | Part of Google's core ranking since 2024. Google says it judges usefulness, not how content was made. | Case studies need real text that explains the problem, process, role and outcome. Image-only pages rank poorly. |
| **E-E-A-T (experience, expertise, authoritativeness, trust)** | Google's quality-rater framework. It rewards clear authorship and first-hand experience. | Name yourself as author on every project, state your role, team, school and dates, and link to your profiles. |
| **Crawlability and indexing** | Pages need server-rendered HTML, one canonical URL, a sitemap and internal links. | SvelteKit's server-side rendering (SSR) already helps. The duplicate-canonical and client-only rendering bugs below undo part of that. |
| **Core Web Vitals** | LCP < 2.5 s, INP < 200 ms, CLS < 0.1. These act mostly as a tiebreaker, but very slow pages lose. | 144 MB of PNGs, including a 13 MB thumbnail, will push LCP well past 2.5 s on mobile. |
| **Titles, headings, structured data** | Each page needs a unique `<title>` and exactly one `<h1>`. Schema.org markup enables rich results and helps search engines understand entities. | Case-study pages currently have **no `<h1>`**, and their titles don't include your name. |
| **Links and mentions** | Still a strong signal, especially for a new or small domain. | Links from HfG project pages, Behance, LinkedIn, GitHub and articles are the biggest lever you have outside the site itself. |
| **AI Overviews / AI Mode** | Shown for roughly 30–50 % of queries, depending on the source. Google says there are **no extra requirements** to appear in them beyond normal SEO. | Good SEO is the entry ticket to Google's AI features. |

### 1.2 AI search optimization (GEO / AEO)

GEO (generative engine optimization) and AEO (answer engine optimization) both mean making content easy for AI assistants to find and cite.

What the research actually supports, with the hype filtered out:

1. **Academic evidence is weaker than vendors claim.** A July 2026 survey of GEO research (arXiv 2607.14035) found **no technique with a stable effect across platforms**. It also calls the often-quoted "+40 % visibility" a best case from one specific setup. Citation overlap between engines for the same prompt is very low (arXiv 2609.23162). So aim for broad fundamentals, not tricks for one engine.
2. **Retrieval comes first.** Most AI answers are built from live web retrieval:
   - ChatGPT and Copilot draw on Bing-style indexes.
   - Perplexity runs its own crawler.
   - Gemini and AI Mode use Google's index.
   If a page isn't indexed, it can't be cited. Citation failures often come from pages that couldn't be fetched or parsed (arXiv 2603.09296).
3. **Most AI crawlers do not run JavaScript.** GPTBot, ClaudeBot and PerplexityBot read the raw HTML. Anything rendered only after `onMount` (like the playground cards) is invisible to them.
4. **Answer-first structure helps.** One analysis found 38 % of AI Overview citations come from the **first ~100 words** of a page. Short, factual, self-contained summaries are easy to quote.
5. **Earned mentions dominate.** About 82–89 % of AI citations come from earned or third-party sources (Muck Rack). Domain authority correlates only weakly with AI citations, and about 60 % of AI Overview citations come from pages outside the top 10. A small site can be cited if others mention it and its content answers the question.
6. **Entity clarity.** AI models link facts to entities. A consistent name, job title, school, location and `sameAs` profile links across the web help them connect "Tim Bluthardt" and the projects to you.
7. **Freshness.** Vendor data suggests pages updated recently get cited more. This is unverified, but adding `dateModified` and updating pages now and then costs nothing.
8. **llms.txt has low impact.** Adoption is growing, but 97 % of these files got zero AI-crawler requests in an Ahrefs log study. Google says Search doesn't use it, and no major provider has confirmed reading it. Keep it, because it's cheap, but don't count on it.
9. **Measurement now exists:**
   - Bing Webmaster Tools has an **AI Performance report**, in preview since Feb 2026. It shows citations in Copilot and Bing AI summaries, but not ChatGPT.
   - Google Search Console counts AI Overviews and AI Mode traffic inside the normal performance data.

---

## Part 2: Audit of the current site

### Critical: fix first

| # | Issue | Where | Impact |
|---|---|---|---|
| C1 | **Duplicate canonical and OG tags on every page.** The layout outputs `canonical=https://timbluthardt.com`, `og:url`, `og:title` and so on. Each page then adds its own, so every case study ships **two canonicals, one of them pointing to the home page**. | `src/routes/+layout.svelte:41-66` | Google may ignore both canonicals or fold project pages into the home page. This is the main reason projects might not rank on their own. |
| C2 | **No `<h1>` on any case study.** The heading in `ProjectHeader` is commented out, and pages start at `<h5>`. | `src/lib/components/ProjectHeader.svelte:27` | Weak topic signal for Google, and weak structure for AI extraction. |
| C3 | **Playground cards render only on the client** (`{#if mounted}`). The playground sub-pages also have **no `<svelte:head>`** (no title or description) and aren't in the sitemap. | `src/routes/playground/+page.svelte:188`, `src/routes/playground/*/+page.svelte` | Xtend, Respiratory System and the other playground items are invisible to AI crawlers and nearly invisible to Google. |
| C4 | **Relative `og:image` URLs** (`/images/...`). | All pages | Many link-preview tools need absolute URLs, so previews on LinkedIn, Slack and iMessage break. |
| C5 | **Huge images.** 80 PNGs, 144 MB in total; `LYS_Videothumbnail.png` is 13 MB and `aboutme.png` 5 MB. | `static/images` | LCP fails on mobile. Crawlers also limit how much they fetch. |

### High

- **Titles without your name.** "Event Photography", "BEN — Better Evidence News" and others don't say "Tim Bluthardt", so searches for your name plus a project are weak.
- **Inconsistent messaging.** Traumpalast's meta says "Cinema Branding" while the page says "An Application Redesign". The job title switches between "Interaction Designer" and "Digital Product Designer". Pick one primary title. Consistent facts help AI models build one clear entity.
- **Person schema is thin.** There's no `sameAs` (LinkedIn, Behance, GitHub, Instagram), no `alumniOf` / HfG affiliation, no `image` and no `knowsAbout`. `worksFor: Freelance` conflicts with "studying at HfG".
- **No project-level structured data** (`CreativeWork`, `BreadcrumbList`).
- **Weak alt text.** 22 images have empty, "Gallery Image" or generic alt text, and 5 `<img>` tags have no `alt` at all. Image search and multimodal AI rely on alt text.
- **Sitemap is hand-written**, with no `lastmod` and missing playground pages.

### Medium

- Render-blocking font CSS from `api.fontshare.com`. `static/fonts` already exists, so self-host the font with `font-display: swap`.
- The back button is an `<img>` with a click handler. It's not crawlable as a link and not keyboard-accessible. Replace it with `<a href="/">`.
- The `?embed=1` variants need `noindex` or a canonical tag pointing to the main URL.
- No `prerender`. All pages are static, so prerendering gives instant, fully rendered HTML to every crawler.
- Captions and transcripts: the videos only have one `captions.vtt`. Transcripts on the page are extra text that both search engines and AI can read.

> Note: I couldn't fetch the live site from the sandbox. Check C1 by running `curl -s https://timbluthardt.com/spot | grep canonical`.

---

## Part 3: The plan

### Phase 1: Technical foundation (1 day, highest return)

1. **Fix the head architecture (C1).**
   - Remove `canonical`, `og:url`, `og:title`, `og:description`, `og:image` and the Twitter tags from `+layout.svelte`. Keep only site-wide tags there: `og:site_name`, `twitter:card` and the WebSite/Person JSON-LD.
   - Create one `$lib/components/Seo.svelte` with props `title, description, path, image, type, jsonLd`. It should output a single canonical, absolute OG and Twitter URLs and the JSON-LD. Use it on every page.
2. **Add `src/routes/+layout.js` with `export const prerender = true;`** so every route becomes static HTML at build time.
3. **Make the playground crawlable (C3).** Render the card markup (title, short text, `<a href>`) on the server and use `mounted` only for animation and drag behaviour. Give each `/playground/*` page its own `Seo` block.
4. **Generate the sitemap automatically.** Use a `src/routes/sitemap.xml/+server.js` that lists every route with `lastmod`, then delete the static file.
5. **Optimize images (C5).** Use `@sveltejs/enhanced-img`, or convert to AVIF/WebP at 2× display size. Aim for < 300 KB per hero image. Add `width`/`height` to avoid layout shift, `loading="lazy"` below the fold, and `fetchpriority="high"` on the hero. Make 1200×630 JPG OG images per project.
6. **Self-host the font** and remove the Fontshare `<link>`.
7. **Update `robots.txt`.** Explicitly allow AI search crawlers and point to the sitemap:
   ```
   User-agent: *
   Allow: /

   # AI search / answer engines (explicitly welcome)
   User-agent: OAI-SearchBot
   User-agent: ChatGPT-User
   User-agent: GPTBot
   User-agent: ClaudeBot
   User-agent: Claude-SearchBot
   User-agent: PerplexityBot
   User-agent: Google-Extended
   User-agent: Bingbot
   Allow: /

   Sitemap: https://timbluthardt.com/sitemap.xml
   ```
   `GPTBot`, `ClaudeBot` and `Google-Extended` control training use. Allowing them is optional, but it helps models "know" you even without live search.

### Phase 2: Make every project findable on its own (2–3 days)

Each case study should work as its own entry point and be complete without the rest of the site.

**Page template for every project:**

1. **`<title>`** as `Project — what it is | Tim Bluthardt`.
   Example: `Spot — Spatial Computing Tool for Ideas | Tim Bluthardt`.
2. **Meta description** of about 150 characters: what it is, for whom, your role, and the context (HfG).
3. **`<h1>`** with the project name and a one-line descriptor. Restore it in `ProjectHeader`.
4. **Answer-first summary in the first 100 words.** It should be a factual paragraph an AI can quote word for word, for example:
   > **Spot** is a spatial computing concept for capturing, organising and reusing ideas in mixed reality, designed by Tim Bluthardt with [teammates] at HfG Schwäbisch Gmünd in [semester/year] as part of the Invention Design course. Tim was responsible for concept, visual design and the video.
5. **Visible fact box.** Un-comment the credits block in `ProjectHeader`: role, duration, year, team, course or tutor, tools, and type (app concept / physical prototype / research).
6. **Structured sections with real `<h2>`s:** Problem → Research → Concept → Prototype → Outcome / Learnings. Write each as a self-contained passage of 2–4 sentences that answers a likely question, for example "How does Spot work?".
7. **Descriptive alt text** for every image, e.g. "Spot prototype on a table projecting idea cards", plus a caption.
8. **`CreativeWork` JSON-LD:**
   ```json
   {
     "@context": "https://schema.org",
     "@type": "CreativeWork",
     "name": "Spot",
     "headline": "Spot — a spatial computing tool for thinking, keeping and using ideas",
     "description": "…same as the summary…",
     "url": "https://timbluthardt.com/spot",
     "image": "https://timbluthardt.com/images/Spot/Spot1.jpg",
     "creator": { "@id": "https://timbluthardt.com/#person" },
     "contributor": [{ "@type": "Person", "name": "Teammate Name" }],
     "dateCreated": "2025-01",
     "dateModified": "2026-11-27",
     "genre": "Interaction Design",
     "keywords": "spatial computing, mixed reality, idea management, interaction design",
     "about": ["Spatial computing", "Knowledge management"],
     "sourceOrganization": { "@type": "CollegeOrUniversity", "name": "HfG Schwäbisch Gmünd" },
     "isPartOf": { "@id": "https://timbluthardt.com/#website" }
   }
   ```
   Add a `BreadcrumbList` (Home → Projects → Spot) too. Use `VideoObject` where a project video is embedded, with name, description, thumbnail, upload date and transcript.
9. **Internal links.** Keep `MoreProjects`, but use descriptive anchor text, e.g. "Spot — spatial computing tool" rather than just a title on an image. Link projects to each other where the topics overlap.
10. **Optional German summary.** HfG, local recruiters and German-language searches ("HfG Schwäbisch Gmünd Interaction Design Projekt") are a real audience. A short "Kurzbeschreibung" paragraph per project captures them without separate `hreflang` pages.

**Suggested positioning per project:**

| Page | Primary query to own | Secondary |
|---|---|---|
| /spot | "Spot spatial computing tool" | mixed reality idea capture, HfG invention design |
| /ben | "BEN Better Evidence News app" | evidence-based news app concept, news UX |
| /lys | "LYS interaction design" | adaptive / personalised interaction, physical computing |
| /growceries | "Growceries app" | local farmers food waste app, Google Design Sprint case study |
| /traumpalast | "Traumpalast app redesign" | cinema app UX redesign (fix the "branding" mismatch) |
| /eventphotography | "Tim Bluthardt photography" | concert / festival photography Schwäbisch Gmünd |
| /playground/xtend, /respiratorysystem | the project names | physical computing prototype, HfG |

### Phase 3: Entity and authority, the main lever for AI search (ongoing)

1. **Unified Person entity** in the layout:
   ```json
   {
     "@context": "https://schema.org",
     "@type": "Person",
     "@id": "https://timbluthardt.com/#person",
     "name": "Tim Bluthardt",
     "url": "https://timbluthardt.com",
     "image": "https://timbluthardt.com/images/AboutMe/aboutme.jpg",
     "jobTitle": "Interaction Designer",
     "description": "Interaction Designer studying at HfG Schwäbisch Gmünd, focused on UX, product design, spatial computing and physical computing.",
     "address": { "@type": "PostalAddress", "addressLocality": "Schwäbisch Gmünd", "addressCountry": "DE" },
     "affiliation": { "@type": "CollegeOrUniversity", "name": "HfG Schwäbisch Gmünd", "url": "https://www.hfg-gmuend.de" },
     "knowsAbout": ["Interaction Design", "UX Design", "Product Design", "Spatial Computing", "Physical Computing", "Prototyping"],
     "sameAs": ["https://www.linkedin.com/in/…", "https://www.behance.net/…", "https://github.com/BluthardtTim", "https://www.instagram.com/…"]
   }
   ```
   Use the same `@id` from every project's `creator`. Mark `/aboutme` up as a `ProfilePage` with `mainEntity` pointing to the Person.
2. **Use one bio everywhere.** Same name, title, school and one-sentence bio on LinkedIn, Behance, GitHub, Read.cv/Contra, Instagram and the HfG profile. Every profile should link back to timbluthardt.com.
3. **Earn mentions for each project**, since these make up most AI citations:
   - Ask HfG to link your project from its project archive or exhibition pages, e.g. the Jahresausstellung/semester show. A `.de` university link is extremely valuable.
   - Post each case study on **Behance** and **LinkedIn**, with a short write-up linking to the canonical page.
   - Write one or two process articles (Medium, dev.to, LinkedIn articles), e.g. "What I learned prototyping a spatial computing tool". Use clear titles, because these get cited.
   - Submit to design galleries and awards where it fits: Behance curation, Awwwards/CSS Design Awards for the portfolio itself, iF/Red Dot student, German Design Award Newcomer, university press.
   - Ask teammates to link to the project pages from their portfolios. These are reciprocal mentions with consistent facts.
4. **Video channels.** Upload project videos to YouTube or Vimeo with full descriptions and links. YouTube is heavily cited by Google AI and by Perplexity.

### Phase 4: Submission and measurement (½ day, then monthly)

1. **Google Search Console.** Verify the domain property, submit the sitemap, and use URL Inspection → Request indexing for each project page.
2. **Bing Webmaster Tools.** Import from GSC and submit the sitemap. Bing powers Copilot and DuckDuckGo, and its index matters for ChatGPT-style search. Watch the **AI Performance** report.
3. **IndexNow.** Send the updated URLs to Bing and Yandex on each deploy, e.g. with a small post-build script or a Vercel deploy hook.
4. **Validate everything** with the Rich Results Test and the Schema.org validator, plus Lighthouse/PageSpeed. Vercel Speed Insights is already installed.
5. **Monthly AI visibility check.** Run a fixed set of prompts in ChatGPT (search on), Perplexity, Gemini, Claude and Copilot, and log whether you're cited and whether the facts are right:
   - "Who is Tim Bluthardt?"
   - "What is the Spot spatial computing project from HfG Schwäbisch Gmünd?"
   - "Interaction design student projects about evidence-based news"
   - "Growceries app food waste local farmers"
   - "Interaction designers from HfG Schwäbisch Gmünd"
6. **Referral tracking.** Vercel Analytics already shows referrers. Watch for `chatgpt.com`, `perplexity.ai`, `copilot.microsoft.com` and `gemini.google.com`.
7. **Keep `llms.txt`** but improve it: add a one-sentence description and the year next to each project link. It's cheap and possibly read by OpenAI and Microsoft crawlers. Optionally add an `llms-full.txt` with every project summary.

---

## Priority checklist

- [ ] C1: Remove page-specific tags from the layout; add a shared `Seo.svelte` component
- [ ] C2: Restore `<h1>` and the credits block in `ProjectHeader`
- [ ] C3: Server-render the playground cards; add meta to the playground sub-pages
- [ ] C4: Absolute OG image URLs, 1200×630 images
- [ ] C5: Compress or convert images (start with the 13 MB and 5 MB files)
- [ ] `prerender = true`, generated sitemap with `lastmod`
- [ ] Titles with "| Tim Bluthardt", one consistent job title, fix Traumpalast meta
- [ ] Answer-first summary, fact box, `<h2>` sections and alt text on every project
- [ ] `CreativeWork`, `BreadcrumbList`, `VideoObject`; expanded Person schema with `sameAs`
- [ ] robots.txt AI crawler block; richer llms.txt
- [ ] GSC + Bing Webmaster Tools + IndexNow
- [ ] Same bio on all profiles; HfG, Behance, LinkedIn and teammate backlinks
- [ ] Monthly AI prompt check

---

## Sources

- [Google Ranking Factors 2026, searchengineinfo.org](https://searchengineinfo.org/seo/google-seo/google-ranking-factors-2026/)
- [SEO Guide 2026: ranking after AI Overviews, ranki.io](https://ranki.io/learn/seo-guide-2026)
- [SEO Ranking Factors 2026: from Google to AI search, thescalerankings.com](https://thescalerankings.com/blog/seo-ranking-factors)
- [Most important Google ranking factors 2026, analytify.io](https://analytify.io/google-ranking-factors/)
- [Critical survey of GEO 2023–2026, arXiv 2607.14035](https://arxiv.org/pdf/2607.14035)
- [Diagnosing citation failures in GEO, arXiv 2603.09296](https://arxiv.org/pdf/2603.09296)
- [Brand visibility stage model in AI search, arXiv 2609.23162](https://arxiv.org/pdf/2609.23162)
- [Common evaluation standard for GEO, arXiv 2610.23541](https://arxiv.org/pdf/2610.23541)
- [GEO strategies 2026, Surfer](https://surfer.ai/blog/generative-engine-optimization/)
- [Generative Engine Optimisation guide, gogochimp](https://www.gogochimp.com/blog/generative-engine-optimisation)
- [GEO 2026 guide, LLMrefs](https://llmrefs.com/generative-engine-optimization)
- [llms.txt adoption grew 17.5× but crawlers don't read it, SERP Journal](https://serpjournal.com/articles/llms-txt-adoption-grew-17-5x-but-no-ai-crawler-reads-it-yet-46fd057a)
- [Does llms.txt work? 97 % get zero AI requests](https://automationbyexperts.com/blog/does-llms-txt-work-ai-crawlers-ignore-it-2026)
- [llms.txt and AI crawlers in 2026](https://adrijana-seo.com/blog/llms-txt-ai-crawlers/)
- [Real state of llms.txt adoption 2026](https://projectllmstxt.com/blog/llms-txt-adoption-2026)
- [Introducing AI Performance in Bing Webmaster Tools](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview)
- [New AI visibility insights in Bing Webmaster Tools (June 2026)](https://blogs.bing.com/search/June-2026/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare)
- [Bing AI Performance report tutorial, Adobe](https://experienceleague.adobe.com/en/docs/brand-visibility-learn/tutorials/measurement/bing-webmaster-tools-ai-performance-report)
