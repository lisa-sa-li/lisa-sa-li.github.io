// Splits a project body into sections at `::section{image="…"}` lines.
// Format: docs/CONTENT.md ("Starting a new section with a different side image").

export interface Section {
    /** Side image of the section. */
    image: string;
    /** Markdown of the section, without the `::section` line. */
    markdown: string;
    /** 1-based line in the body where the section's Markdown starts (for error messages). */
    startLine: number;
}

const SECTION_LINE = /^::section\b/;
const SECTION_DIRECTIVE = /^::section\{\s*image\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'}]+))\s*\}\s*$/;
const FENCE = /^ {0,3}(`{3,}|~{3,})/;

export function splitSections(body: string, firstImage: string, where: string): Section[] {
    const lines = body.split(/\r?\n/);
    const sections: Section[] = [];
    let current: Section & { lines: string[] } = {
        image: firstImage,
        markdown: "",
        startLine: 1,
        lines: [],
    };
    let fence: string | null = null;

    lines.forEach((line, i) => {
        const fenceMatch = FENCE.exec(line);
        if (fenceMatch) {
            const marker = fenceMatch[1];
            if (fence === null) fence = marker;
            else if (marker[0] === fence[0] && marker.length >= fence.length) fence = null;
        }
        if (fence === null && SECTION_LINE.test(line)) {
            const match = SECTION_DIRECTIVE.exec(line.trim());
            const image = match && (match[1] ?? match[2] ?? match[3]);
            if (!image) {
                throw new Error(
                    `${where}, body line ${i + 1}: malformed section line "${line.trim()}". ` +
                        `Write it as ::section{image="/Assets/Images/…"} on its own line.`,
                );
            }
            sections.push({ ...current, markdown: current.lines.join("\n") });
            current = { image, markdown: "", startLine: i + 2, lines: [] };
            return;
        }
        current.lines.push(line);
    });
    sections.push({ ...current, markdown: current.lines.join("\n") });

    return sections.map(({ image, markdown, startLine }) => ({ image, markdown, startLine }));
}
