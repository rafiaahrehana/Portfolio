import React from "react";
import SectionHeading from "./SectionHeading.jsx";
import ProjectCard from "./ProjectCard.jsx";
import { projects } from "../data/content";

export default function Projects() {
  return (
    <section id="projects" className="px-4 sm:px-8 py-20 max-w-3xl mx-auto scroll-mt-20">
      <SectionHeading number="02" title="Projects" />
      <div className="space-y-4">
        {projects.map((project, index) => (
          <ProjectCard key={project.name} project={project} defaultOpen={index === 0} />
        ))}
      </div>
    </section>
  );
}
