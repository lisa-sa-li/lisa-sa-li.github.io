// Project headers are parsed and checked at build time by content-plugin.ts.
// Format of the files: docs/CONTENT.md
const metas = import.meta.glob("/content/projects/*.md", {
    query: "?meta",
    import: "default",
    eager: true,
}) as Record<string, Project>;

// Bodies are separate chunks, downloaded only by their own project page.
const bodies = import.meta.glob("/content/projects/*.md", {
    query: "?body",
    import: "default",
}) as Record<string, () => Promise<string>>;

export type Category = "ui-ux" | "engineering" | "art";
export type HoverPosition = "top right" | "center" | "top center";

export interface Project {
    slug: string;
    title: string;
    listTitle: string;
    date: string;
    year: number;
    category: Category;
    image: string;
    hoverImage: string;
    hoverPosition: HoverPosition;
    order: number;
    /** Position in the home page's Highlighted Projects section, if highlighted. */
    featured?: number;
    hidden: boolean;
}

export const CATEGORY_LABELS: Record<Category, { label: string; className: string }> = {
    "ui-ux": { label: "UI/UX Design", className: "blue-title" },
    engineering: { label: "Engineering Experience", className: "purple-title" },
    art: { label: "Miscellaneous Art", className: "" },
};

export const projects: Project[] = Object.values(metas).sort((a, b) => a.order - b.order);

/** Every project that appears on the home page (not hidden), in order. */
export const listedProjects = projects.filter((p) => !p.hidden);

/** Projects in the home page's "Highlighted Projects" section, in order. */
export const featuredProjects = listedProjects
    .filter((p) => p.featured !== undefined)
    .sort((a, b) => a.featured! - b.featured!);

/** The rest, in the home page's "More Projects" list, so none appears twice. */
export const otherProjects = listedProjects.filter((p) => p.featured === undefined);

export function getProject(slug: string): Project | undefined {
    return projects.find((p) => p.slug === slug);
}

/** The Markdown body of a project (without its header). */
export function loadProjectBody(slug: string): Promise<string> {
    const load = bodies[`/content/projects/${slug}.md`];
    if (!load) throw new Error(`No content/projects/${slug}.md`);
    return load();
}
