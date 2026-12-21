// Image carousel for `:::carousel` blocks: one image at a time, previous/next
// buttons, dot indicators, arrow keys. No autoplay.
import { useId, useState } from "react";
import { useImageModal } from "./ImageModal";
// Imported here rather than from style.scss: that file now uses @use, which must
// come before all other rules, so an appended line is not possible there.
import "../styles/_carousel.scss";

export interface Slide {
    src: string;
    alt: string;
}

export default function Carousel({ slides }: { slides: Slide[] }) {
    const [index, setIndex] = useState(0);
    const openImage = useImageModal();
    const id = useId();
    const count = slides.length;
    const go = (i: number) => setIndex(((i % count) + count) % count);

    return (
        <div
            className="carousel"
            role="region"
            aria-roledescription="carousel"
            aria-label="Image carousel"
            tabIndex={0}
            onKeyDown={(e) => {
                if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    go(index - 1);
                } else if (e.key === "ArrowRight") {
                    e.preventDefault();
                    go(index + 1);
                }
            }}
        >
            <div className="carousel-stage" id={id}>
                <div aria-live="polite">
                    {slides.map((slide, i) => (
                        <figure
                            key={`${i}-${slide.src}`}
                            className="carousel-slide"
                            role="group"
                            aria-roledescription="slide"
                            aria-label={`${i + 1} of ${count}`}
                            hidden={i !== index}
                        >
                            <img
                                className="carousel-img"
                                src={slide.src}
                                alt={slide.alt}
                                onClick={() => openImage(slide)}
                            />
                            {slide.alt && (
                                <figcaption className="carousel-caption">
                                    {slide.alt}
                                </figcaption>
                            )}
                        </figure>
                    ))}
                </div>
                {count > 1 && (
                    <>
                        <button
                            type="button"
                            className="carousel-control carousel-prev"
                            aria-controls={id}
                            aria-label="Previous image"
                            onClick={() => go(index - 1)}
                        >
                            <span aria-hidden="true">‹</span>
                        </button>
                        <button
                            type="button"
                            className="carousel-control carousel-next"
                            aria-controls={id}
                            aria-label="Next image"
                            onClick={() => go(index + 1)}
                        >
                            <span aria-hidden="true">›</span>
                        </button>
                    </>
                )}
            </div>
            {count > 1 && (
                <div className="carousel-dots">
                    {slides.map((slide, i) => (
                        <button
                            key={`${i}-${slide.src}`}
                            type="button"
                            className="carousel-dot"
                            aria-controls={id}
                            aria-label={`Show image ${i + 1}${slide.alt ? `: ${slide.alt}` : ""}`}
                            aria-current={i === index ? "true" : undefined}
                            onClick={() => go(i)}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
