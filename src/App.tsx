import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Contact from "./components/Contact";
import WorkedFor from "./components/WorkedFor";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import RecruiterModal from "./components/RecruiterModal";

export default function App() {
  const [recruiterOpen, setRecruiterOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <Navbar onOpenRecruiter={() => setRecruiterOpen(true)} />
      <main>
        <Hero onOpenRecruiter={() => setRecruiterOpen(true)} />
        <About />
        <Experience />
        <Skills />
        <Education />
        <WorkedFor />
        <Contact />
        <Testimonials />
      </main>
      <Footer />
      {recruiterOpen && <RecruiterModal onClose={() => setRecruiterOpen(false)} />}
    </div>
  );
}
