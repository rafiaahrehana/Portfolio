import React from "react";
import { Mail, Github, Linkedin, MapPin, ArrowRight } from "lucide-react";
import { profile, navLinks, services } from "../data/content";

const socialLinks = [
  { icon: Github, label: "GitHub", href: profile.githubUrl },
  { icon: Linkedin, label: "LinkedIn", href: profile.linkedinUrl },
  { icon: Mail, label: "Email", href: `mailto:${profile.email}` },
];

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
      <div className="px-4 sm:px-8 py-14 max-w-5xl mx-auto grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="inline-block px-4 py-2 rounded bg-gradient-to-r from-teal-500 to-cyan-400 text-slate-950 font-mono font-semibold">
            {"<Rehana/>"}
          </span>
          <p className="text-stone-500 text-sm mt-3">{profile.role}</p>
          <div className="flex items-center gap-3 mt-5">
            {socialLinks.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                aria-label={label}
                className="w-9 h-9 flex items-center justify-center rounded-full border border-slate-700 text-stone-400 hover:border-teal-300 hover:text-teal-300 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="font-mono text-sm text-stone-100 pb-3 mb-4 border-b border-slate-800">Quick Links</p>
          <ul className="space-y-1">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => handleNavigate(link.id)}
                  className="group relative w-full text-left px-2 py-2 rounded overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-teal-400 to-cyan-300 opacity-0 group-hover:opacity-100 transition-opacity rounded" />
                  <span className="relative flex items-center gap-2 text-sm text-stone-400 group-hover:text-slate-950 transition-colors">
                    <ArrowRight className="w-3.5 h-3.5" />
                    {link.label}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-sm text-stone-100 pb-3 mb-4 border-b border-slate-800">Services</p>
          <ul className="space-y-2.5">
            {services.slice(0, 4).map((service) => (
              <li key={service.title} className="flex items-center gap-2 text-stone-400 text-sm px-2">
                <ArrowRight className="w-3.5 h-3.5 text-teal-300 shrink-0" />
                {service.title}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-sm text-stone-100 pb-3 mb-4 border-b border-slate-800">Contact</p>
          <div className="space-y-3">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-2.5 text-stone-400 text-sm hover:text-teal-300 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300 rounded"
            >
              <Mail className="w-4 h-4 text-teal-300 shrink-0" />
              {profile.email}
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 text-stone-400 text-sm hover:text-teal-300 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300 rounded"
            >
              <Github className="w-4 h-4 text-teal-300 shrink-0" />
              {profile.github}
            </a>
            <div className="flex items-center gap-2.5 text-stone-400 text-sm">
              <MapPin className="w-4 h-4 text-teal-300 shrink-0" />
              {profile.location}
            </div>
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
