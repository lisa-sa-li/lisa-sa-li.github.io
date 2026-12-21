import Layout from "../components/Layout";
import ProjectList from "../components/ProjectList";
import { featuredProjects, otherProjects } from "../content/projects";
import useScrollReveal from "../hooks/useScrollReveal";

export default function Home() {
    useScrollReveal();
    return (
        <Layout>
            <div className="name-div" id="name-div">
                <div className="name-content">
                    <div className="name-text">
                        <div className="Lisa-div">
                            <h1 id="Lisa">Lisa</h1>
                            <p id="Lisa1">Lisa</p>
                        </div>
                        <div className="Lisa-div Li-div">
                            <p id="Li">Li.</p>
                            <p id="Li1">Li.</p>
                        </div>
                    </div>
                    <img className="portrait" src="/Assets/Images/Portrait.png" />
                </div>
            </div>

            <div className="rtl-div" id="about">
                <div>
                    <h2 className="landing-h2 sans-serif-font" data-reveal>
                        Who's this??
                    </h2>
                </div>

                <div
                    className="intro-text"
                    style={{ paddingTop: "0px", paddingBottom: "60px" }}
                >
                    <p data-reveal>
                        I'm Lisa (she/her), a software engineer at Stripe. I studied
                        Engineering Science at the University of Toronto, graduating in
                        2022. My favourite work has always sat where software meets
                        design: frontend and UX engineering, prototyping, and product
                        design.
                    </p>
                    <br />
                    <p data-reveal>
                        At Stripe, I've built patent-pending foreign exchange
                        infrastructure, cut Global Payouts onboarding from 20 business
                        days to minutes, and led stablecoin projects on Treasury.
                    </p>
                    <br />
                    <p data-reveal>
                        Before Stripe, I led MakeUofT 2020, a 300-person hardware
                        hackathon. You'll find that and more below, and I'd love to hear
                        from you.
                    </p>
                </div>
            </div>

            <ProjectList
                id="projects"
                groups={[
                    {
                        heading: "Highlighted Projects",
                        intro: "These projects come from school and internships. For a sense of what I do at Stripe, get in touch.",
                        projects: featuredProjects,
                    },
                    { id: "more-projects", heading: "More Projects", projects: otherProjects },
                ]}
                initialImage="/Assets/Images/Projects/HoverImg/HWR.jpg"
                style={{ alignItems: "stretch" }}
                listStyle={{ paddingBottom: "80px" }}
            />
        </Layout>
    );
}
