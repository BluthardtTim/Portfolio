<script>
    import Footer from "$lib/components/Footer.svelte";
    import HeaderDesignPortfolio from "$lib/components/HeaderDesignPortfolio.svelte";
    import Seo from "$lib/components/Seo.svelte";

    const seo = {
        title: "Tim Bluthardt — Interaction Designer | Portfolio",
        description: "Portfolio of Tim Bluthardt, Interaction Designer studying at HfG Schwäbisch Gmünd: case studies in UX, product design, spatial and physical computing.",
        path: "/",
        image: "/og/home.jpg"
    };
</script>

<Seo {...seo} />

<HeaderDesignPortfolio />

<!-- Recent Projects -->
<section class="page-section">
    <div class="section-inner">
        <p class="section-label">Recent Projects</p>
        <div class="projects-grid">
            <a href="/ben" class="project-card">
                <img src="/images/BEN/BenQuadscreen.webp" alt="BEN" />
                <span class="project-name">BEN</span>
            </a>
            <a href="/lys" class="project-card">
                <img src="/images/LYS/LYS1.webp" alt="LYS" />
                <span class="project-name">LYS</span>
            </a>
            <a href="/spot" class="project-card">
                <img src="/images/Spot/Spot1.webp" alt="SPOT" />
                <span class="project-name">SPOT</span>
            </a>
        </div>
    </div>
</section>

<!-- Playground -->
<section class="page-section playground-section">
    <div class="section-inner">
        <p class="section-label">Playground</p>
        <div class="scatter-area">
            <!-- Xtend text card -->
            <a href="/playground/xtend" class="scatter-card card-xtend" aria-label="Xtend — The innovative way of playing Jenga">
                <div class="xtend-inner">
                    <div class="xtend-meta">
                        <span class="xtend-title">Xtend</span>
                        <span class="xtend-desc">The innovative way of playing Jenga</span>
                    </div>
                    <div class="xtend-thumb">
                        <img src="/images/XtendCard_mobile.webp" alt="" />
                    </div>
                </div>
                <span class="card-arrow">↗</span>
            </a>
            <!-- Photo card -->
            <a href="/playground/photo" class="scatter-card card-photo" aria-label="Photography">
                <img src="/images/gallerie/17.webp" alt="Photography" />
                <span class="card-arrow light-arrow">↗</span>
            </a>
            <!-- Respiratory card -->
            <a href="/playground/respiratorysystem" class="scatter-card card-resy" aria-label="Respiratory System">
                <img src="/images/RespyCard.webp" alt="Respiratory System" />
            </a>
            <!-- Growceries dark card -->
            <a href="/playground/growceries" class="scatter-card card-grow" aria-label="Growceries">
                <img src="/images/Growceries/Grow3.webp" alt="Growceries" />
            </a>
        </div>
    </div>
</section>

<!-- Connect -->
<div class="startpageWrapper">
    <div class="spacer100"></div>
    <div class="project_layout">
        <div class="txt">
            <div></div>
            <div>
                <h2 class="h5">Let's connect and bring ideas to life!</h2>
                <p>
                    If you're interested to chat about emerging topics. I'm always happy to have a coffee chat and talk!
                </p>
                <p>
                    You can reach me on <a href="https://www.linkedin.com/in/tim-bluthardt/">LinkedIn</a>,
                    or learn more <a href="/aboutme">about me</a>.
                </p>
            </div>
        </div>
    </div>
    <div class="spacer100"></div>
</div>

<Footer />

<style>
    /* Shared */
    .section-inner {
        width: 70%;
        max-width: 1600px;
        margin: 0 auto;
    }

    .page-section {
        padding: 80px 0;
    }

    .section-label {
        font-size: 18px;
        color: var(--muted);
        margin: 0 0 20px;
    }

    .spacer100 { height: 150px; }

    /* ---- Recent Projects ---- */
    .projects-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 14px;
    }

    .project-card {
        display: block;
        position: relative;
        border-radius: 20px;
        overflow: hidden;
        aspect-ratio: 3/4;
        text-decoration: none;
        background: #f0f0f0;
        transition: transform 0.25s ease;
    }

    :global(html[data-theme='dark']) .project-card {
        background: #1a1a1c;
    }

    .project-card:hover {
        transform: translateY(-5px);
    }

    .project-card img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        border-radius: 0;
    }

    .project-name {
        position: absolute;
        bottom: 18px;
        left: 20px;
        color: rgba(255, 255, 255, 0.9);
        font-size: 15px;
        font-weight: 400;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
    }

    /* ---- Playground Scatter ---- */
    .playground-section {
        padding-bottom: 180px;
    }

    .scatter-area {
        position: relative;
        height: 420px;
    }

    .scatter-card {
        position: absolute;
        display: block;
        text-decoration: none;
        border-radius: 18px;
        overflow: hidden;
        cursor: pointer;
        box-shadow:
            0 1px 2px rgba(0, 0, 0, 0.08),
            0 6px 12px rgba(0, 0, 0, 0.07),
            0 20px 36px rgba(0, 0, 0, 0.05);
        transition: transform 0.22s cubic-bezier(0.175, 0.885, 0.32, 1.1),
                    box-shadow 0.22s ease;
    }

    .scatter-card:hover {
        box-shadow:
            0 2px 4px rgba(0, 0, 0, 0.10),
            0 10px 20px rgba(0, 0, 0, 0.09),
            0 30px 50px rgba(0, 0, 0, 0.07);
    }

    .card-arrow {
        position: absolute;
        top: 14px;
        right: 14px;
        font-size: 14px;
        color: var(--muted);
        pointer-events: none;
        line-height: 1;
    }

    .light-arrow {
        color: rgba(255, 255, 255, 0.8);
    }

    /* Xtend text card */
    .card-xtend {
        width: 240px;
        background: #f5f5f5;
        padding: 18px;
        left: 1%;
        top: 15px;
        transform: rotate(-5.5deg);
        z-index: 3;
    }

    :global(html[data-theme='dark']) .card-xtend {
        background: #1e1e20;
    }

    .card-xtend:hover {
        transform: rotate(-5.5deg) scale(1.04);
    }

    .xtend-inner {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
        align-items: center;
        pointer-events: none;
    }

    .xtend-meta {
        display: flex;
        flex-direction: column;
        gap: 6px;
    }

    .xtend-title {
        font-size: 17px;
        font-weight: 500;
        color: #111;
    }

    :global(html[data-theme='dark']) .xtend-title {
        color: #eee;
    }

    .xtend-desc {
        font-size: 13px;
        color: #888;
        line-height: 1.4;
    }

    .xtend-thumb {
        border-radius: 10px;
        overflow: hidden;
        aspect-ratio: 1;
        background: #ddd;
    }

    :global(html[data-theme='dark']) .xtend-thumb {
        background: #333;
    }

    .xtend-thumb img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        border-radius: 0;
    }

    /* Photo card */
    .card-photo {
        width: 155px;
        height: 190px;
        left: 19%;
        top: 200px;
        transform: rotate(3.8deg);
        z-index: 2;
    }

    .card-photo:hover {
        transform: rotate(3.8deg) scale(1.04);
    }

    .card-photo img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        border-radius: 0;
        pointer-events: none;
    }

    /* Respiratory card */
    .card-resy {
        width: 145px;
        height: 145px;
        left: 42%;
        top: 25px;
        transform: rotate(2.5deg);
        z-index: 2;
    }

    .card-resy:hover {
        transform: rotate(2.5deg) scale(1.04);
    }

    .card-resy img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        border-radius: 0;
        pointer-events: none;
    }

    /* Growceries dark card */
    .card-grow {
        width: 145px;
        height: 145px;
        left: calc(42% + 65px);
        top: 105px;
        transform: rotate(-4.2deg);
        z-index: 3;
        background: #111;
    }

    .card-grow:hover {
        transform: rotate(-4.2deg) scale(1.04);
    }

    .card-grow img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        border-radius: 0;
        pointer-events: none;
    }

    /* ---- Mobile ---- */
    @media (max-width: 800px) {
        .section-inner {
            width: 90%;
        }

        .page-section {
            padding: 50px 0;
        }

        .projects-grid {
            grid-template-columns: 1fr;
            gap: 12px;
        }

        .project-card {
            aspect-ratio: 4/3;
        }

        /* On mobile: switch to a 2-column grid for playground cards */
        .playground-section {
            padding-bottom: 50px;
        }

        .scatter-area {
            height: auto;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12px;
            position: static;
        }

        .scatter-card {
            position: static;
            transform: none;
            left: auto;
            top: auto;
            width: auto;
            height: 150px;
        }

        .scatter-card:hover {
            transform: scale(1.02);
        }

        .card-xtend {
            grid-column: span 2;
            height: auto;
            padding: 16px;
        }

        .card-xtend:hover {
            transform: scale(1.02);
        }

        .spacer100 {
            height: 60px;
        }
    }
</style>
