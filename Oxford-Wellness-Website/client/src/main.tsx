import { createRoot, hydrateRoot } from "react-dom/client";
import { Router, type AroundNavHandler } from "wouter";
import App from "./App";
import { isPathPreloaded, preloadPath } from "./routes/lazyPages";
import "./index.css";

let navSeq = 0;

if (typeof window !== "undefined") {
  window.addEventListener("popstate", () => {
    navSeq += 1;
  });
}

/**
 * Preload the destination route chunk before Wouter commits the navigation so
 * SPA transitions swap directly to the new page without collapsing <main> or
 * pulling the footer into the viewport.
 */
const preloadBeforeNavigate: AroundNavHandler = (navigate, to, options) => {
  const pathname = to.split(/[?#]/)[0] || "/";
  if (isPathPreloaded(pathname)) {
    navSeq += 1;
    navigate(to, options);
    return;
  }
  const seq = ++navSeq;
  void preloadPath(pathname)
    .catch(() => undefined)
    .finally(() => {
      if (seq === navSeq) {
        navigate(to, options);
      }
    });
};

async function boot() {
  // Await the matched lazy route before hydrate so Suspense does not blank
  // prerendered HTML (CLS). Homepage is eager and skips preload.
  try {
    await preloadPath(window.location.pathname);
  } catch {
    // Fall through; Suspense renders a full-height paper placeholder if needed.
  }

  const root = document.getElementById("root")!;
  const app = (
    <Router aroundNav={preloadBeforeNavigate}>
      <App />
    </Router>
  );

  // Prerendered pages ship HTML inside #root. createRoot() would wipe that DOM
  // (homepage CLS ~0.98 as large sections collapse to 0×0). Hydrate instead when
  // markup is already present; keep createRoot for the empty SPA shell.
  if (root.hasChildNodes()) {
    hydrateRoot(root, app);
  } else {
    createRoot(root).render(app);
  }
}

void boot();
