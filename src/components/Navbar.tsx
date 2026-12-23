import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun, Menu, X, FileDown, Target, Wand2, Film } from "lucide-react";
import { useTheme } from "../hooks/useTheme";
import { useCreatorMode } from "../hooks/useCreatorMode";
import { profile } from "../data/resume";
import { smoothScrollToHash } from "../lib/scroll";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#worked-for", label: "Worked For" },
  { href: "#contact", label: "Contact" },
  { href: "#testimonials", label: "Testimonials" },
  { href: profile.blog, label: "Blog", external: true },
];

export default function Navbar({ onOpenRecruiter }: { onOpenRecruiter: () => void }) {
  const { theme, toggle } = useTheme();
  const { creatorMode, toggle: toggleCreatorMode } = useCreatorMode();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    if (!showToast) return;
    const t = setTimeout(() => setShowToast(false), 3000);
    return () => clearTimeout(t);
  }, [showToast]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors ${
        scrolled
          ? "border-b border-slate-200 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          onClick={(e) => smoothScrollToHash(e, "#top")}
          className="font-semibold tracking-tight text-slate-900 dark:text-white"
        >
          Soma<span className="text-accent-500">.</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target={l.external ? "_blank" : undefined}
              rel={l.external ? "noreferrer" : undefined}
              onClick={l.external ? undefined : (e) => smoothScrollToHash(e, l.href)}
              className="text-sm font-medium text-slate-600 transition hover:text-accent-600 dark:text-slate-300 dark:hover:text-accent-400"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenRecruiter}
            className="hidden items-center gap-1.5 rounded-full bg-accent-600 px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-accent-700 sm:inline-flex"
          >
            <Target size={15} />
            Work With Me
          </button>
          <a
            href={`${import.meta.env.BASE_URL}${profile.resumeFile}?v=${profile.resumeVersion}`}
            download
            className="hidden items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:border-accent-400 hover:text-accent-600 sm:inline-flex dark:border-slate-700 dark:text-slate-200 dark:hover:border-accent-400 dark:hover:text-accent-400"
          >
            <FileDown size={15} />
            Resume
          </a>
          {creatorMode && (
            <a
              href={`${import.meta.env.BASE_URL}unselected/`}
              aria-label="UNSELECTED"
              className="hidden rounded-full p-2 text-accent-600 transition hover:bg-slate-100 sm:inline-flex dark:text-accent-400 dark:hover:bg-slate-800"
            >
              <Film size={18} />
            </a>
          )}
          <button
            aria-label="Toggle creator mode"
            aria-pressed={creatorMode}
            onClick={() => {
              const turningOn = !creatorMode;
              toggleCreatorMode();
              if (turningOn) {
                window.location.href = `${import.meta.env.BASE_URL}unselected/`;
              } else {
                setShowToast(true);
              }
            }}
            className={`rounded-full p-2 transition ${
              creatorMode
                ? "bg-accent-600 text-white hover:bg-accent-700"
                : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            }`}
          >
            <Wand2 size={18} />
          </button>
          <button
            aria-label="Toggle theme"
            onClick={toggle}
            className="rounded-full p-2 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((o) => !o)}
            className="rounded-full p-2 text-slate-600 transition hover:bg-slate-100 md:hidden dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="pointer-events-none absolute right-6 top-full mt-2 rounded-full bg-slate-900 px-3 py-1.5 text-xs font-medium text-white shadow-lg dark:bg-white dark:text-slate-900"
          >
            Creator mode {creatorMode ? "on" : "off"}
          </motion.div>
        )}
      </AnimatePresence>

      {open && (
        <div className="absolute inset-x-0 top-full border-t border-slate-200 bg-white px-6 py-4 shadow-lg md:hidden dark:border-slate-800 dark:bg-slate-950">
          <div className="flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target={l.external ? "_blank" : undefined}
                rel={l.external ? "noreferrer" : undefined}
                onClick={(e) => {
                  setOpen(false);
                  if (!l.external) smoothScrollToHash(e, l.href);
                }}
                className="text-sm font-medium text-slate-700 dark:text-slate-200"
              >
                {l.label}
              </a>
            ))}
            <a
              href={`${import.meta.env.BASE_URL}${profile.resumeFile}?v=${profile.resumeVersion}`}
              download
              className="flex items-center gap-1.5 text-sm font-medium text-accent-600 dark:text-accent-400"
            >
              <FileDown size={15} />
              Download Resume
            </a>
            <button
              onClick={() => {
                setOpen(false);
                onOpenRecruiter();
              }}
              className="flex items-center gap-1.5 text-sm font-medium text-accent-600 dark:text-accent-400"
            >
              <Target size={15} />
              For Recruiters & Collaborators
            </button>
            {creatorMode && (
              <a
                href={`${import.meta.env.BASE_URL}unselected/`}
                onClick={() => setOpen(false)}
                className="flex items-center gap-1.5 text-sm font-medium text-accent-600 dark:text-accent-400"
              >
                <Film size={15} />
                UNSELECTED
              </a>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
