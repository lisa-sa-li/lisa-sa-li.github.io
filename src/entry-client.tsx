import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { matchRoute } from "./routes";
import "./styles/style.scss";

const route = matchRoute(window.location.pathname);
const container = document.getElementById("root")!;

route.load().then((render) => {
    const app = <StrictMode>{render()}</StrictMode>;
    // Built pages arrive prerendered and are hydrated; the dev server renders from scratch.
    if (container.hasChildNodes()) {
        hydrateRoot(container, app);
    } else {
        document.title = route.title;
        createRoot(container).render(app);
    }
});
