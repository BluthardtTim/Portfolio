<script>
    import Credits from "$lib/components/Credits.svelte";
    import Footer from "$lib/components/Footer.svelte";
    import Image from "$lib/components/Image.svelte";
    import MoreProjects from "$lib/components/MoreProjects.svelte";
    import ProjectHeader from "$lib/components/ProjectHeader.svelte";
    import YouTubeVideoEmbed from "$lib/components/YouTubeVideoEmbed.svelte";


    let selectedProjects = ["Spot", "Traumpalast"];
    let GrowceriesVideourl = "https://youtu.be/Di2I94OvIoo";
    let teamNames = [
        {
            name: "Mark Schade",
            portfolio: "mshd.de",
        },
        {
            name: "Julia Zöllner",
            portfolio: "juliazoellner.com",
        },
        {
            name: "Hannah Moser",
            portfolio: "hannahsofie.de"
        }
    ];
    import Seo from "$lib/components/Seo.svelte";
    import { projectSeo } from "$lib/projects.js";

    const seo = projectSeo("growceries");
</script>

<Seo {...seo} />


<main>
    <ProjectHeader
        title="Growceries"
        description="A platform that connects local farmers with consumers."
        myRole="User Research, Information architecture, Visual Design, User Testing, Video"
        duration="one week"
        teamNames={teamNames}
    />

    <div class="pageWrapper">
        <div class="savespaceTop"></div>
        <div class="project_layout">
            <div class="txt">
                <h1 class="h5">Growceries – a local food platform from a Design Sprint</h1>
                <p>
                    As part of a university project, this project focuses on the concept
                    and design of an app that aims to prevent food waste. The project
                    followed the structure of the Google Design Sprint. Within a week,
                    topics such as user research, prototyping, etc. were addressed,
                    ending in the creation of a Minimum Viable Product (MVP) by the end
                    of the sprint."
                </p>
            </div>
            <Image
                src="../images/Growceries/GrowSprint.webp"
                caption="Google Design Sprint structure"
            />
            <div class="txt">
                <h2 class="h5">What is Growceries?</h2>
                <p>
                    Growceries is an MVP, a platform where farmers can reach out to
                    customers and customers can find locally grown food. Food waste can
                    be reduced because farmers or anyone else can sell their harvest
                    when there is too much for their own use. That allows customers to
                    have easier access to regional and ecological food.
                </p>
            </div>
    
            <Image
                src="../images/Growceries/GrowFlow.webp"
                caption="Workflow of Growceries"
            />
            <div class="txt">
                <h2 class="h5">Design Process</h2>
                <p>
                    First, we interviewed potential users to gain valuable
                    insights. Speaking to our target group, local farmers, and
                    environmentally friendly consumers helped us understand the
                    needs and problems of both sides. We discovered that
                    ecological and regional food is important to many people.
                    Driving somewhere else just to get regional food is often too
                    much effort.

                    So we needed a solution that brings transportation to a
                    minimum and also allows customers to travel farther if they
                    want to. Secondly, privacy is an important factor.
                    Therefore, it is important to hide the exact location of a
                    selling farmer, but at the same time let the customer know
                    how long it takes to get to the target location.
                    Additionally, the customer must be informed where to go and
                    pick up the goods.
                </p>
            </div>
            <div class="txt">
                <div></div>
                <p>
                    From these insights, we framed “How might we” questions to
                    clearly define the application's outcome. After in-depth
                    market research, we proceeded with initial sketches and
                    visualizations. The process also included user testing to
                    refine the concept. This led to the development of a final
                    Minimum Viable Product (MVP).
                </p>
            </div>
            <div class="txt">
                <h2 class="h5">Branding</h2>
                <p>
                    To create a professional look for our app, we developed
                    brand guidelines and applied them to our product. These guidelines
                    ensure an intuitive and visually appealing interface, making it easy
                    for users to navigate while maintaining consistency across the
                    application.
                </p>
            </div>
            <img src="../images/Growceries/GrowBranding.webp" alt="Growceries branding: logo, colour palette, icons and illustrations" loading="lazy" />
            <div class="txt">
                <h2 class="h5">Outcome of the project</h2>
                <p>
                    The result of the project is a fully functional prototype of the
                    Growceries app. The app connects local farmers with consumers,
                    allowing users to purchase fresh products directly from the farm.
                    The app also allows users to share their own products with others.
                    This helps reduce food waste.
                </p>
            </div>
            <YouTubeVideoEmbed url={GrowceriesVideourl} project="Growceries" />
        </div>
    </div>
    <Credits project="growceries" />

    <MoreProjects projectNames={selectedProjects} />
    <div class="startpageWrapper">
        <Footer />
    </div>
</main>

<style>
    .spacer {
        height: 7rem;
    }
    p {
        margin-bottom: 3rem;
    }
    img {
        margin-bottom: 3rem;
    }
</style>
