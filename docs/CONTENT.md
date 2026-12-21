# Writing project pages

Every project is one plain-text Markdown file in `content/projects/`. The file
name is the URL: `content/projects/coda.md` is published at `/projects/coda.html`
(and `/projects/coda`). Add a file, run `npm run build`, and the page plus its
entries in the project lists appear automatically. No React code needs to change.

## The header (frontmatter)

The file starts with a header between two `---` lines:

```yaml
---
title: Coda                       # heading on the project page
listTitle: Coda                   # optional: title in project lists (defaults to title)
date: November 2019               # shown under the heading
year: 2019                        # small superscript in project lists
category: engineering             # ui-ux | engineering | art
image: /Assets/Images/Projects/Coda/Coda-main.jpg       # side image of the page
hoverImage: /Assets/Images/Projects/HoverImg/Coda.jpg   # image shown when hovering it in lists
hoverPosition: top right          # top right | center | top center (default top right)
order: 2                          # position in the home page's More Projects list (1 = first)
featured: 2                       # optional: show it in Highlighted Projects instead, at this position
hidden: false                     # optional: true = page is built but not listed anywhere
---
```

Categories show as: `ui-ux` = "UI/UX Design" (blue), `engineering` =
"Engineering Experience" (purple), `art` = "Miscellaneous Art".

## The body

Ordinary Markdown:

- Paragraphs are separated by a blank line.
- `## Heading` is a section heading (serif font).
- `### Heading` is a section heading in the sans-serif font (same size).
- `**bold**`, `*italic*`, `[link text](https://example.com)`, and bullet (`-`) or
  numbered (`1.`) lists, which can be nested by indenting.
- `:u[text]` underlines text; `:sup[text]` is superscript.
- `<!-- note -->` is a note to yourself: it can span lines and is not shown on the
  page (HTML is never rendered). It is still in the page's source code, so keep it
  free of anything private.
- `![caption](/Assets/Images/Projects/Coda/Coda-1.jpg)` is a full-width image.
  Clicking it opens it enlarged with the caption. Wrap paths containing spaces in
  angle brackets: `![](</Assets/Images/Projects/frosh/Cup Logo.jpg>)`.

A few extras, written as directives (a line starting with `:`):

### Narrower image

```markdown
::image[Caption text]{src="/Assets/Images/Projects/HOIR/HOIR-og.jpg" size="wide"}
```

`size="wide"` is 80% of the column, `size="half"` is 50%.

### Starting a new section with a different side image

Long pages change the sticky side image as you scroll. Put this on its own line
where the new section starts; everything after it, up to the next `::section`,
goes in that section:

```markdown
::section{image="/Assets/Images/Projects/Hardware/hardware-main2.jpg"}
```

The first section always uses `image` from the header.

### Link buttons

```markdown
:::links
- [Desktop prototype](https://www.figma.com/proto/...)
- [Read My Report](</Assets/Images/Projects/Coda/Coda Report.pdf> "Lisa Li - Coda Report")
:::
```

Links to other websites open in a new tab. Links to files on this site download
the file; the text in quotes, if given, is the downloaded file's name.

### Videos

```markdown
::video{src="/Assets/Video/quicKnife/showcase.mp4" label="Final product demo"}
```

`label` is optional. Add `labelSize="small"` for the smaller label style. To
stack several videos as one group with extra spacing around it, wrap them:

```markdown
:::videos
::video{src="/Assets/Video/quicKnife/early-prototype.mp4" label="Early prototype"}
::video{src="/Assets/Video/quicKnife/piezo.mp4" label="Piezo sensor test"}
:::
```

### Image carousel

```markdown
:::carousel
![Logo](</Assets/Images/Projects/frosh/1T8 Logo.jpg>)
![Chaining](/Assets/Images/Projects/frosh/Chaining.jpg)
:::
```

Every page automatically ends with a "Back to Projects" button.
