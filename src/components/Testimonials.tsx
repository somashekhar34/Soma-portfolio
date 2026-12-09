import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Quote, Video } from "lucide-react";
import { testimonials, writtenTestimonials, type Testimonial } from "../data/resume";

const CARD_STEP = 340;

function initials(name: string) {
  return name
    .split(/[\s&]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <div className="card flex w-72 flex-none flex-col items-center gap-3 p-6 text-center sm:w-80">
      {t.avatar ? (
        <img
          src={`${import.meta.env.BASE_URL}${t.avatar}`}
          alt={t.names}
          className="h-14 w-14 flex-none rounded-full object-cover"
        />
      ) : (
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-accent-500 to-cyan-400 text-base font-bold text-white">
          {initials(t.names)}
        </span>
      )}
      <div>
        <h3 className="font-semibold text-slate-900 dark:text-white">{t.names}</h3>
        <p className="text-xs font-medium text-accent-600 dark:text-accent-400">{t.company}</p>
      </div>
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{t.note}</p>
      {t.video ? (
        <video
          controls
          playsInline
          preload="metadata"
          poster={t.poster ? `${import.meta.env.BASE_URL}${t.poster}` : undefined}
          className="mt-2 aspect-video max-h-64 w-full rounded-xl bg-black object-contain"
        >
          <source src={`${import.meta.env.BASE_URL}${t.video}`} type="video/mp4" />
        </video>
      ) : t.noVideoPlanned ? null : (
        <div className="mt-2 flex items-center gap-1.5 rounded-full border border-dashed border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-400 dark:border-slate-700 dark:text-slate-500">
          <Video size={13} />
          Video testimonial coming soon
        </div>
      )}
    </div>
  );
}

function WrittenTestimonialCard({
  name,
  company,
  quote,
  logo,
}: {
  name: string;
  company: string;
  quote: string;
  logo?: string;
}) {
  return (
    <div className="card relative mx-auto max-w-2xl overflow-hidden p-8 text-left sm:p-10">
      <Quote
        size={88}
        strokeWidth={0}
        fill="currentColor"
        aria-hidden
        className="pointer-events-none absolute -left-3 -top-4 text-accent-500/10 dark:text-accent-400/10"
      />
      <p className="relative text-balance text-lg italic leading-relaxed text-slate-700 dark:text-slate-200">
        “{quote}”
      </p>
      <div className="relative mt-6 flex items-center gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
        {logo ? (
          <img
            src={`${import.meta.env.BASE_URL}${logo}`}
            alt={company}
            className="h-11 w-11 flex-none rounded-full object-cover"
          />
        ) : (
          <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-gradient-to-br from-accent-500 to-cyan-400 text-sm font-bold text-white">
            {initials(name)}
          </span>
        )}
        <div>
          <p className="font-semibold text-slate-900 dark:text-white">{name}</p>
          <p className="text-xs font-medium text-accent-600 dark:text-accent-400">{company}</p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(false);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let raf: number;
    const speed = 1.1;
    const step = () => {
      if (!pausedRef.current) {
        const half = el.scrollWidth / 2;
        el.scrollLeft += speed;
        if (el.scrollLeft >= half) {
          el.scrollLeft -= half;
        }
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  const pauseThenResume = () => {
    pausedRef.current = true;
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => {
      pausedRef.current = false;
    }, 2500);
  };

  const nudge = (direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    pauseThenResume();
    el.scrollBy({ left: direction * CARD_STEP, behavior: "smooth" });
  };

  return (
    <section id="testimonials" className="overflow-hidden bg-slate-50 py-20 dark:bg-slate-900/40">
      <div className="mx-auto max-w-5xl px-6">
        <p className="section-heading text-center">In Their Words</p>
        <h2 className="mt-2 text-center text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
          Testimonials
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-slate-500 dark:text-slate-400">
          Video testimonials from people I've worked with are on the way. Check back soon.
        </p>
      </div>

      {writtenTestimonials.length > 0 && (
        <div className="mx-auto mt-10 max-w-5xl px-6">
          <p className="section-heading text-center">A Note From a Client</p>
          <div className="mt-6 space-y-6">
            {writtenTestimonials.map((w) => (
              <WrittenTestimonialCard key={w.name} name={w.name} company={w.company} quote={w.quote} logo={w.logo} />
            ))}
          </div>
        </div>
      )}

      <div className="relative mt-12">
        <button
          aria-label="Scroll left"
          onClick={() => nudge(-1)}
          className="absolute left-2 top-1/2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/90 p-2 text-slate-600 shadow-md backdrop-blur transition hover:text-accent-600 sm:flex dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-300"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          aria-label="Scroll right"
          onClick={() => nudge(1)}
          className="absolute right-2 top-1/2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/90 p-2 text-slate-600 shadow-md backdrop-blur transition hover:text-accent-600 sm:flex dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-300"
        >
          <ChevronRight size={18} />
        </button>

        <div
          ref={trackRef}
          onMouseEnter={() => {
            pausedRef.current = true;
          }}
          onMouseLeave={() => {
            pausedRef.current = false;
          }}
          className="marquee-mask flex items-start gap-5 overflow-x-auto px-10 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {testimonials.map((t) => (
            <TestimonialCard key={t.names} t={t} />
          ))}
          {/* Duplicate set for the seamless loop, hidden from screen readers and text selection so it doesn't read as 10 real testimonials. */}
          <div aria-hidden="true" inert className="contents">
            {testimonials.map((t) => (
              <TestimonialCard key={`${t.names}-dup`} t={t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
