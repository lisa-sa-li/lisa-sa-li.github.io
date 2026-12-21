// A project page, rendered from content/projects/<slug>.md (format: docs/CONTENT.md).
// Markup follows the legacy projects/*.html pages so src/styles/style.scss applies.
import { useMemo } from "react";
import type { Project } from "../content/projects";
import Layout from "../components/Layout";
import ImageModalProvider from "../components/ImageModal";
import ProjectMarkdown from "../markdown/ProjectMarkdown";
import { splitSections } from "../markdown/sections";

export default function ProjectPage({ project, body }: { project: Project; body: string }) {
    const where = `content/projects/${project.slug}.md`;
    const sections = useMemo(
        () => splitSections(body, project.image, where),
        [body, project.image, where],
    );

    return (
        <Layout>
            <ImageModalProvider>
                {sections.map((section, i) => (
                    <div className="article" key={i}>
                        <div className="p-hover-img img-div">
                            <img className="project-img img-div" alt="" src={section.image} />
                        </div>
                        <div className="article-div">
                            {i === 0 && (
                                <div className="article-header">
                                    <h1 className="sans-serif-font article-title">
                                        {project.title}
                                    </h1>
                                    <div>
                                        <p className="article-date">{project.date}</p>
                                    </div>
                                </div>
                            )}
                            <div className="article-content">
                                <ProjectMarkdown
                                    markdown={section.markdown}
                                    where={where}
                                    startLine={section.startLine}
                                />
                                {i === sections.length - 1 && (
                                    <a href="/#projects" style={{ margin: "auto" }}>
                                        <button className="yellow-button">
                                            Back to Projects
                                        </button>
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </ImageModalProvider>
        </Layout>
    );
}
