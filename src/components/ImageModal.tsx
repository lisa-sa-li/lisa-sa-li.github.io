// The enlarged-image overlay of the project pages (legacy: modalImage() in
// Assets/script/script.js). One per page; any article image opens it.
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useRef,
    useState,
    type ReactNode,
} from "react";

interface ModalImage {
    src: string;
    alt: string;
}

const OpenImageContext = createContext<(image: ModalImage) => void>(() => {});

/** Returns a function that opens the page's image modal. */
export function useImageModal() {
    return useContext(OpenImageContext);
}

export default function ImageModalProvider({ children }: { children: ReactNode }) {
    const [image, setImage] = useState<ModalImage | null>(null);
    const closeRef = useRef<HTMLSpanElement>(null);
    const returnFocus = useRef<Element | null>(null);

    const open = useCallback((next: ModalImage) => {
        returnFocus.current = document.activeElement;
        setImage(next);
    }, []);
    const close = useCallback(() => setImage(null), []);

    useEffect(() => {
        if (!image) return;
        closeRef.current?.focus();
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") close();
        };
        document.addEventListener("keydown", onKey);
        return () => {
            document.removeEventListener("keydown", onKey);
            if (returnFocus.current instanceof HTMLElement) returnFocus.current.focus();
        };
    }, [image, close]);

    return (
        <OpenImageContext.Provider value={open}>
            <div
                id="myModal"
                className="modal"
                style={image ? { display: "block" } : undefined}
                role="dialog"
                aria-modal="true"
                aria-label={image?.alt || "Enlarged image"}
                aria-hidden={image ? undefined : true}
                onClick={(e) => {
                    if (e.target === e.currentTarget) close();
                }}
            >
                <span
                    ref={closeRef}
                    className="close"
                    role="button"
                    tabIndex={0}
                    aria-label="Close"
                    onClick={close}
                    onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            close();
                        }
                    }}
                >
                    &times;
                </span>
                {/* Re-keyed per image so the zoom animation replays like the legacy page. */}
                <img
                    key={image?.src}
                    className="modal-content"
                    id="img01"
                    src={image?.src}
                    alt={image?.alt ?? ""}
                />
                <div id="caption" key={`caption-${image?.src}`}>
                    {image?.alt}
                </div>
            </div>
            {children}
        </OpenImageContext.Provider>
    );
}
