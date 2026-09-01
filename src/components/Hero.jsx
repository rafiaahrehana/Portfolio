import React from "react";
import { MapPin, ChevronRight, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data/content";
import rehanaPhoto from "../assets/rehana-photo.jpeg";

const socialLinks = [
  { icon: Github, label: "GitHub", href: profile.githubUrl },
  { icon: Linkedin, label: "LinkedIn", href: profile.linkedinUrl },
  { icon: Mail, label: "Email", href: `mailto:${profile.email}` },
];

export default function Hero({ onNavigate }) {
  return (
    <section className="px-4 sm:px-8 pt-20 pb-20 max-w-5xl mx-auto">
      <div className="flex flex-col-reverse md:flex-row items-center md:items-start gap-10 md:gap-12">
        <div className="flex-1 max-w-xl text-center md:text-left">
          <p className="font-mono text-sm text-teal-300">{profile.role}</p>
          <h1 className="font-mono text-4xl sm:text-5xl text-stone-100 leading-tight pt-3 pb-4">
            {profile.name}
          </h1>
          <p className="text-lg text-stone-300 mb-2">{profile.tagline}</p>
          <p className="text-stone-400 leading-relaxed">{profile.summary}</p>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-8 font-mono text-sm">
            <button
              onClick={() => onNavigate("projects")}
              className="flex items-center gap-1.5 px-4 py-2 bg-teal-300 text-slate-950 rounded hover:bg-teal-200 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
            >
              View Projects <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate("contact")}
              className="flex items-center gap-1.5 px-4 py-2 border border-slate-700 rounded text-stone-300 hover:border-slate-500 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
            >
              Get in touch
            </button>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-5 mt-6">
            <div className="flex items-center gap-2 text-slate-500 text-sm">
              <MapPin className="w-3.5 h-3.5" />
              {profile.location}
            </div>
            <div className="flex items-center gap-4">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  aria-label={label}
                  className="text-slate-500 hover:text-teal-300 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300 rounded"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="shrink-0">
          <div className="relative w-48 h-48 sm:w-56 sm:h-56">
            <div className="absolute -inset-2 rounded-full border border-teal-300/30" />
            <img
              src={rehanaPhoto}
              alt={`${profile.name}, ${profile.role}`}
              width="224"
              height="224"
              className="w-full h-full rounded-full object-cover border-2 border-slate-800"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
