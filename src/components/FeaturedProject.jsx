import React from "react";
import { ExternalLink, ShieldCheck, Database, Layers, Lightbulb, Target, Sparkles } from "lucide-react";

function CaseStudyBlock({ icon: Icon, title, children }) {
  return (
    <div className="pt-6 mt-6 border-t border-slate-800 first:pt-0 first:mt-0 first:border-t-0">
      <div className="flex items-center gap-2 mb-3">
        <Icon className="w-4 h-4 text-teal-300" />
        <p className="font-mono text-xs uppercase tracking-wide text-slate-500">{title}</p>
      </div>
      {children}
    </div>
  );
}

export default function FeaturedProject({ project }) {
  return (
    <div className="border border-slate-800 rounded-lg bg-slate-900/40 overflow-hidden">
      <div className="px-6 sm:px-8 py-6 border-b border-slate-800 bg-slate-900/60">
        <p className="font-mono text-xs text-teal-300 mb-2">Featured Project</p>
        <h3 className="text-stone-100 text-xl sm:text-2xl font-medium">{project.name}</h3>
        <p className="text-stone-500 mt-1">{project.subtitle}</p>

        <div className="flex flex-wrap gap-2 mt-5">
          {project.stack.map((tech) => (
            <span key={tech} className="text-xs px-2 py-1 rounded bg-slate-800 text-stone-400">
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 mt-5 font-mono text-sm">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-teal-300 text-slate-950 rounded hover:bg-teal-200 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              GitHub
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 border border-slate-700 rounded text-stone-300 hover:border-slate-500 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Live Demo
            </a>
          )}
        </div>
      </div>

      <div className="px-6 sm:px-8 py-6 sm:py-8">
        <CaseStudyBlock icon={Lightbulb} title="Overview">
          <p className="text-stone-400 text-sm leading-relaxed">{project.overview}</p>
        </CaseStudyBlock>

        <CaseStudyBlock icon={Target} title="Problem">
          <p className="text-stone-400 text-sm leading-relaxed">{project.problem}</p>
        </CaseStudyBlock>

        <CaseStudyBlock icon={Sparkles} title="Solution">
          <p className="text-stone-400 text-sm leading-relaxed">{project.solution}</p>
        </CaseStudyBlock>

        <CaseStudyBlock icon={Layers} title="Architecture">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            {project.architecture.map((step, idx) => (
              <React.Fragment key={step}>
                <span className="px-3 py-1.5 rounded border border-slate-700 text-stone-300 bg-slate-950/60">
                  {step}
                </span>
                {idx < project.architecture.length - 1 && (
                  <span className="text-slate-600" aria-hidden="true">
                    →
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>

          <p className="font-mono text-xs uppercase tracking-wide text-slate-500 mt-6 mb-3">
            Modules
          </p>
          <div className="flex flex-wrap gap-2">
            {project.modules.map((mod) => (
              <span key={mod} className="text-xs px-2.5 py-1 rounded-full border border-slate-700 text-stone-300">
                {mod}
              </span>
            ))}
          </div>
        </CaseStudyBlock>

        <CaseStudyBlock icon={Sparkles} title="Key Features">
          <ul className="space-y-2.5">
            {project.features.map((point, idx) => (
              <li key={idx} className="flex gap-2.5 text-stone-400 text-sm leading-relaxed">
                <span className="text-teal-300 shrink-0">–</span>
                {point}
              </li>
            ))}
          </ul>
        </CaseStudyBlock>

        <CaseStudyBlock icon={ShieldCheck} title="Security">
          <p className="text-stone-400 text-sm leading-relaxed">{project.security}</p>
        </CaseStudyBlock>

        <CaseStudyBlock icon={Database} title="Database">
          <p className="text-stone-400 text-sm leading-relaxed">{project.database}</p>
        </CaseStudyBlock>

        <CaseStudyBlock icon={Target} title="Challenges">
          <p className="text-stone-400 text-sm leading-relaxed">{project.challenges}</p>
        </CaseStudyBlock>

        <CaseStudyBlock icon={Sparkles} title="Result">
          <p className="text-stone-400 text-sm leading-relaxed">{project.result}</p>
        </CaseStudyBlock>
      </div>
    </div>
  );
}
