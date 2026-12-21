// Turns the directives of docs/CONTENT.md into elements, and shapes the tree like
// the legacy project pages (images unwrapped from paragraphs, <br /> after blocks).
import type { Image, Link, Nodes, Paragraph, Parent, Root, RootContent, Text } from "mdast";
import type { ContainerDirective, LeafDirective, TextDirective } from "mdast-util-directive";
import type { VFile } from "vfile";
import { visit, SKIP } from "unist-util-visit";

export interface DirectiveOptions {
    /** e.g. "content/projects/coda.md", used in error messages. */
    where: string;
    /** Body line where this Markdown starts, so errors point at the right line. */
    startLine: number;
}

type Directive = ContainerDirective | LeafDirective | TextDirective;

/** Custom element names rendered by the components in ProjectMarkdown. */
export const VIDEO_TAG = "project-video";
export const CAROUSEL_TAG = "project-carousel";

const PREFIX = { containerDirective: ":::", leafDirective: "::", textDirective: ":" } as const;

function plainText(node: Nodes): string {
    if ("value" in node && typeof node.value === "string") return node.value;
    if (node.type === "image") return node.alt ?? "";
    if ("children" in node) return (node.children as Nodes[]).map(plainText).join("");
    return "";
}

function isBlank(node: Nodes): boolean {
    return node.type === "text" && node.value.trim() === "";
}

/** All nodes of `type` inside `parent`; throws if anything else with content is there. */
function collect<T extends Image | Link>(
    parent: Parent,
    type: T["type"],
    fail: (what: string) => never,
): T[] {
    const found: T[] = [];
    const walk = (node: Nodes) => {
        if (node.type === type) {
            found.push(node as T);
        } else if (node.type === "list" || node.type === "listItem" || node.type === "paragraph") {
            node.children.forEach((child) => walk(child as Nodes));
        } else if (!isBlank(node) && node.type !== "break") {
            fail(`unexpected ${node.type === "text" ? `text "${node.value.trim()}"` : node.type}`);
        }
    };
    parent.children.forEach((child) => walk(child as Nodes));
    return found;
}

export default function remarkProjectDirectives(options: DirectiveOptions) {
    const { where, startLine } = options;

    return (tree: Root, file: VFile) => {
        const source = String(file);
        const sourceOf = (node: Nodes) => {
            const start = node.position?.start.offset;
            const end = node.position?.end.offset;
            return start === undefined || end === undefined ? "" : source.slice(start, end);
        };
        const error = (node: Nodes, message: string): never => {
            const line = node.position ? startLine + node.position.start.line - 1 : "?";
            const snippet = sourceOf(node).split("\n")[0];
            throw new Error(
                `${where}, body line ${line}: ${message}${snippet ? ` (in: ${snippet})` : ""}`,
            );
        };

        visit(tree, (node, index, parent) => {
            if (node.type === "heading") {
                if (node.depth !== 2 && node.depth !== 3) {
                    error(node, `only ## and ### headings are supported, not ${"#".repeat(node.depth)}`);
                }
                return;
            }
            if (
                node.type !== "containerDirective" &&
                node.type !== "leafDirective" &&
                node.type !== "textDirective"
            ) {
                return;
            }
            const d = node as Directive;
            const label = `${PREFIX[d.type]}${d.name}`;
            const attrs = d.attributes ?? {};
            const fail = (message: string): never => error(d, `${label}: ${message}`);
            const data = (d.data ??= {});

            switch (`${d.type}:${d.name}`) {
                case "textDirective:u":
                case "textDirective:sup":
                    data.hName = d.name;
                    data.hProperties = {};
                    return;

                case "leafDirective:image": {
                    if (!attrs.src) fail('missing src="…"');
                    const size = attrs.size;
                    if (size !== undefined && size !== null && size !== "wide" && size !== "half") {
                        fail(`size must be "wide" or "half", not "${size}"`);
                    }
                    data.hName = "img";
                    data.hProperties = {
                        src: attrs.src!,
                        alt: plainText(d),
                        className: [
                            "article-img",
                            ...(size === "wide" ? ["md-img"] : size === "half" ? ["lg-img"] : []),
                        ],
                    };
                    d.children = [];
                    return SKIP;
                }

                case "leafDirective:video": {
                    if (!attrs.src) fail('missing src="…"');
                    const labelSize = attrs.labelSize;
                    if (labelSize !== undefined && labelSize !== null && labelSize !== "small") {
                        fail(`labelSize can only be "small", not "${labelSize}"`);
                    }
                    if (d.children.length > 0) {
                        fail('put the label in the braces: ::video{src="…" label="…"}');
                    }
                    data.hName = VIDEO_TAG;
                    data.hProperties = {
                        src: attrs.src!,
                        label: attrs.label ?? "",
                        labelSize: labelSize ?? "",
                    };
                    return SKIP;
                }

                case "containerDirective:videos": {
                    for (const child of d.children) {
                        const ok =
                            child.type === "leafDirective" && (child as LeafDirective).name === "video";
                        if (!ok) fail("may only contain ::video lines");
                    }
                    data.hName = "div";
                    data.hProperties = { className: ["video-container"] };
                    return;
                }

                case "containerDirective:links": {
                    const links = collect<Link>(d, "link", (what) =>
                        fail(`may only contain a list of [links](…) (${what})`),
                    );
                    if (links.length === 0) fail("contains no links");
                    data.hName = "nav";
                    data.hProperties = { className: ["article-files", "sans-serif-font"] };
                    d.children = links as unknown as ContainerDirective["children"];
                    // Visit the links' own content (e.g. :u[] in a link text).
                    return;
                }

                case "containerDirective:carousel": {
                    const images = collect<Image>(d, "image", (what) =>
                        fail(`may only contain images, one per line (${what})`),
                    );
                    if (images.length === 0) fail("contains no images");
                    data.hName = CAROUSEL_TAG;
                    data.hProperties = {
                        slides: JSON.stringify(images.map((img) => ({ src: img.url, alt: img.alt ?? "" }))),
                    };
                    d.children = [];
                    return SKIP;
                }

                case "leafDirective:section":
                    fail('must be on its own line, not indented or inside another block, as ::section{image="…"}');
            }

            if (d.type === "textDirective" && parent && index !== undefined) {
                // Not one of ours, so almost certainly ordinary text such as "10:30" or
                // "Note:this": put the original characters back.
                const text: Text = { type: "text", value: sourceOf(d) || `:${d.name}` };
                parent.children.splice(index, 1, text as never);
                return [SKIP, index + 1];
            }

            fail(
                `unknown directive. Known ones: ::image, ::section, ::video, :::videos, :::links, :::carousel, :u[], :sup[] (see docs/CONTENT.md)`,
            );
        });

        mergeAdjacentText(tree);
        shapeRoot(tree);
    };
}

function mergeAdjacentText(tree: Root) {
    visit(tree, (node) => {
        if (!("children" in node)) return;
        const children = node.children as Nodes[];
        for (let i = children.length - 1; i > 0; i--) {
            const a = children[i - 1];
            const b = children[i];
            if (a.type === "text" && b.type === "text") {
                a.value += b.value;
                if (a.position && b.position) a.position.end = b.position.end;
                children.splice(i, 1);
            }
        }
    });
}

/**
 * Legacy pages put images directly in the content column (not in a <p>) and a
 * <br /> after every paragraph and list except the last element of a section.
 */
function shapeRoot(tree: Root) {
    const out: RootContent[] = [];
    for (const node of tree.children) {
        if (node.type === "paragraph" && isImageOnly(node)) {
            out.push(...(node.children.filter((c) => c.type === "image") as RootContent[]));
        } else {
            out.push(node);
        }
    }
    const shaped: RootContent[] = [];
    out.forEach((node, i) => {
        shaped.push(node);
        if ((node.type === "paragraph" || node.type === "list") && i < out.length - 1) {
            shaped.push({ type: "spacer", children: [], data: { hName: "br" } } as unknown as RootContent);
        }
    });
    tree.children = shaped;
}

function isImageOnly(p: Paragraph): boolean {
    return (
        p.children.some((c) => c.type === "image") &&
        p.children.every((c) => c.type === "image" || c.type === "break" || isBlank(c))
    );
}
