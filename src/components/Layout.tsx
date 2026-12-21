import type { KeyboardEvent, ReactNode } from "react";

// Each link jumps to a section of the home page (from any page).
const NAV_LINKS = [
    { href: "/#about", label: "About" },
    { href: "/#projects", label: "Highlights" },
    { href: "/#more-projects", label: "More Projects" },
];

function NavLinks() {
    return (
        <>
            {NAV_LINKS.map((link) => (
                <a key={link.href} className="nav-a" href={link.href}>
                    {link.label}
                </a>
            ))}
        </>
    );
}

/** Space or Enter on the focused menu label toggles the mobile menu. */
function onMenuKeyDown(e: KeyboardEvent<HTMLLabelElement>) {
    if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        e.currentTarget.click();
    }
}

export default function Layout({
    children,
    footer = true,
}: {
    children: ReactNode;
    /** The 404 page has no footer. */
    footer?: boolean;
}) {
    return (
        <>
            <header>
                <div className="header-container">
                    <a className="logo-anim" href="/" aria-label="Lisa Li, home">
                        <div className="black-circle"></div>
                        <div className="yellow-circle"></div>
                        <p className="sans-serif-font logo-Li">Li.</p>
                    </a>

                    <div className="wrap-collabsible">
                        <input id="collapsible" className="toggle" type="checkbox" />
                        <label
                            htmlFor="collapsible"
                            className="lbl-toggle"
                            tabIndex={0}
                            onKeyDown={onMenuKeyDown}
                        >
                            <img
                                src="/Assets/Images/menu.png"
                                alt="Menu"
                                style={{ height: "24px", margin: "auto" }}
                            />
                        </label>
                        <div className="collapsible-content">
                            <div className="content-inner">
                                <nav className="nav-container">
                                    <NavLinks />
                                </nav>
                            </div>
                        </div>
                    </div>

                    <div className="menu-content nav-container" id="menu-button">
                        <NavLinks />
                    </div>
                </div>
            </header>

            {children}

            {footer && (
                <footer>
                    <div className="footer-container">
                        <img className="logo" src="/Assets/Images/Logo/White.png" />
                        <div className="creds">
                            <p className="hear-from-you serif-font">
                                I'd love to hear from you
                            </p>
                            <p className="creds-email">FOR BUSINESS INQUIRIES</p>
                            <a href="mailto:lisasiaili@gmail.com" className="creds-email">
                                lisasiaili@gmail.com
                            </a>
                        </div>
                        <a href="#to-top">
                            <u className="sans-serif-font to-top">Back to top</u>
                        </a>
                    </div>
                </footer>
            )}
        </>
    );
}
