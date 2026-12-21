import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { CATEGORY_LABELS, type Project, type HoverPosition } from "../content/projects";

interface HoverImage {
    src: string;
    alt: string;
    /** Unset until the first hover, so the CSS default (top right) applies. */
    position?: HoverPosition;
}

export interface ProjectGroup {
    /** id of the group's heading, e.g. to link to it with "#projects". */
    id?: string;
    heading: string;
    /** A short note shown under the heading. */
    intro?: ReactNode;
    projects: Project[];
}

export interface ProjectListProps {
    /** Lists shown one after another, all beside one shared hover image. */
    groups: ProjectGroup[];
    /** id of the whole section, e.g. to link to it with "#projects". */
    id?: string;
    /** Image shown before anything is hovered. Defaults to the first project's. */
    initialImage?: string;
    /** Inline style of the outer div.project-div. */
    style?: CSSProperties;
    /** Inline style of div.project-list. */
    listStyle?: CSSProperties;
}

export default function ProjectList({
    groups,
    id,
    initialImage,
    style,
    listStyle,
}: ProjectListProps) {
    const allProjects = groups.flatMap((g) => g.projects);
    const [image, setImage] = useState<HoverImage>({
        src: initialImage ?? allProjects[0]?.hoverImage ?? "",
        alt: "",
    });

    // Preload every hover image so swapping on hover is instant.
    useEffect(() => {
        const sources = new Set(groups.flatMap((g) => g.projects.map((p) => p.hoverImage)));
        for (const src of sources) {
            const img = new Image();
            img.src = src;
        }
    }, [groups]);

    const show = (p: Project) =>
        setImage({ src: p.hoverImage, alt: p.title, position: p.hoverPosition });

    return (
        <div className="project-div" style={style} id={id}>
            <div className="p-hover-img project-hover-img" data-reveal>
                <img
                    className="project-img"
                    alt={image.alt}
                    src={image.src}
                    style={image.position ? { objectPosition: image.position } : undefined}
                />
            </div>

            <div className="project-list" style={listStyle}>
                {groups.map((group) => (
                    <section key={group.heading}>
                        <h2
                            id={group.id}
                            className="landing-h2 serif-font project-h2"
                            data-reveal
                        >
                            {group.heading}
                        </h2>
                        {group.intro && (
                            <p className="project-intro" data-reveal>
                                {group.intro}
                            </p>
                        )}
                        <ul>
                            {group.projects.map((p) => {
                                const category = CATEGORY_LABELS[p.category];
                                return (
                                    <li
                                        key={p.slug}
                                        onMouseEnter={() => show(p)}
                                        data-reveal
                                    >
                                        <a
                                            className="project-link"
                                            href={`/projects/${p.slug}`}
                                            onFocus={() => show(p)}
                                        >
                                            <p
                                                className={
                                                    category.className
                                                        ? `project-group ${category.className}`
                                                        : "project-group"
                                                }
                                            >
                                                {category.label}
                                            </p>
                                            <p className="project-title">
                                                {p.listTitle} <sup>{p.year}</sup>
                                            </p>
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                    </section>
                ))}
            </div>
        </div>
    );
}
