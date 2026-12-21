// Renders one section of a project page's Markdown with the legacy page markup.
// Format: docs/CONTENT.md. Directives are turned into elements by remarkProjectDirectives.
import { useId, type ComponentProps, type ReactNode } from "react";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkDirective from "remark-directive";
import remarkProjectDirectives, { CAROUSEL_TAG, VIDEO_TAG } from "./remarkProjectDirectives";
import Carousel, { type Slide } from "../components/Carousel";
import { useImageModal } from "../components/ImageModal";

const EXTERNAL = /^([a-z][a-z\d+.-]*:)?\/\//i;

/** A link to a file on this site (e.g. a PDF), not to a page. */
function isLocalFile(href: string): boolean {
    if (!href.startsWith("/") || href.startsWith("//")) return false;
    const last = href.split(/[?#]/)[0].split("/").pop() ?? "";
    return /\.[a-z\d]+$/i.test(last) && !/\.html?$/i.test(last);
}

function Link({ href = "", title, children }: ComponentProps<"a">) {
    if (EXTERNAL.test(href)) {
        return (
            <a href={href} title={title} target="_blank" rel="noopener noreferrer">
                {children}
            </a>
        );
    }
    if (isLocalFile(href)) {
        // The Markdown link title is the downloaded file's name.
        return (
            <a href={href} download={title || true}>
                {children}
            </a>
        );
    }
    return (
        <a href={href} title={title}>
            {children}
        </a>
    );
}

function ArticleImage({ src, alt = "", className }: ComponentProps<"img">) {
    const openImage = useImageModal();
    const source = typeof src === "string" ? src : "";
    return (
        <img
            className={className || "article-img"}
            alt={alt}
            src={source}
            onClick={() => openImage({ src: source, alt })}
        />
    );
}

interface VideoProps {
    src?: string;
    label?: string;
    labelSize?: string;
    labelsize?: string;
}

function Video(props: VideoProps) {
    const id = useId();
    const { src, label } = props;
    const small = (props.labelSize ?? props.labelsize) === "small";
    return (
        <div className="video-div">
            {label && (
                <label htmlFor={id} className={small ? "video-label" : undefined}>
                    {label}
                </label>
            )}
            <video className="article-video sans-serif-font" id={id} controls>
                <source src={src} type="video/mp4" />
            </video>
        </div>
    );
}

function CarouselBlock({ slides }: { slides?: string }) {
    return <Carousel slides={JSON.parse(slides ?? "[]") as Slide[]} />;
}

const components = {
    h2: ({ children }: { children?: ReactNode }) => (
        <h2 className="serif-font article-h2">{children}</h2>
    ),
    h3: ({ children }: { children?: ReactNode }) => (
        <h2 className="sans-serif-font article-h2">{children}</h2>
    ),
    a: Link,
    img: ArticleImage,
    [VIDEO_TAG]: Video,
    [CAROUSEL_TAG]: CarouselBlock,
} as Components;

export default function ProjectMarkdown({
    markdown,
    where,
    startLine,
}: {
    markdown: string;
    /** e.g. "content/projects/coda.md", for error messages. */
    where: string;
    /** Body line where `markdown` starts, for error messages. */
    startLine: number;
}) {
    return (
        <Markdown
            remarkPlugins={[
                remarkGfm,
                remarkDirective,
                [remarkProjectDirectives, { where, startLine }],
            ]}
            components={components}
            // Raw HTML isn't part of the format, so `<!-- notes -->` stay hidden.
            skipHtml
        >
            {markdown}
        </Markdown>
    );
}
