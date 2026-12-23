// In-app browsers (LinkedIn, Instagram, etc.) on iOS are unreliable with plain
// `<a href="#id">` + CSS `scroll-behavior: smooth` — the URL hash updates but
// the page never actually scrolls. Driving the scroll explicitly from JS works
// consistently everywhere, including those embedded webviews.
const HEADER_OFFSET = 88;
const SETTLE_TOLERANCE = 4;
const SETTLE_INTERVAL_MS = 300;
const SETTLE_MAX_ATTEMPTS = 6;

function targetTop(el: Element): number {
  return el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
}

export function scrollToId(id: string, behavior: ScrollBehavior = "smooth") {
  const el = id ? document.getElementById(id) : null;
  if (!el) return;
  window.scrollTo({ top: Math.max(targetTop(el), 0), behavior });
  settleScroll(el);
}

export function smoothScrollToHash(e: React.MouseEvent, href: string) {
  if (!href.startsWith("#")) return;
  const id = href.slice(1);
  const el = id ? document.getElementById(id) : null;
  if (!el) return;

  e.preventDefault();
  window.scrollTo({ top: Math.max(targetTop(el), 0), behavior: "smooth" });
  window.history.pushState(null, "", href);
  settleScroll(el);
}

function settleScroll(el: Element) {

  // Content below the fold (e.g. a testimonial video whose real aspect ratio
  // only arrives once its metadata loads) can shift the page height while the
  // smooth-scroll animation above is still in flight, leaving it short of the
  // target. Re-measure a few times and nudge back on target if that happens —
  // but back off the moment the person scrolls or touches the page themselves,
  // since that means they've taken over.
  let cancelled = false;
  const cancel = () => {
    cancelled = true;
  };
  window.addEventListener("wheel", cancel, { once: true, passive: true });
  window.addEventListener("touchstart", cancel, { once: true, passive: true });

  let attempts = 0;
  const settle = () => {
    attempts += 1;
    if (cancelled || attempts > SETTLE_MAX_ATTEMPTS) {
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
      return;
    }
    const drift = el.getBoundingClientRect().top - HEADER_OFFSET;
    if (Math.abs(drift) > SETTLE_TOLERANCE) {
      window.scrollTo({ top: Math.max(targetTop(el), 0), behavior: "smooth" });
      setTimeout(settle, SETTLE_INTERVAL_MS);
    } else {
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
    }
  };
  setTimeout(settle, SETTLE_INTERVAL_MS);
}
