<script>
    import Cardflowfunction from "$lib/components/Cardflowfunction.svelte";
    import Contact from "$lib/components/Contact.svelte";
    import Footer from "$lib/components/Footer.svelte";
    import HeaderDesignPortfolio from "$lib/components/HeaderDesignPortfolio.svelte";
    import Techstack from "$lib/components/Techstack.svelte";
    import Seo from "$lib/components/Seo.svelte";

    const seo = {
        "title": "Tim Bluthardt — Interaction Designer | Portfolio",
        "description": "Portfolio of Tim Bluthardt, Interaction Designer studying at HfG Schwäbisch Gmünd: case studies in UX, product design, spatial and physical computing.",
        "path": "/",
        "image": "/og/home.jpg"
    };
</script>

<Seo {...seo} />


<main>
    <HeaderDesignPortfolio />
    <div class="spacer50"></div>
    <Cardflowfunction />
    <div class="startpageWrapper">
        <div class="spacer100"></div>
        <div class="project_layout">
            <div class="txt">
                <div></div>
                <div>
                    <h2 class="h5">Let’s connect and bring ideas to life!</h2>
                    <p>
                        If your interested to chat about emerging topics. I'm always happy to have a coffee chat and talk!
                    </p>
                    <p>
                        You can reach me on <a
                            href="https://www.linkedin.com/in/tim-bluthardt/"
                            >linkedIn</a
                        >
                    </p>
                </div>
            </div>
        </div>
        <!-- <Techstack /> -->
    </div>
    <div class="spacer100"></div>
    <Footer />
</main>

<style>
    .spacer100 {
        height: 150px;
    }
    .spacer50 {
        height: 50px;
    }
    p {
        color: var(--text);
        max-width: 900px;
    }
    .h5 {
        margin-bottom: 2rem;
    }
</style>
