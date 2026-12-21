import type { ReactElement } from "react";
import { projects, loadProjectBody } from "./content/projects";

export interface Route {
    /** Clean path, e.g. "/", "/projects/coda". */
    path: string;
    /** File the prerender step writes, relative to dist/. */
    file: string;
    /** <title> text. */
    title: string;
    /**
     * Downloads the page's code (and content) and returns a function that renders
     * it. Each page is its own chunk, so a page only downloads what it uses.
     */
    load: () => Promise<() => ReactElement>;
}

const SITE = "Lisa Li";

export const routes: Route[] = [
    {
        path: "/",
        file: "index.html",
        title: SITE,
        load: async () => {
            const { default: Home } = await import("./pages/Home");
            return () => <Home />;
        },
    },
    ...projects.map(
        (project): Route => ({
            path: `/projects/${project.slug}`,
            file: `projects/${project.slug}.html`,
            title: `${project.title.replace(/\u200b/g, "")} — ${SITE}`,
            load: async () => {
                const [{ default: ProjectPage }, body] = await Promise.all([
                    import("./pages/ProjectPage"),
                    loadProjectBody(project.slug),
                ]);
                return () => <ProjectPage project={project} body={body} />;
            },
        }),
    ),
];

export const notFoundRoute: Route = {
    path: "/404",
    file: "404.html",
    title: `Page not found — ${SITE}`,
    load: async () => {
        const { default: NotFound } = await import("./pages/NotFound");
        return () => <NotFound />;
    },
};

/**
 * Old and new URLs both work: "/index.html" and "/projects/coda.html" map to
 * "/" and "/projects/coda".
 */
export function normalizePath(pathname: string): string {
    let path = pathname.replace(/\/index\.html$/, "/").replace(/\.html$/, "");
    if (path.length > 1) path = path.replace(/\/+$/, "");
    return path || "/";
}

export function matchRoute(pathname: string): Route {
    const path = normalizePath(pathname);
    return routes.find((r) => r.path === path) ?? notFoundRoute;
}
