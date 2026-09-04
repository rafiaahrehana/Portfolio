import React, { useEffect, useState } from "react";
import BackgroundBubbles from "./components/BackgroundBubbles.jsx";
import CustomCursor from "./components/CustomCursor.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Services from "./components/Services.jsx";
import Projects from "./components/Projects.jsx";
import Education from "./components/Education.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import { navLinks } from "./data/content";

export default function App() {
  const [activeSection, setActiveSection] = useState(navLinks[0].id);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-stone-300 font-sans">
      <CustomCursor />
      <BackgroundBubbles />
      <div className="relative z-10">
        <Navbar activeSection={activeSection} onNavigate={handleNavigate} />
        <Hero onNavigate={handleNavigate} />
        <div className="border-t border-slate-900/60" />
        <About />
        <Projects />
        <Skills />
        <Services />
        <Education />
        <Contact />
        <Footer onNavigate={handleNavigate} />
      </div>
    </div>
  );
}
