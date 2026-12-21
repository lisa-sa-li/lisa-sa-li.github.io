# personal-site

Source of [www.lisali.me](https://www.lisali.me): a React site (Vite + TypeScript) that
is prerendered to static HTML and published with GitHub Pages.

## Running it

Requires Node 22 or newer.

```sh
npm install        # once
npm run dev        # live-reloading dev server at http://localhost:5173
npm run build      # builds the static site into dist/
npm run preview    # serves dist/ at http://127.0.0.1:4173, like GitHub Pages does
```

## Where things are

| What | Where |
|---|---|
| Project pages (plain text) | `content/projects/*.md`, format in [docs/CONTENT.md](docs/CONTENT.md) |
| Other pages (home with the project list, 404) | `src/pages/` |
| Header, footer, project list, image modal, carousel | `src/components/` |
| Markdown → page renderer | `src/markdown/` |
| Styles (Sass) | `src/styles/` |
| Images, videos, fonts, PDFs, `seatchecker/`, `CNAME` | `public/`, served as-is at the same paths (`public/Assets/x.png` is `/Assets/x.png`) |

To add a project, add a Markdown file to `content/projects/`. It appears in the
home page automatically: in Highlighted Projects if its header has `featured:`,
otherwise in More Projects.

## Deploying

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and
publishes `dist/` to GitHub Pages. This needs the repository's
**Settings → Pages → Build and deployment → Source** set to **GitHub Actions**.

Every page is written as its own HTML file, so old links such as
`/projects/coda.html` keep working, as do clean ones such as `/projects/coda`.
