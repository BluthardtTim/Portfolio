<script>
    import Credits from "$lib/components/Credits.svelte";
    import Footer from "$lib/components/Footer.svelte";
    import Image from "$lib/components/Image.svelte";
    import ProjectHeader from "$lib/components/ProjectHeader.svelte";
    import YouTubeVideoEmbed from "$lib/components/YouTubeVideoEmbed.svelte";

    let teamNames = ["Amelie", "Julia", "Tim"];
    let selectedProjects = ["Spot", "Growceries"];
    import Seo from "$lib/components/Seo.svelte";
    import { projectSeo } from "$lib/projects.js";

    const seo = projectSeo("xtend");
</script>

<Seo {...seo} />

<main>
    <ProjectHeader
        title="Xtend"
        description="The innovative way of playing Jenga"
        myRole="Concept, Prototype, Video"
        duration="four months"
        {teamNames}
    />

    <div class="pageWrapper">
        <div class="savespaceTop"></div>
        <div class="project_layout">
            <div class="txt">
                <h1 class="h5">Xtend – a one-hand controller for a Jenga robot</h1>
                <p>
                    This was a university project where the goal of the project
                    was to design and develop a controller to easily navigate a
                    Jenga robot to push Jenga blocks out of the Jenga tower.
                    Xtend is a one-hand controller optimized to control each
                    level of freedom of the robot with one finger. The goal of
                    the project was to get an idea of how physical interfaces
                    present different challenges than digital interfaces. We
                    needed to get an idea of how affordance can allow users to
                    understand which button triggers which function.
                </p>
            </div>

            <div class="txt">
                <h2 class="h5">The robot</h2>
                <p>
                    The robot was not built by us, it was given to us by our
                professors at the university. So we had to build every function
                of the robot into a controller. The robot has several functions:
                Thanks to special wheels, the robot has the ability to move not
                only forward and backward, but also sideways and rotate around
                its own axis. The built-in measuring wheel is there to push out
                the bricks. So the measuring wheel is able to go up and down and
                push out and go back in.
                </p>
            </div>
        </div>
        <Image
            src="../images/Xtend/robotControlls.webp"
            caption="movement of the robot"
        />
        <Image src="../images/Xtend/robot.webp" caption="" alt="The Jenga robot next to a Jenga tower, from three angles" />

        <div class="spacer"></div>
        <h2 class="h5">Prototype</h2>
        <Image src="../images/Xtend/prototype.webp" caption="" alt="Building and testing the Xtend controller prototype" />

        <div class="spacer"></div>
        <h2 class="h5">Xtend</h2>
        <Image src="../images/Xtend/xtend.webp" caption="" alt="The final Xtend one-hand controller from several angles" />

        <div class="spacer"></div>
        <h2 class="h5">This is Xtend</h2>
        <YouTubeVideoEmbed url="https://youtu.be/2iG09vxBUnU" project="Xtend" />
    </div>
    <Credits project="xtend" />

    <div class="startpageWrapper">
        <Footer />
    </div>
</main>

<style>
    
</style>
