import React from "react";
import { CheckCircle2 } from "lucide-react";
import SectionHeading from "./SectionHeading.jsx";
import { about } from "../data/content";

export default function About() {
  return (
    <section id="about" className="px-4 sm:px-8 py-20 max-w-3xl mx-auto scroll-mt-20">
      <SectionHeading number="01" title="About" />
      <div className="border border-slate-800 rounded-lg p-6 sm:p-8 bg-slate-900/40 space-y-4">
        {about.paragraphs.map((paragraph, index) => (
          <p key={index} className="text-stone-300 leading-relaxed">
            {paragraph}
          </p>
        ))}

        {about.achievements && about.achievements.length > 0 && (
          <div className="pt-4 mt-4 border-t border-slate-800">
            <p className="font-mono text-xs text-slate-500 mb-4">Achievements</p>
            <ul className="space-y-2.5">
              {about.achievements.map((item, index) => (
                <li key={index} className="flex gap-2.5 text-stone-400 text-sm leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-teal-300 shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
