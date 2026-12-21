// Turns every route into a static HTML file in dist/ (run by `npm run build`, after
// the client build in dist/ and the server build in dist-ssr/).
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const distSsr = join(root, "dist-ssr");

// The description the site has always used, on every page.
const DESCRIPTION =
    "I'm a engineering student by day, and a slightly more stressed engineering student by night.";

const escapeHtml = (value) =>
    String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

function head(route) {
    const title = escapeHtml(route.title);
    const description = escapeHtml(route.description ?? DESCRIPTION);
    return [
        `<title>${title}</title>`,
        `<meta name="description" content="${description}" />`,
        `<meta property="og:title" content="${title}" />`,
        `<meta property="og:description" content="${description}" />`,
    ].join("\n        ");
}

const template = await readFile(join(dist, "index.html"), "utf8");
for (const marker of ["<!--app-head-->", "<!--app-html-->"]) {
    if (!template.includes(marker)) throw new Error(`dist/index.html is missing ${marker}`);
}

const serverEntry = join(distSsr, "entry-server.js");
const { render, routes, notFoundRoute } = await import(pathToFileURL(serverEntry).href);

const all = [...routes, notFoundRoute];
const files = new Set();
for (const route of all) {
    if (files.has(route.file)) throw new Error(`Two routes write ${route.file}`);
    files.add(route.file);

    let rendered;
    try {
        rendered = await render(route);
    } catch (error) {
        throw new Error(`Rendering ${route.path} failed: ${error.message}`, { cause: error });
    }
    // React 19 puts resource hints (<link rel="preload" as="image" …>) at the start of
    // its output. Inside #root they would break hydration, so move them to <head>.
    const leadingLinks = /^(?:\s*<link\b[^>]*>)+/.exec(rendered)?.[0] ?? "";
    const html = rendered.slice(leadingLinks.length);
    const links = leadingLinks.match(/<link\b[^>]*>/g) ?? [];
    const headHtml = [head(route), ...links].join("\n        ");
    // Function replacers, so "$&" etc. in the content are not treated as patterns.
    const page = template
        .replace("<!--app-head-->", () => headHtml)
        .replace("<!--app-html-->", () => html);

    const out = join(dist, route.file);
    await mkdir(dirname(out), { recursive: true });
    await writeFile(out, page, "utf8");
    console.log(
        `prerendered ${route.path.padEnd(32)} -> dist/${route.file} (${(Buffer.byteLength(page) / 1024).toFixed(1)} kB)`,
    );
}

await rm(distSsr, { recursive: true, force: true });
console.log(`prerendered ${all.length} pages; removed dist-ssr/`);
