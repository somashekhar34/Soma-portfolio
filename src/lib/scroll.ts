// In-app browsers (LinkedIn, Instagram, etc.) on iOS are unreliable with plain
// `<a href="#id">` + CSS `scroll-behavior: smooth` — the URL hash updates but
// the page never actually scrolls. Driving the scroll explicitly from JS works
// consistently everywhere, including those embedded webviews.
const HEADER_OFFSET = 88;

export function smoothScrollToHash(e: React.MouseEvent, href: string) {
  if (!href.startsWith("#")) return;
  const id = href.slice(1);
  const el = id ? document.getElementById(id) : null;
  if (!el) return;

  e.preventDefault();
  const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
  window.scrollTo({ top: Math.max(top, 0), behavior: "smooth" });
  window.history.pushState(null, "", href);
}
