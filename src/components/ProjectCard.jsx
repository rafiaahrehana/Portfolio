import React, { useState } from "react";
import { ChevronDown, ExternalLink } from "lucide-react";

export default function ProjectCard({ project, defaultOpen = false }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border border-slate-800 rounded-lg bg-slate-900/40 overflow-hidden">
      <button
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-teal-300"
      >
        <div>
          <p className="text-stone-100 font-medium">{project.name}</p>
          <p className="text-stone-500 text-sm mt-1">{project.subtitle}</p>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div className="px-6 pb-6 border-t border-slate-800 pt-5">
          <div className="flex flex-wrap gap-2 mb-5">
            {project.stack.map((tech) => (
              <span key={tech} className="text-xs px-2 py-1 rounded bg-slate-800 text-stone-400">
                {tech}
              </span>
            ))}
          </div>

          <ul className="space-y-2.5">
            {project.points.map((point, idx) => (
              <li key={idx} className="flex gap-2.5 text-stone-400 text-sm leading-relaxed">
                <span className="text-teal-300 shrink-0">–</span>
                {point}
              </li>
            ))}
          </ul>

          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 mt-5 text-xs text-teal-300 hover:text-teal-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300 rounded"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              {project.repo}
            </a>
          )}
        </div>
      )}
    </div>
  );
}
