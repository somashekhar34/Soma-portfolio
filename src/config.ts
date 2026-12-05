// Same-origin path routed to the Cloudflare Worker backing the "For
// Recruiters" fit analyzer (via a Worker Route on somaaddakula.com/api/*).
// Same-origin avoids in-app browsers (e.g. X's) blocking cross-origin fetches.
// Only somaaddakula.com has that route, so anywhere else (local dev/preview,
// or the somashekhar34.github.io fallback) calls the Worker directly.
export const FIT_ANALYZER_URL =
  typeof window !== "undefined" && window.location.hostname.endsWith("somaaddakula.com")
    ? `${window.location.origin}/api/analyze`
    : "https://soma-fit-analyzer.somaaddakula.workers.dev/analyze";
