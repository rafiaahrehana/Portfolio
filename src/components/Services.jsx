import React from "react";
import { Server, Layers, Database, ShieldCheck, MonitorSmartphone, Box } from "lucide-react";
import SectionHeading from "./SectionHeading.jsx";
import { services } from "../data/content";

const icons = { Server, Layers, Database, ShieldCheck, MonitorSmartphone, Box };

export default function Services() {
  return (
    <section id="services" className="px-4 sm:px-8 py-20 max-w-3xl mx-auto scroll-mt-20">
      <SectionHeading number="04" title="Services" subtitle="What I offer" />
      <div className="grid sm:grid-cols-2 gap-4">
        {services.map((service) => {
          const Icon = icons[service.icon];
          return (
            <div
              key={service.title}
              className="border border-slate-800 rounded-lg p-6 bg-slate-900/40 hover:border-slate-700 transition-colors"
            >
              <Icon className="w-5 h-5 text-teal-300 mb-3" />
              <p className="text-stone-100 font-medium mb-1.5">{service.title}</p>
              <p className="text-stone-400 text-sm leading-relaxed">{service.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
