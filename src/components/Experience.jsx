import React from "react";
import { GitCommit } from "lucide-react";
import SectionHeading from "./SectionHeading.jsx";
import { timeline, languages } from "../data/content";

export default function Experience() {
  return (
    <section id="experience" className="px-4 sm:px-8 py-20 max-w-3xl mx-auto scroll-mt-20">
      <SectionHeading number="04" title="Experience" />
      <div className="border border-slate-800 rounded-lg bg-slate-900/40 divide-y divide-slate-800">
        {timeline.map((entry) => (
          <div key={entry.title} className="flex gap-4 px-6 py-5">
            <GitCommit className="w-4 h-4 text-slate-600 mt-1 shrink-0" />
            <div>
              {entry.when && <p className="font-mono text-xs text-slate-500">{entry.when}</p>}
              <p className="text-stone-200 mt-1">{entry.title}</p>
              <p className="text-stone-500 text-sm">{entry.place}</p>
              {entry.detail && (
                <p className="text-stone-500 text-sm mt-2 leading-relaxed">{entry.detail}</p>
              )}
            </div>
          </div>
        ))}
      </div>
      <p className="text-slate-600 text-sm mt-4">{languages}</p>
    </section>
  );
}
