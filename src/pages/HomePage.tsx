import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../components/Hero";
import About from "../components/About";
import Experience from "../components/Experience";
import Skills from "../components/Skills";
import Education from "../components/Education";
import Contact from "../components/Contact";
import WorkedFor from "../components/WorkedFor";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";
import { scrollToId } from "../lib/scroll";

export default function HomePage({ onOpenRecruiter }: { onOpenRecruiter: () => void }) {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      const t = setTimeout(() => scrollToId(id, "auto"), 50);
      return () => clearTimeout(t);
    }
  }, [location.hash]);

  return (
    <>
      <main>
        <Hero onOpenRecruiter={onOpenRecruiter} />
        <About />
        <Experience />
        <Skills />
        <Education />
        <WorkedFor />
        <Contact />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
