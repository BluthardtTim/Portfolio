<script>
    const cardDefs = [
        {
            key: 'xtend',
            title: 'Xtend',
            description: 'The innovative way of playing Jenga',
            imgUrl: '/images/XtendCard_mobile.webp',
            dark: false,
            rotation: -5.5,
            startRot: 9,
            initX: 12, initY: 18,
            mobileX: 4, mobileY: 9,
            route: '/playground/xtend',
        },
        {
            key: 'photo',
            title: 'Photography',
            description: 'A personal selection of photos',
            imgUrl: '/images/gallerie/17.webp',
            dark: false,
            rotation: 3.8,
            startRot: -7,
            initX: 28, initY: 55,
            mobileX: 5, mobileY: 65,
            route: '/playground/photo',
        },
        {
            key: 'respiratory',
            title: 'Respiratory System',
            description: 'An interactive exhibition design',
            imgUrl: '/images/RespyCard.webp',
            dark: false,
            imgOnly: true,
            rotation: 2.5,
            startRot: 8,
            initX: 60, initY: 14,
            mobileX: 58, mobileY: 4,
            route: '/playground/respiratorysystem',
            videoUrl: 'https://www.youtube.com/embed/wimssUKgVVg',
        },
        {
            key: 'growceries',
            title: 'Growceries',
            description: 'Connecting local farmers to reduce food waste',
            imgUrl: '/images/Growceries/Grow3.webp',
            dark: true,
            imgOnly: true,
            rotation: -4.2,
            startRot: -9,
            initX: 62, initY: 58,
            mobileX: 55, mobileY: 67,
            route: '/playground/growceries',
            videoUrl: 'https://www.youtube.com/embed/Di2I94OvIoo',
        },
        {
            key: 'favicon',
            title: 'favicon',
            imgUrl: '/images/faviconHighRes.webp',
            dark: false,
            rotation: 7.5,
            startRot: 11,
            initX: 27, initY: 51,
            mobileX: 61, mobileY: 30,
            route: null,
        },
    ];

    import { onMount, onDestroy } from 'svelte';
    import { browser } from '$app/environment';
    import Seo from '$lib/components/Seo.svelte';

    const linkedCards = cardDefs.filter((c) => c.route);

    const seo = {
        title: 'Playground — Interaction Design Experiments | Tim Bluthardt',
        description: 'An interactive playground showcasing Interaction Design projects by Tim Bluthardt — drag, explore, and discover.',
        path: '/playground',
        image: '/og/playground.jpg',
        jsonLd: [{
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Playground — Tim Bluthardt',
            url: 'https://timbluthardt.com/playground',
            author: { '@id': 'https://timbluthardt.com/#person' },
            hasPart: linkedCards.map((c) => ({
                '@type': 'CreativeWork',
                name: c.title,
                description: c.description,
                url: 'https://timbluthardt.com' + c.route
            }))
        }]
    };

    let cards = cardDefs.map((c, i) => ({ ...c, x: 0, y: 0, dragging: false, hasDragged: false, settling: false, entered: false, hoverRot: -c.rotation }));
    let activeOverlay = null;
    let overlayOpenedAt = 0;
    let mounted = false;

    // Unlock html scroll when overlay is open so iOS can scroll inside it
    $: if (browser && mounted) {
        if (activeOverlay) {
            document.documentElement.style.position = '';
            document.documentElement.style.overflow = '';
        } else {
            document.documentElement.style.position = 'fixed';
            document.documentElement.style.overflow = 'hidden';
        }
    }

    onDestroy(() => {
        if (browser) {
            document.body.style.overflow = '';
            document.documentElement.style.overflow = '';
            document.documentElement.style.position = '';
            document.documentElement.style.width = '';
        }
    });

    onMount(() => {
        document.body.style.overflow = 'hidden';
        document.documentElement.style.overflow = 'hidden';
        document.documentElement.style.position = 'fixed';
        document.documentElement.style.width = '100%';
        const mobile = window.innerWidth <= 600;
        cards = cards.map(c => ({
            ...c,
            x: ((mobile && c.mobileX != null ? c.mobileX : c.initX) / 100) * window.innerWidth,
            y: ((mobile && c.mobileY != null ? c.mobileY : c.initY) / 100) * window.innerHeight,
        }));
        mounted = true;
    });

    let dragIndex = null;
    let dragOffsetX = 0;
    let dragOffsetY = 0;
    let dragStartX = 0;
    let dragStartY = 0;

    function onPointerDown(e, i) {
        e.preventDefault();
        dragIndex = i;
        dragOffsetX = e.clientX - cards[i].x;
        dragOffsetY = e.clientY - cards[i].y;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        cards[i].dragging = true;
        cards[i].hasDragged = false;
        e.currentTarget.setPointerCapture(e.pointerId);
    }

    function onPointerMove(e) {
        if (dragIndex === null) return;
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;
        if (Math.abs(dx) > 4 || Math.abs(dy) > 4) cards[dragIndex].hasDragged = true;
        cards[dragIndex].x = e.clientX - dragOffsetX;
        cards[dragIndex].y = e.clientY - dragOffsetY;
        cards = cards;
    }

    function onPointerUp(i) {
        if (dragIndex === null) return;
        const wasDragged = cards[i].hasDragged;
        cards[i].dragging = false;
        dragIndex = null;
        if (wasDragged) {
            cards[i].settling = true;
            setTimeout(() => { cards[i].settling = false; cards = cards; }, 500);
        } else if (cards[i].route) {
            activeOverlay = cards[i];
            overlayOpenedAt = Date.now();
        }
    }

    function onCardEntered(i) {
        cards[i].entered = true;
        cards = cards;
    }

    function closeOverlay(e) {
        if (Date.now() - overlayOpenedAt < 350) return;
        if (e.target === e.currentTarget) activeOverlay = null;
    }
</script>

<Seo {...seo} />

<svelte:head>
    <!-- Preload card images -->
    <link rel="preload" as="image" href="/images/XtendCard_mobile.webp" />
    <link rel="preload" as="image" href="/images/gallerie/17.webp" />
    <link rel="preload" as="image" href="/images/RespyCard.webp" />
    <link rel="preload" as="image" href="/images/Growceries/Grow3.webp" />
    <link rel="preload" as="image" href="/images/faviconHighRes.webp" />
</svelte:head>

<svelte:window on:pointermove={onPointerMove} />

<div class="canvas">
    <div class="checker-bg"></div>
    <div class="canvas-center">
        <h1>My Playground</h1>
        <h6 class="sub">Interaction Design · Portfolio</h6>
    </div>

    <!-- Server-rendered project list: the floating cards below only exist
         after hydration, so crawlers and screen readers get real links here. -->
    <nav class="visually-hidden" aria-label="Playground projects">
        <ul>
            {#each linkedCards as card}
                <li>
                    <a href={card.route}>{card.title}</a>
                    {#if card.description}<span> — {card.description}</span>{/if}
                </li>
            {/each}
        </ul>
    </nav>

    {#if mounted}
        {#each cards as card, i}
            <div
                class="float-card-anchor"
                class:photo-anchor={card.key === 'photo'}
                class:imgonly-anchor={card.imgOnly}
                class:favicon-anchor={card.key === 'favicon'}
                style="transform: translate({card.x}px, {card.y}px) rotate({card.rotation}deg)"
                on:pointerdown={(e) => onPointerDown(e, i)}
                on:pointerup={() => onPointerUp(i)}
                role="button"
                tabindex="0"
                aria-label="Open {card.title}"
            >
                {#if card.key === 'favicon'}
                    <div
                        class="float-card favicon-card"
                        class:dragging={card.dragging}
                        class:settling={card.settling}
                        class:entered={card.entered}
                        style="--i: {i}; --hover-rot: {card.hoverRot}deg; --start-rot: {card.startRot}deg"
                        on:animationend={() => onCardEntered(i)}
                    >
                        <img src={card.imgUrl} alt="favicon" draggable="false" class="favicon-img" />
                    </div>
                {:else if card.key === 'photo'}
                    <div
                        class="float-card photo-card"
                        class:dragging={card.dragging}
                        class:settling={card.settling}
                        class:entered={card.entered}
                        style="--i: {i}; --hover-rot: {card.hoverRot}deg; --start-rot: {card.startRot}deg"
                        on:animationend={() => onCardEntered(i)}
                    >
                        <img src={card.imgUrl} alt={card.title} draggable="false" class="photo-only-img" />
                    </div>
                {:else if card.imgOnly}
                    <div
                        class="float-card imgonly-card"
                        class:dark={card.dark}
                        class:dragging={card.dragging}
                        class:settling={card.settling}
                        class:entered={card.entered}
                        style="--i: {i}; --hover-rot: {card.hoverRot}deg; --start-rot: {card.startRot}deg"
                        on:animationend={() => onCardEntered(i)}
                    >
                        <img src={card.imgUrl} alt={card.title} draggable="false" class="imgonly-img" />
                    </div>
                {:else}
                    <div
                        class="float-card"
                        class:dark={card.dark}
                        class:dragging={card.dragging}
                        class:settling={card.settling}
                        class:entered={card.entered}
                        style="--i: {i}; --hover-rot: {card.hoverRot}deg; --start-rot: {card.startRot}deg"
                        on:animationend={() => onCardEntered(i)}
                    >
                        <div class="card-body">
                            <div class="card-meta">
                                <p class="card-title">{card.title}</p>
                                <p class="card-desc">{card.description}</p>
                            </div>
                            <div class="card-img">
                                <img src={card.imgUrl} alt={card.title} draggable="false" />
                            </div>
                        </div>
                    </div>
                {/if}
            </div>
        {/each}
    {/if}

</div>

{#if activeOverlay}
    <!-- svelte-ignore a11y-click-events-have-key-events -->
    <!-- svelte-ignore a11y-no-static-element-interactions -->
    <div class="overlay-backdrop" on:click={closeOverlay}>
        <div class="overlay-card" class:overlay-gallery={activeOverlay.key === 'xtend'} class:overlay-video-card={activeOverlay.videoUrl}>
            <button class="overlay-close" on:click={() => activeOverlay = null}>✕</button>
            {#if activeOverlay.key === 'xtend'}
                <div class="xtend-gallery">
                    <img src="/images/Xtend/prototype.webp" alt="" draggable="false" />
                    <img src="/images/Xtend/robot.webp" alt="" draggable="false" />
                    <img src="/images/Xtend/robotControlls.webp" alt="" draggable="false" />
                    <img src="/images/Xtend/xtend.webp" alt="" draggable="false" />
                </div>
            {:else if activeOverlay.videoUrl}
                <div class="overlay-video-wrap">
                    <iframe
                        src="{activeOverlay.videoUrl}?autoplay=1&rel=0"
                        title={activeOverlay.title}
                        class="overlay-video"
                        frameborder="0"
                        allow="autoplay; fullscreen"
                        allowfullscreen
                    ></iframe>
                </div>
            {:else}
                <iframe
                    src="{activeOverlay.route}?embed=1"
                    title={activeOverlay.title}
                    class="overlay-iframe"
                    frameborder="0"
                ></iframe>
            {/if}
        </div>
    </div>
{/if}

<style>


    .canvas {
        position: fixed;
        inset: 0;
        background: var(--bg);
        overflow: hidden;
        user-select: none;
        touch-action: none;
    }

    .checker-bg {
        position: absolute;
        inset: 0;
        pointer-events: none;
        background-image:
            repeating-linear-gradient(0deg, var(--checker) 0px, var(--checker) 1px, transparent 1px, transparent 25px),
            repeating-linear-gradient(90deg, var(--checker) 0px, var(--checker) 1px, transparent 1px, transparent 25px);
        background-size: 25px 25px;
        -webkit-mask-image: radial-gradient(ellipse 70% 70% at 50% 50%, black 20%, transparent 100%);
        mask-image: radial-gradient(ellipse 70% 70% at 50% 50%, black 20%, transparent 100%);
    }

    :global(html[data-theme='dark']) .checker-bg {
        --checker: rgba(255,255,255,0.04);
    }

    :global(html:not([data-theme='dark'])) .checker-bg {
        --checker: rgba(0,0,0,0.035);
    }

    .canvas-center {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        text-align: center;
        pointer-events: none;
    }

    .canvas-center h1 {
        font-size: 3rem;
        color: var(--text);
        margin: 0 0 0.25rem;
    }

    .canvas-center .sub {
        margin: 0;
    }

    .float-card-anchor {
        position: absolute;
        top: 0;
        left: 0;
        width: 320px;
        cursor: grab;
        will-change: transform;
        touch-action: none;
    }


    .float-card {
        width: 100%;
        background: #f5f5f5;
        border-radius: 18px;
        padding: 20px;
        position: relative;
        --card-shadow-rest:
            0 0.4px 0.8px rgba(0,0,0,0.10),
            0 1.6px 3px rgba(0,0,0,0.09),
            0 6px 12px rgba(0,0,0,0.085),
            0 16px 28px rgba(0,0,0,0.075),
            0 32px 52px rgba(0,0,0,0.06);
        --card-shadow-hover:
            0 0.6px 1px rgba(0,0,0,0.11),
            0 2.5px 5px rgba(0,0,0,0.10),
            0 10px 18px rgba(0,0,0,0.10),
            0 24px 42px rgba(0,0,0,0.09),
            0 44px 70px rgba(0,0,0,0.08);
        --card-shadow-drag:
            0 1px 1.5px rgba(0,0,0,0.13),
            0 4px 8px rgba(0,0,0,0.13),
            0 14px 24px rgba(0,0,0,0.13),
            0 34px 56px rgba(0,0,0,0.12),
            0 64px 96px rgba(0,0,0,0.10);
        box-shadow:
            var(--card-shadow-rest),
            inset 0 1px 0 rgba(255,255,255,0.35),
            inset 0 -1px 0 rgba(0,0,0,0.05);
        transition: box-shadow 260ms cubic-bezier(.2,.85,.2,1), scale 220ms cubic-bezier(0.175, 0.885, 0.32, 1.1), rotate 220ms cubic-bezier(0.175, 0.885, 0.32, 1.2);
        transform-origin: center center;
        animation: blobIn 0.5s cubic-bezier(0.34, 1.1, 0.64, 1) both;
        animation-delay: calc(var(--i, 0) * 50ms);
    }

    :global(html[data-theme='dark']) .float-card {
        --card-shadow-rest:
            0 0.5px 1px rgba(0,0,0,0.40),
            0 2px 5px rgba(0,0,0,0.36),
            0 8px 16px rgba(0,0,0,0.34),
            0 20px 36px rgba(0,0,0,0.32),
            0 38px 64px rgba(0,0,0,0.28);
        --card-shadow-hover:
            0 0.6px 1.1px rgba(0,0,0,0.44),
            0 3px 6px rgba(0,0,0,0.42),
            0 12px 22px rgba(0,0,0,0.40),
            0 28px 50px rgba(0,0,0,0.36),
            0 52px 84px rgba(0,0,0,0.30);
        --card-shadow-drag:
            0 1px 2px rgba(0,0,0,0.48),
            0 5px 10px rgba(0,0,0,0.46),
            0 18px 30px rgba(0,0,0,0.44),
            0 42px 70px rgba(0,0,0,0.40),
            0 72px 112px rgba(0,0,0,0.34);
        box-shadow:
            var(--card-shadow-rest),
            inset 0 1px 0 rgba(255,255,255,0.06),
            inset 0 -1px 0 rgba(0,0,0,0.36);
    }

    .float-card.entered {
        animation: none;
    }

    @keyframes blobIn {
        0%   { scale: 0.6; opacity: 0; rotate: var(--start-rot, -8deg); }
        60%  { opacity: 1; }
        100% { scale: 1; opacity: 1; rotate: 0deg; }
    }

    .float-card:not(.dragging):not(.settling):hover {
        scale: 1.04;
        rotate: var(--hover-rot, 2deg);
        box-shadow:
            var(--card-shadow-hover),
            inset 0 1px 0 rgba(255,255,255,0.32),
            inset 0 -1px 0 rgba(0,0,0,0.06);
    }

    .float-card.dark { background: #111; }

    .photo-anchor {
        width: 230px;
    }

    .imgonly-anchor {
        width: 150px;
    }

    .imgonly-card {
        width: 150px;
        height: 150px;
        padding: 0;
        overflow: hidden;
        position: relative;
    }

    .imgonly-card.dark {
        background: #111;
    }

    .imgonly-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        border-radius: 18px;
        pointer-events: none;
    }

    .favicon-anchor {
        width: 72px;
    }

    .favicon-card {
        width: 72px;
        height: 72px;
        padding: 0;
        background: transparent;
        box-shadow: none;
        border-radius: 12px;
        transition: scale 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.1), rotate 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.2);
    }

    .favicon-img {
        width: 100%;
        height: 100%;
        object-fit: contain;
        display: block;
        pointer-events: none;
        user-select: none;
    }

    .photo-card {
        width: 230px;
        height: 230px;
        padding: 0;
        overflow: hidden;
        position: relative;
    }

    .photo-only-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        border-radius: 18px;
        pointer-events: none;
    }

    .float-card-anchor.dragging, .float-card-anchor:has(.dragging) { cursor: grabbing; }

    .float-card.dragging {
        cursor: grabbing;
        box-shadow:
            var(--card-shadow-drag),
            inset 0 1px 0 rgba(255,255,255,0.24),
            inset 0 -1px 0 rgba(0,0,0,0.08);
        scale: 1.02;
        transition: box-shadow 180ms ease, scale 0.15s cubic-bezier(0.175, 0.885, 0.32, 1.4);
    }

    .float-card.settling {
        animation: blobSettle 0.35s ease-out both;
        transition: box-shadow 0.2s ease;
    }

    @keyframes blobSettle {
        0%   { scale: 1; }
        40%  { scale: 1.025; }
        100% { scale: 1; }
    }


    .card-body {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
        align-items: center;
        pointer-events: none;
    }

    .card-meta { display: flex; flex-direction: column; gap: 6px; }

    .card-title { font-size: 18px; font-weight: 500; color: #111; margin: 0; }
    .float-card.dark .card-title { color: #fff; }

    .card-desc { font-size: 16px; color: #888; margin: 0; line-height: 1.4; }
    .float-card.dark .card-desc { color: rgba(255,255,255,0.45); }

    .card-img {
        border-radius: 10px;
        overflow: hidden;
        aspect-ratio: 1;
        background: #ddd;
    }

    .float-card.dark .card-img { background: #222; }
    .card-img img { width: 100%; height: 100%; object-fit: cover; display: block; }

    .overlay-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(255,255,255,0.45);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        padding: 20px;
    }

    :global(html[data-theme='dark']) .overlay-backdrop {
        background: rgba(30,30,30,0.5);
    }

    .overlay-card {
        background: var(--bg);
        border-radius: 20px;
        width: 100%;
        max-width: 1280px;
        height: 90vh;
        overflow-y: auto;
        -webkit-overflow-scrolling: touch;
        overscroll-behavior: contain;
        position: relative;
        flex-shrink: 0;
    }

    .overlay-iframe {
        width: 100%;
        height: 100%;
        border: none;
        display: block;
    }

    .overlay-video-card {
        height: auto;
        max-height: 90vh;
        overflow: hidden;
        background: #000;
        flex-shrink: 0;
    }

    .overlay-video-wrap {
        margin: 12px;
        border-radius: 10px;
        overflow: hidden;
        aspect-ratio: 16 / 9;
    }

    .overlay-video {
        width: 100%;
        height: 100%;
        border: none;
        display: block;
    }

    .overlay-gallery {
        overflow-y: auto;
        -webkit-overflow-scrolling: touch;
        overscroll-behavior: contain;
        height: 90vh;
        background: #fff;
    }

    .xtend-gallery {
        display: flex;
        flex-direction: column;
        gap: 12px;
        padding: 12px;
    }

    .xtend-gallery img {
        width: 100%;
        display: block;
        object-fit: cover;
        pointer-events: none;
    }

    .overlay-close {
        position: absolute;
        top: 14px;
        right: 14px;
        background: rgba(128,128,128,0.15);
        border: none;
        border-radius: 50%;
        width: 32px;
        height: 32px;
        font-size: 13px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--text);
        z-index: 10;
        backdrop-filter: blur(4px);
    }

    .overlay-close:hover { background: rgba(128,128,128,0.25); }

    @media (max-width: 600px) {
        .overlay-backdrop {
            padding: 16px;
        }
        .overlay-card {
            height: 90vh;
            max-height: 90vh;
        }
        .overlay-video-card {
            height: auto;
            max-height: 90vh;
        }
        .canvas-center h1 { font-size: 2rem; white-space: nowrap; }
        .float-card-anchor { width: 230px; }
    }
</style>
