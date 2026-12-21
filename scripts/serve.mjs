// Serves dist/ on http://127.0.0.1:4173 the way GitHub Pages does (`npm run preview`):
// "/x" -> "/x.html", "/dir/" -> "/dir/index.html", anything else -> 404.html with 404.
// No dependencies. Supports Range requests so videos can be seeked.
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { dirname, extname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..", "dist");
const HOST = "127.0.0.1";
const PORT = Number(process.env.PORT) || 4173;

const TYPES = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".mjs": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".gif": "image/gif",
    ".webp": "image/webp",
    ".ico": "image/x-icon",
    ".pdf": "application/pdf",
    ".mp4": "video/mp4",
    ".mov": "video/quicktime",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
    ".ttf": "font/ttf",
    ".otf": "font/otf",
    ".json": "application/json; charset=utf-8",
    ".webmanifest": "application/manifest+json; charset=utf-8",
    ".txt": "text/plain; charset=utf-8",
    ".xml": "application/xml; charset=utf-8",
};

const contentType = (file) => TYPES[extname(file).toLowerCase()] ?? "application/octet-stream";

async function isFile(path) {
    try {
        return (await stat(path)).isFile();
    } catch {
        return false;
    }
}

/** Maps a URL path to a file in dist/, or null. */
async function resolveFile(urlPath) {
    let decoded;
    try {
        decoded = decodeURIComponent(urlPath);
    } catch {
        return null;
    }
    if (decoded.includes("\0")) return null;
    const target = resolve(root, "." + decoded.replace(/\\/g, "/"));
    if (target !== root && !target.startsWith(root + sep)) return null; // path traversal

    const candidates = decoded.endsWith("/")
        ? [join(target, "index.html")]
        : [target, target + ".html"];
    for (const candidate of candidates) {
        if (await isFile(candidate)) return candidate;
    }
    // "/dir" with dir/index.html: GitHub Pages redirects to "/dir/".
    if (await isFile(join(target, "index.html"))) return { redirect: urlPath + "/" };
    return null;
}

function parseRange(header, size) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
    if (!match || (match[1] === "" && match[2] === "")) return null;
    let start;
    let end;
    if (match[1] === "") {
        // Suffix range: the last N bytes.
        start = Math.max(0, size - Number(match[2]));
        end = size - 1;
    } else {
        start = Number(match[1]);
        end = match[2] === "" ? size - 1 : Math.min(Number(match[2]), size - 1);
    }
    if (start > end || start >= size) return "unsatisfiable";
    return { start, end };
}

async function send(req, res, file, status = 200) {
    const { size } = await stat(file);
    const headers = {
        "Content-Type": contentType(file),
        "Accept-Ranges": "bytes",
        "Cache-Control": "no-cache",
    };
    let range = null;
    if (status === 200 && req.headers.range) {
        range = parseRange(req.headers.range, size);
        if (range === "unsatisfiable") {
            res.writeHead(416, { ...headers, "Content-Range": `bytes */${size}` });
            res.end();
            return 416;
        }
    }
    if (range) {
        status = 206;
        headers["Content-Range"] = `bytes ${range.start}-${range.end}/${size}`;
        headers["Content-Length"] = range.end - range.start + 1;
    } else {
        headers["Content-Length"] = size;
    }
    res.writeHead(status, headers);
    if (req.method === "HEAD") {
        res.end();
        return status;
    }
    const stream = createReadStream(file, range ?? undefined);
    stream.on("error", () => res.destroy());
    stream.pipe(res);
    return status;
}

const server = createServer(async (req, res) => {
    let status = 500;
    try {
        if (req.method !== "GET" && req.method !== "HEAD") {
            status = 405;
            res.writeHead(405, { Allow: "GET, HEAD" });
            res.end();
            return;
        }
        const urlPath = new URL(req.url ?? "/", "http://localhost").pathname;
        const found = await resolveFile(urlPath);
        if (found && typeof found === "object") {
            status = 301;
            res.writeHead(301, { Location: found.redirect });
            res.end();
        } else if (found) {
            status = await send(req, res, found);
        } else {
            const notFound = join(root, "404.html");
            if (await isFile(notFound)) {
                status = await send(req, res, notFound, 404);
            } else {
                status = 404;
                res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
                res.end("404 Not Found");
            }
        }
    } catch (error) {
        console.error(error);
        if (!res.headersSent) res.writeHead(500);
        res.end();
    } finally {
        console.log(`${status} ${req.method} ${req.url}`);
    }
});

server.listen(PORT, HOST, () => {
    console.log(`Serving ${root} at http://${HOST}:${PORT}/`);
});
