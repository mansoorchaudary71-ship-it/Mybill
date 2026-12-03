import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

const container = document.getElementById("root")!;

// Prerendered pages ship with #root already populated: hydrate so the
// client takes over the server HTML instead of re-rendering it.
// Hydration mismatches are possible (the prerender uses default saved
// bills / tracker readings / clock time; the client reads localStorage
// and the live clock). React 19 recovers from those by client-rendering
// the mismatched part — onRecoverableError just logs them instead of
// letting an error surface. If hydration itself throws, fall back to a
// clean client render.
if (container.hasChildNodes()) {
  try {
    hydrateRoot(container, <App />, {
      onRecoverableError: (error) => {
        console.warn("[mybill] hydration recovered:", error);
      },
    });
  } catch (error) {
    console.warn("[mybill] hydration failed, client-rendering:", error);
    container.innerHTML = "";
    createRoot(container).render(<App />);
  }
} else {
  createRoot(container).render(<App />);
}
