import React from "react";

export default function SectionHeading({ number, title }) {
  return (
    <div className="flex items-baseline gap-3 mb-8">
      <span className="font-mono text-sm text-slate-600">{number}</span>
      <h2 className="font-mono text-2xl text-stone-100">{title}</h2>
    </div>
  );
}
