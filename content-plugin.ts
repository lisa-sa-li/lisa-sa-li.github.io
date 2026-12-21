// Vite plugin: reads content/projects/*.md at build time.
//   "<file>.md?meta" -> the parsed, validated header (frontmatter) as a JS object
//   "<file>.md?body" -> the Markdown body as a string
// so the browser never downloads a YAML parser, and a project's text is only
// downloaded by that project's page. Format: docs/CONTENT.md
import { readFileSync } from "node:fs";
import { basename, relative } from "node:path";
import { parse as parseYaml } from "yaml";
import type { Plugin } from "vite";

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/;
const REQUIRED = ["title", "date", "year", "category", "image", "hoverImage", "order"];
const CATEGORIES = ["ui-ux", "engineering", "art"];
const POSITIONS = ["top right", "center", "top center"];

function parseFile(file: string) {
    const where = relative(process.cwd(), file).replace(/\\/g, "/");
    const match = FRONTMATTER.exec(readFileSync(file, "utf8"));
    if (!match) throw new Error(`${where}: missing the --- header --- at the top`);
    const meta = (parseYaml(match[1]) ?? {}) as Record<string, unknown>;

    for (const key of REQUIRED) {
        if (meta[key] === undefined || meta[key] === null || meta[key] === "") {
            throw new Error(`${where}: header is missing "${key}"`);
        }
    }
    if (!CATEGORIES.includes(String(meta.category))) {
        throw new Error(`${where}: category must be one of ${CATEGORIES.join(", ")}`);
    }
    const hoverPosition = String(meta.hoverPosition ?? "top right");
    if (!POSITIONS.includes(hoverPosition)) {
        throw new Error(`${where}: hoverPosition must be one of ${POSITIONS.join(", ")}`);
    }
    for (const key of ["year", "order", "featured"]) {
        if (meta[key] !== undefined && !Number.isFinite(Number(meta[key]))) {
            throw new Error(`${where}: "${key}" must be a number`);
        }
    }

    return {
        meta: {
            slug: basename(file, ".md"),
            title: String(meta.title),
            listTitle: String(meta.listTitle ?? meta.title),
            date: String(meta.date),
            year: Number(meta.year),
            category: String(meta.category),
            image: String(meta.image),
            hoverImage: String(meta.hoverImage),
            hoverPosition,
            order: Number(meta.order),
            ...(meta.featured === undefined ? {} : { featured: Number(meta.featured) }),
            hidden: meta.hidden === true,
        },
        body: match[2],
    };
}

export default function projectContent(): Plugin {
    return {
        name: "project-content",
        enforce: "pre",
        load(id) {
            const m = /^(.*[\\/]content[\\/]projects[\\/][^\\/]+\.md)\?(meta|body)$/.exec(id);
            if (!m) return null;
            const [, file, part] = m;
            this.addWatchFile(file);
            const parsed = parseFile(file);
            return `export default ${JSON.stringify(part === "meta" ? parsed.meta : parsed.body)};`;
        },
    };
}
