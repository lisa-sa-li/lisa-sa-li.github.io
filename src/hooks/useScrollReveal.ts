import { useEffect } from "react";

/** Gap between elements that scroll into view together, e.g. a list's items. */
const STAGGER_MS = 70;
/** Longest delay any one element waits, so a big batch never feels slow. */
const MAX_DELAY_MS = 350;

/**
 * Fades and lifts every `[data-reveal]` element in as it scrolls into view.
 *
 * Progressive enhancement: the prerendered HTML is fully visible, and elements are only
 * hidden here, after hydration. Elements already on screen are left alone (no flash),
 * and nothing animates for people who ask their system to reduce motion.
 */
export default function useScrollReveal() {
    useEffect(() => {
        if (
            typeof IntersectionObserver === "undefined" ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
            return;
        }

        const below = [...document.querySelectorAll<HTMLElement>("[data-reveal]")].filter(
            (el) => el.getBoundingClientRect().top > window.innerHeight,
        );
        for (const el of below) el.classList.add("reveal");

        const observer = new IntersectionObserver(
            (entries) => {
                const entering = entries.filter((e) => e.isIntersecting);
                entering.forEach((entry, i) => {
                    const el = entry.target as HTMLElement;
                    el.style.transitionDelay = `${Math.min(i * STAGGER_MS, MAX_DELAY_MS)}ms`;
                    el.classList.add("revealed");
                    observer.unobserve(el);
                });
            },
            // Start a little before the element's top edge reaches the screen bottom.
            { rootMargin: "0px 0px -8% 0px" },
        );
        for (const el of below) observer.observe(el);

        return () => {
            observer.disconnect();
            // Leave everything visible if the page is torn down mid-animation.
            for (const el of below) {
                el.classList.remove("reveal", "revealed");
                el.style.transitionDelay = "";
            }
        };
    }, []);
}
