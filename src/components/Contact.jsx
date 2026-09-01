import React from "react";
import { Mail, Github, Linkedin } from "lucide-react";
import SectionHeading from "./SectionHeading.jsx";
import { profile } from "../data/content";

const contactLinks = [
  { icon: Mail, label: (p) => p.email, href: (p) => `mailto:${p.email}` },
  { icon: Github, label: (p) => p.github, href: (p) => p.githubUrl },
  { icon: Linkedin, label: (p) => p.linkedin, href: (p) => p.linkedinUrl },
];

export default function Contact() {
  return (
    <section id="contact" className="px-4 sm:px-8 py-20 max-w-3xl mx-auto scroll-mt-20">
      <SectionHeading number="05" title="Contact" />
      <div className="border border-slate-800 rounded-lg p-6 sm:p-8 bg-slate-900/40">
        <h3 className="text-stone-100 text-xl font-medium mb-2">Let's build something together.</h3>
        <p className="text-stone-400 mb-6">
          Open to entry-level Java developer roles — feel free to reach out.
        </p>
        <div className="space-y-3">
          {contactLinks.map(({ icon: Icon, label, href }) => (
            <a
              key={label(profile)}
              href={href(profile)}
              target={href(profile).startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="flex items-center gap-3 text-stone-400 hover:text-teal-300 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300 rounded"
            >
              <Icon className="w-4 h-4 text-slate-600" />
              {label(profile)}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
