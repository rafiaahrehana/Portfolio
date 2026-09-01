import React from "react";
import { navLinks } from "../data/content";

export default function Navbar({ activeSection, onNavigate }) {
  return (
    <div className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/95 backdrop-blur">
      <nav className=" justify-center flex items-center gap-6 px-4 sm:px-8 overflow-x-auto">
        {navLinks.map((link) => (
          <button
            key={link.id}
            onClick={() => onNavigate(link.id)}
            className={`shrink-0 font-mono text-sm px-4 py-4 border-b-2 transition-colors ${
              activeSection === link.id
                ? "border-teal-300 text-teal-300"
                : "border-transparent text-slate-500 hover:text-stone-200"
            }`}
          >
            {link.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
