<script>
    import { onMount, tick } from "svelte";
    import { page } from "$app/stores";
    import { browser } from "$app/environment";

    // Pages are prerendered, so query params are only readable in the browser.
    $: isEmbed = browser && $page.url.searchParams.get('embed') === '1';

    let selectedItem = "projects";
    let highlightLeft = "0px";
    let highlightWidth = "0px";
    let ismobile = false;

    let projectsButton, aboutMeButton, playgroundButton, highlightEl;

    async function setSelected(button) {
        selectedItem = button;
        await tick(); // warte auf DOM-Update
        updateHighlightPosition();
    }

    function updateHighlightPosition() {
        const buttonMap = {
            projects: projectsButton,
            aboutme: aboutMeButton,
            playground: playgroundButton,
        };

        const button = buttonMap[selectedItem];
        if (button) {
            highlightLeft = `${button.offsetLeft}px`;
            highlightWidth = `${button.offsetWidth}px`;
        }
    }

    function updateFromRoute(pathname) {
        if (pathname.startsWith("/aboutme")) {
            selectedItem = "aboutme";
        } else if (pathname.startsWith("/playground")) {
            selectedItem = "playground";
        } else {
            selectedItem = "projects";
        }
    }

    onMount(async () => {
        const path = $page.url.pathname;

        if (path.includes("aboutme")) {
            selectedItem = "aboutme";
        } else if (path.includes("playground")) {
            selectedItem = "playground";
        } else {
            selectedItem = "projects"; // fallback
        }

        await tick();
        await document.fonts.ready;

        const buttonMap = { projects: projectsButton, aboutme: aboutMeButton, playground: playgroundButton };
        const btn = buttonMap[selectedItem];
        if (btn && highlightEl) {
            // Snap to center of active button with no transition
            highlightEl.style.transition = 'none';
            highlightEl.style.left = `${btn.offsetLeft + btn.offsetWidth / 2}px`;
            highlightEl.style.width = '0px';
            // Force a synchronous layout so the snap position is committed
            highlightEl.getBoundingClientRect();
            // Restore CSS transition and animate to final position
            highlightEl.style.transition = '';
            highlightEl.style.left = `${btn.offsetLeft}px`;
            highlightEl.style.width = `${btn.offsetWidth}px`;
        }
    });

    // Reagiere auf Route-Wechsel und halte die Highlight-Position synchron
    $: (async () => {
        const current = $page.url.pathname;
        updateFromRoute(current);
        await tick();
        updateHighlightPosition();
    })();
</script>

<main>
    {#if !isEmbed}
    <div id="wrapper">
        <div class="NavbarWrapper">
            <div
                class="highlight"
                bind:this={highlightEl}
                style="left: {highlightLeft}; width: {highlightWidth};"
            ></div>

            <a
                class="ankerlink"
                href="/"
                bind:this={projectsButton}
                on:click={() => setSelected("projects")}
                aria-current={selectedItem === "projects" ? "page" : undefined}
            >
                <div
                    class="NavButton"
                    class:active={selectedItem === "projects"}
                >
                    <!-- {#if !ismobile}
                        <img src="../images/icons/folders-light.svg" alt="" />
                    {/if}
                    {#if selectedItem === "projects" || ismobile} -->
                    <p>Projects</p>
                    <!-- {/if} -->
                </div>
            </a>

            <a
                class="ankerlink"
                href="/playground"
                bind:this={playgroundButton}
                on:click={() => setSelected("playground")}
                aria-current={selectedItem === "playground"
                    ? "page"
                    : undefined}
            >
                <div
                    class="NavButton"
                    class:active={selectedItem === "playground"}
                >
                    <!-- {#if !ismobile}
                        <img
                            src="../images/icons/pen-nib-light_white.svg"
                            alt=""
                        />
                    {/if}
                    {#if selectedItem === "playground" || ismobile} -->
                    <p>Playground</p>
                    <!-- {/if} -->
                </div>
            </a>

            <a
                class="ankerlink"
                href="/aboutme"
                bind:this={aboutMeButton}
                on:click={() => setSelected("aboutme")}
                aria-current={selectedItem === "aboutme" ? "page" : undefined}
            >
                <div
                    class="NavButton"
                    class:active={selectedItem === "aboutme"}
                >
                    <!-- {#if !ismobile}
                        <img src="../images/icons/user-light.svg" alt="" />
                    {/if}
                    {#if selectedItem === "aboutme" || ismobile} -->
                    <p>About</p>
                    <!-- {/if} -->
                </div>
            </a>
        </div>
    </div>
    {/if}
</main>

<style>
    main {
        display: flex;
        align-items: center;
        justify-content: center;
    }
    #wrapper {
        display: flex;
        justify-content: center;
        position: fixed;
        margin-bottom: 40px;
        bottom: 0;
        gap: 20px;
        /* Hoch genug setzen, damit nichts darüber liegt */
        z-index: 9999;
        /* Blur und Radius auf die eigentliche Navbar verlegt */
    }
    .NavbarWrapper {
        position: relative;
        height: 56px;
        padding: 4px;
        background: linear-gradient(180deg, rgb(70, 68, 68) 0%, rgb(41, 41, 41) 100%);
        border: solid 1px #646464;
        border-radius: 50px;
        box-shadow:
            0 5px 6px rgba(0, 0, 0, 0.10),
            0 21px 10.5px rgba(0, 0, 0, 0.09),
            0 47px 14px rgba(0, 0, 0, 0.05),
            inset 0 1px 0 rgba(255, 255, 255, 0.08),
            inset 0 -1px 0 rgba(0, 0, 0, 0.30);
        display: flex;
        align-items: center;
        z-index: 100;
        backdrop-filter: blur(7.5px);
        -webkit-backdrop-filter: blur(7.5px);
        overflow: hidden;
        pointer-events: auto;
    }
    .NavbarWrapper p {
        font-size: 16px;
        font-weight: 400;
    }

    .highlight {
        position: absolute;
        top: 4px;
        bottom: 4px;
        background-color: white;
        border-radius: 24px;
        transition: left 0.45s cubic-bezier(0.4, 0, 0.2, 1), width 0.45s cubic-bezier(0.4, 0, 0.2, 1);
        z-index: 0;
        pointer-events: none;
    }
    .active {
        color: #272727;
    }
    .NavButton {
        height: 100%;
        padding: 0px 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1;
    }
    .ankerlink {
        text-decoration: none;
        z-index: 2;
        color: #e5e5e5;
        display: block;
        height: 100%;
    }
    .ankerlink:hover {
        color: white;
    }

    @media (max-width: 800px) {
        #wrapper {
            gap: 15px;
            margin-bottom: 15px;
        }
        .NavButton {
            flex-direction: column;
        }
        .NavButton p {
            font-size: 14px;
        }
    }
</style>
