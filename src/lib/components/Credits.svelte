<script>
    import { projects } from "$lib/projects.js";

    /** Key into $lib/projects.js — role, duration and team live there. */
    export let project;

    $: p = projects[project];
</script>

<main>
    <div class="pageWrapper CaseStudyCredits">
        <div>
            <p><strong>My role</strong></p>
            <p>{p.role}</p>
        </div>
        <div>
            <p><strong>Duration</strong></p>
            <p>{p.duration}{p.year ? `, ${p.year}` : ""}</p>
        </div>
        <div>
            <p><strong>Teammates</strong></p>
            <div class="teammates">
                {#each p.team as member}
                    {#if member.portfolio}
                        <a href="https://{member.portfolio}" target="_blank" rel="noopener"><p>{member.name}</p></a>
                    {:else}
                        <p>{member.name}</p>
                    {/if}
                {/each}
            </div>
        </div>
    </div>
</main>

<style>
    .CaseStudyCredits div.teammates {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
        margin: 0;
        max-width: none;
    }
    .CaseStudyCredits div.teammates > p,
    .CaseStudyCredits div.teammates a p {
        text-align: left;
    }
    .teammates a {
        color: inherit;
    }
    p strong {
        font-weight: 600;
    }
    .CaseStudyCredits {
        margin-top: 15vh;
    }
    .CaseStudyCredits div {
        display: grid;
        grid-template-columns: 1fr 1fr;
        margin: 0 auto;
        gap: 2rem;
        max-width: 800px;
        width: 100%;
    }
    .CaseStudyCredits div p:first-child {
        text-align: right;
    }
    .CaseStudyCredits div p:first-child strong {
        font-family: var(--font-heading);
        font-weight: 400;
    }
    @media (max-width: 800px) {
        .CaseStudyCredits {
            margin-top: 60px;
            width: 100%;
            gap: 20px;
            grid-template-columns: 1fr 1fr;
        }
    }
    @media (max-width: 600px) {
        .CaseStudyCredits {
            width: 100%;
            grid-template-columns: 1fr;
        }
        .CaseStudyCredits div {
            grid-template-columns: 1fr;
            gap: 0;
            margin-bottom: 2rem;
        }
        .CaseStudyCredits div p:first-child {
            text-align: left;
        }
        .CaseStudyCredits div p:last-child {
            text-align: left;
        }
        .CaseStudyCredits div p {
            text-align: left;
        }
        .CaseStudyCredits div p:first-child {
            text-align: left;
        }
        .CaseStudyCredits div p:last-child {
            text-align: left;
        }
    }
</style>
