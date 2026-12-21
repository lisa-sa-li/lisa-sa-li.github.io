import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { routes, notFoundRoute, type Route } from "./routes";

export { routes, notFoundRoute };

/** Used by scripts/prerender.mjs to turn each route into static HTML. */
export async function render(route: Route): Promise<string> {
    const renderPage = await route.load();
    return renderToString(<StrictMode>{renderPage()}</StrictMode>);
}
