<script>
  const images = [
    { url: '../images/EventPhotos/1.webp' },
    { url: '../images/EventPhotos/2.webp' },
    { url: '../images/EventPhotos/3.webp' },
    { url: '../images/EventPhotos/4.webp' },
    { url: '../images/EventPhotos/5.webp' },
    { url: '../images/EventPhotos/6.webp' },
    { url: '../images/EventPhotos/7.webp' },
    { url: '../images/EventPhotos/8.webp' },
    { url: '../images/EventPhotos/9.webp' },
    { url: '../images/EventPhotos/10.webp' },
    { url: '../images/EventPhotos/11.webp' },
    { url: '../images/EventPhotos/12.webp' },
    { url: '../images/EventPhotos/13.webp' },
    { url: '../images/EventPhotos/14.webp' },
    { url: '../images/EventPhotos/15.webp' },
    { url: '../images/EventPhotos/16.webp' },
    { url: '../images/EventPhotos/17.webp' },
    { url: '../images/EventPhotos/18.webp' },
    { url: '../images/EventPhotos/19.webp' },
    { url: '../images/EventPhotos/20.webp' },
    { url: '../images/EventPhotos/21.webp' },
  ];

  let column1 = [];
  let column2 = [];
  let column3 = [];
  let column4 = [];

  $: distributeImages();

  function distributeImages() {
    column1 = [];
    column2 = [];
    column3 = [];
    column4 = [];
    images.forEach((image, index) => {
      if (index % 4 === 0) column1.push(image);
      else if (index % 4 === 1) column2.push(image);
      else if (index % 4 === 2) column3.push(image);
      else column4.push(image);
    });
  }
    import Seo from "$lib/components/Seo.svelte";

    const seo = {
        "title": "Event & Concert Photography | Tim Bluthardt",
        "description": "Concert, festival and cultural event photography by Tim Bluthardt, a designer and photographer based in Schwäbisch Gmünd, Germany.",
        "path": "/eventphotography",
        "image": "/og/eventphotography.jpg",
        "type": "article",
        "jsonLd": [
            {
                "@context": "https://schema.org",
                "@type": "CreativeWork",
                "name": "Event Photography",
                "description": "A selection of photos from concerts, festivals, and cultural events by Tim Bluthardt.",
                "url": "https://timbluthardt.com/eventphotography",
                "image": "https://timbluthardt.com/og/eventphotography.jpg",
                "creator": {
                    "@id": "https://timbluthardt.com/#person"
                },
                "isPartOf": {
                    "@id": "https://timbluthardt.com/#website"
                },
                "sourceOrganization": {
                    "@type": "CollegeOrUniversity",
                    "name": "HfG Schwäbisch Gmünd"
                },
                "inLanguage": "en"
            },
            {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                "itemListElement": [
                    {
                        "@type": "ListItem",
                        "position": 1,
                        "name": "Home",
                        "item": "https://timbluthardt.com/"
                    },
                    {
                        "@type": "ListItem",
                        "position": 2,
                        "name": "Event Photography",
                        "item": "https://timbluthardt.com/eventphotography"
                    }
                ]
            }
        ]
    };
</script>

<Seo {...seo} />


<main>
  <h1 class="visually-hidden">Event and concert photography by Tim Bluthardt</h1>
  <div class="gallery">
    <!-- Erste Spalte -->
    <div class="column">
      {#each column1 as image}
        <img src={image.url} alt="Concert and event photo by Tim Bluthardt" loading="lazy" />
      {/each}
    </div>
    
    <!-- Zweite Spalte -->
    <div class="column">
      {#each column2 as image}
        <img src={image.url} alt="Concert and event photo by Tim Bluthardt" loading="lazy" />
      {/each}
    </div>
    
    <!-- Dritte Spalte -->
    <div class="column">
      {#each column3 as image}
        <img src={image.url} alt="Concert and event photo by Tim Bluthardt" loading="lazy" />
      {/each}
    </div>

    <!-- Vierte Spalte -->
    <div class="column">
      {#each column4 as image}
        <img src={image.url} alt="Concert and event photo by Tim Bluthardt" loading="lazy" />
      {/each}
    </div>
  </div>
</main>

<style>
  main {
    width: 100%;
    padding: 2rem 10rem;
  }
  .gallery {
    display: grid;
    gap: 3rem;
  }
  .column {
    display: flex;
    flex-direction: column;
    gap: 3rem;
  }

  .gallery img {
    width: 100%;
    height: auto;
    border-radius: 2px;
    object-fit: cover;
    transition: transform 0.3s ease;
  }

  /* Responsive grid layout */
  @media (min-width: 600px) {
    .gallery {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (min-width: 900px) {
    .gallery {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  @media (min-width: 1200px) {
    .gallery {
      grid-template-columns: repeat(4, 1fr); /* Update to 4 columns */
    }
  }
</style>
