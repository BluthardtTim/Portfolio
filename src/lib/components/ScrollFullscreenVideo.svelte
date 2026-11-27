<script>
    export let src = "";
    export let alt = "";
    export let poster = "";
</script>

<div class="video-wrapper">
    <div class="video-frame">
        <video
            {src}
            {poster}
            autoplay
            muted
            playsinline
            loop
            preload="auto"
            aria-label={alt}
            title={alt}
        >
            <slot />
        </video>
    </div>
</div>

<style>
    .video-wrapper {
        width: 100%;
        margin-bottom: 3rem;
    }

    .video-frame {
        overflow: hidden;
        border-radius: 24px;
        width: 100%;
        line-height: 0;
    }

    .video-frame video {
        width: 100%;
        height: auto;
        display: block;
        border: 0;
        outline: 0;
        margin-bottom: 0;
        border-radius: 0;
    }
</style>
