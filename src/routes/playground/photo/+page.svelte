<script>
    import Footer from "$lib/components/Footer.svelte";
    import Gallerie from "$lib/components/Gallerie.svelte";

    import Seo from "$lib/components/Seo.svelte";

    const seo = {
        "title": "Photography | Tim Bluthardt",
        "description": "A personal selection of photography by Tim Bluthardt. More on Instagram at @blugraphy.jpg.",
        "path": "/playground/photo",
        "image": "/og/photo.jpg"
    };
</script>

<Seo {...seo} />

<main>
    <h1 class="visually-hidden">Photography by Tim Bluthardt</h1>
    <div id="wrapper">
        <Gallerie />
    </div>
    <div class="spacer"></div>
    <div style="text-align: center;">
        <p>More pictures on Instagram <a href="https://www.instagram.com/blugraphy.jpg/" target="_blank">@blugraphy.jpg</a> </p>
    </div>
    <div class="spacer"></div>
</main>

<style>
    #wrapper {
        padding: 20px;
    }
    p {
        color: #9d9d9d;
        font-size: 18px;
    }
</style>
