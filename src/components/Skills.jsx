import React from "react";
import SectionHeading from "./SectionHeading.jsx";
import { skillGroups } from "../data/content";

export default function Skills() {
  return (
    <section id="skills" className="px-4 sm:px-8 py-20 max-w-3xl mx-auto scroll-mt-20">
      <SectionHeading number="03" title="Skills" />
      <div className="border border-slate-800 rounded-lg p-6 sm:p-8 bg-slate-900/40 space-y-6">
        {skillGroups.map((group) => (
          <div key={group.title}>
            <p className="font-mono text-xs text-slate-500 mb-3">{group.title}</p>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="text-sm px-3 py-1.5 rounded-full border border-slate-700 text-stone-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
