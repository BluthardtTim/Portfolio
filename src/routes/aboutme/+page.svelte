<script>
    import Footer from "$lib/components/Footer.svelte";
    import MeIcons from "$lib/components/MeIcons.svelte";

    import Seo from "$lib/components/Seo.svelte";

    const seo = {
        "title": "About Tim Bluthardt — Interaction Designer",
        "description": "Hi, I'm Tim — an Interaction Designer studying at HfG Schwäbisch Gmünd with a passion for new technologies, UX, and physical computing.",
        "path": "/aboutme",
        "image": "/og/aboutme.jpg",
        "type": "profile",
        "jsonLd": [
            {
                "@context": "https://schema.org",
                "@type": "ProfilePage",
                "url": "https://timbluthardt.com/aboutme",
                "mainEntity": {
                    "@id": "https://timbluthardt.com/#person"
                }
            }
        ]
    };
</script>

<Seo {...seo} />


<main>
    <div class="pageWrapper">
        <div class="savespaceTop"></div>
        <div class="project_layout">
            <div class="txt">
                <div>
                    <h1 class="h5">Hi, I'm Tim</h1>
                    <h6>I design digital products</h6>
                </div>
                <p>
                    I'm currently studying Interaction Design at the University of
                    Design in Schwäbisch Gmünd, Germany. I have a strong interest
                in new technologies and I'm curious about where the future of
                technology is heading. In my studies, I'm exploring how design
                and technology are coming together to create meaningful user
                experiences, and I'm excited to be part of this ever-evolving
                field. I'm always looking for new opportunities to learn and
                grow as a designer.
                </p>
            </div>
            <div class="txt">
                <div></div>
                <p>
                    Apart from design, I'm passionate about sports. Most of my
                    free time I spend on my mountainbike, always looking for
                    technical challenges on the trails. I also enjoy other
                    physical activities such as jogging, going to the gym or
                    playing basketball with friends.
                </p>
            </div>
            <div class="txt">
                <div></div>
                <p>
                    My other creative passion is photography. I discovered my
                    passion for photography a few years ago, and since then it has
                    become difficult to leave my camera at home. If you are
                    interested in seeing more of my work, have a look at my
                    <a href="/playground/photo">gallery</a>.
                </p>
            </div>
            <div class="txt">
                <div></div>
                <p>
                    Since I like riding bikes, cooking, traveling, photography,
                    and videography, I am passionate about creating and developing
                    ideas. I also love to step outside, take a deep breath, gain
                    fresh perspectives, and find inspiration.
                </p>
            </div>
        </div>
        <div class="spacer"></div>
    </div>
    <Footer />

</main>

<style>
.txt {
    margin-bottom: 0rem;
}
</style>
