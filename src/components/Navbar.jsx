import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, profile } from "../data/content";

export default function Navbar({ activeSection, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [activeSection]);

  const handleNavigate = (id) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <div className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/95 backdrop-blur">
      <div className="flex items-center justify-between px-4 sm:px-8">
        <button
          onClick={() => handleNavigate(navLinks[0].id)}
          className="font-mono text-sm text-stone-200 hover:text-teal-300 transition-colors py-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300 rounded sm:hidden"
        >
          {profile.name.split(" ")[0]}
        </button>

        <nav
          aria-label="Primary"
          className="hidden sm:flex flex-1 justify-center items-center gap-6"
        >
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavigate(link.id)}
              aria-current={activeSection === link.id ? "true" : undefined}
              className={`shrink-0 font-mono text-sm px-4 py-4 border-b-2 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-teal-300 ${
                activeSection === link.id
                  ? "border-teal-300 text-teal-300"
                  : "border-transparent text-slate-500 hover:text-stone-200"
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <button
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="sm:hidden p-2 text-stone-300 hover:text-teal-300 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300 rounded"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Primary"
        className={`sm:hidden overflow-hidden transition-[max-height] duration-200 ease-out ${
          mobileOpen ? "max-h-80" : "max-h-0"
        }`}
      >
        <div className="flex flex-col border-t border-slate-800 px-4 py-2">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavigate(link.id)}
              aria-current={activeSection === link.id ? "true" : undefined}
              className={`text-left font-mono text-sm px-2 py-3 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-teal-300 ${
                activeSection === link.id ? "text-teal-300" : "text-slate-400 hover:text-stone-200"
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
