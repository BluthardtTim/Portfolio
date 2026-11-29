<script>
  const images = [
    { url: '../images/gallerie/02.webp' },
    { url: '../images/gallerie/03.webp' },
    { url: '../images/gallerie/04.webp' },
    { url: '../images/gallerie/05.webp' },
    { url: '../images/gallerie/06.webp' },
    { url: '../images/gallerie/07.webp' },
    { url: '../images/gallerie/08.webp' },
    { url: '../images/gallerie/09.webp' },
    { url: '../images/gallerie/11.webp' },
    { url: '../images/gallerie/12.webp' },
    { url: '../images/gallerie/13.webp' },
    { url: '../images/gallerie/14.webp' },
    { url: '../images/gallerie/15.webp' },
    { url: '../images/gallerie/16.webp' },
    { url: '../images/gallerie/17.webp' },
    { url: '../images/gallerie/18.webp' },
    { url: '../images/gallerie/19.webp' },
    { url: '../images/gallerie/20.webp' },
    { url: '../images/gallerie/21.webp' },
    { url: '../images/gallerie/22.webp' },
    { url: '../images/gallerie/23.webp' },
  ];
</script>

<main>
  <div class="gallery">
    {#each images as image}
      <img src={image.url} alt="Photo by Tim Bluthardt" loading="lazy" />
    {/each}
  </div>
</main>

<style>
  main {
    width: 100%;
  }

  .gallery {
    columns: 1;
    column-gap: 8px;
  }

  .gallery img {
    width: 100%;
    height: auto;
    display: block;
    border-radius: 2px;
    object-fit: cover;
    margin-bottom: 8px;
    break-inside: avoid;
  }

  @media (min-width: 600px) {
    .gallery { columns: 2; }
  }

  @media (min-width: 900px) {
    .gallery { columns: 3; }
  }

  @media (min-width: 1200px) {
    .gallery { columns: 4; }
  }
</style>
