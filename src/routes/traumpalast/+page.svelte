<script>
    import Credits from "$lib/components/Credits.svelte";
    import Footer from "$lib/components/Footer.svelte";
    import Image from "$lib/components/Image.svelte";
    import MoreProjects from "$lib/components/MoreProjects.svelte";
    import ProjectHeader from "$lib/components/ProjectHeader.svelte";

    let TraupalastVideourl = "https://youtu.be/wguCO5G26hc";

    let teamNames = ["Joshua Quere", "Dimitri Wagner"];
    let selectedProjects = ["Growceries", "Spot"];
    import Seo from "$lib/components/Seo.svelte";
    import { projectSeo } from "$lib/projects.js";

    const seo = projectSeo("traumpalast");
</script>

<Seo {...seo} />


<main>
    <ProjectHeader
        title="Traumpalast"
        description="An Application Redesign"
        myRole="User Research, Information architecture, Visual Design, User Testing, Video"
        duration="four months"
        {teamNames}
    />

    <div class="pageWrapper">
        <div class="savespaceTop"></div>
        <div>
            <h1 class="h5">Traumpalast – redesigning a cinema app</h1>
            <p class="twocoloumns">
                "Traumpalast" is a cinema chain from southern Germany with an app
                that has an old design and needs a makeover. And that's exactly
                what we did! We looked at the customer journey of the current
                Traumpalast app, studied what other cinema brands do well, and
                redesigned the Traumpalast app from scratch. This included
                rethinking the concept, user journey, features, and visual
                design.
            </p>
        </div>
        <div class="spacer"></div>
        <div>
            <h2 class="h5">Why Redesign the Traumpalast App?</h2>
            <p class="twocoloumns">
                The navigation structure of the old Traumpalast app was chaotic
                and unstructured, with many possible ways to reach the same
                pages or features. The app also appeared to be an exact copy of
                the website, with features unnecessary for mobile applications
                such as "go back" or "scroll up" buttons in the navigation bar.
                The app lacked a clear visual hierarchy to guide users through
                the interface. Additionally, we believed that a cinema visit is
                an experience in itself, and we wanted to reflect this through
                the app's appearance.
            </p>
        </div>
        <div class="spacer"></div>
        <div>
            <h2 class="h5">Design Process</h2>
            <p class="twocoloumns">
                With the current app in our hands, we started by examining the
                old navigation structure. Afterwards, we created a feature list
                and Kano model to remove unnecessary features and used the
                insights to define a new concept for the Traumpalast app. After
                forming personas for a potential user group, we did user
                research to find the exact needs and build the new visual
                design upon these insights. Based on these results, we created
                mid-fidelity wireframes.
            </p>
        </div>
        <Image
            src="../images/Traumpalast/Wireframes.webp"
            caption="mid-fidelity wireframes"
        />

        <div class="spacer"></div>
        <div>
            <h2 class="h5">The new Traumpalast App</h2>
            <p class="twocoloumns">
                To create a playful yet professional look for our app, we
                developed brand guidelines and applied them to our product.
                These brand guidelines ensure a consistent user interface and
                help users navigate through the app.
            </p>
        </div>
        <Image
            src="../images/Traumpalast/Branding.webp"
            caption="design system"
        />

        <div class="spacer"></div>
        <div>
            <p class="twocoloumns">
                To present the final visual design, this is how we made sure
                the "How might we" questions defined at the beginning of the
                process are implemented in the new design:
            </p>
        </div>
        <Image src="../images/Traumpalast/Traum_HMW01.webp" caption="" alt="Redesigned Traumpalast cinema app: film and ticket screens (1 of 4)" />
        <Image src="../images/Traumpalast/Traum_HMW02.webp" caption="" alt="Redesigned Traumpalast cinema app: film and ticket screens (2 of 4)" />
        <Image src="../images/Traumpalast/Traum_HMW03.webp" caption="" alt="Redesigned Traumpalast cinema app: film and ticket screens (3 of 4)" />
        <Image src="../images/Traumpalast/Traum_HMW04.webp" caption="" alt="Redesigned Traumpalast cinema app: film and ticket screens (4 of 4)" />
    </div>
    <Credits project="traumpalast" />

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
    @media (max-width: 800px) {
        p {
            margin-bottom: 1rem;
        }
    }
</style>
