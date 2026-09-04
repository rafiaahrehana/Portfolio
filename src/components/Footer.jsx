import React from "react";
import { Mail, Github, Linkedin } from "lucide-react";
import { profile, navLinks, services } from "../data/content";

export default function Footer({ onNavigate }) {
  const handleNavigate = (id) => {
    if (onNavigate) {
      onNavigate(id);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer className="border-t border-slate-900 mt-10">
      <div className="px-4 sm:px-8 py-14 max-w-5xl mx-auto grid gap-10 sm:grid-cols-3">
        <div>
          <p className="font-mono text-stone-100 text-lg">{profile.name}</p>
          <p className="text-stone-500 text-sm mt-1">{profile.role}</p>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-wide text-slate-500 mb-3">Quick Links</p>
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => handleNavigate(link.id)}
                  className="text-stone-400 text-sm hover:text-teal-300 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300 rounded"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-wide text-slate-500 mb-3">Services</p>
          <ul className="space-y-2 mb-6">
            {services.slice(0, 4).map((service) => (
              <li key={service.title} className="text-stone-400 text-sm">
                {service.title}
              </li>
            ))}
          </ul>

          <p className="font-mono text-xs uppercase tracking-wide text-slate-500 mb-3">Contact</p>
          <div className="flex items-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="text-slate-500 hover:text-teal-300 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300 rounded"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-slate-500 hover:text-teal-300 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300 rounded"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-slate-500 hover:text-teal-300 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300 rounded"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-900 px-4 sm:px-8 py-6 text-center">
        <p className="text-xs text-slate-700">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
