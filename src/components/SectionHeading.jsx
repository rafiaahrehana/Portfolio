import React from "react";

export default function SectionHeading({ number, title, subtitle }) {
  return (
    <div className="mb-8">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-sm text-slate-600">{number}</span>
        <h2 className="font-mono text-2xl text-stone-100">{title}</h2>
      </div>
      {subtitle && <p className="text-stone-500 text-sm mt-1 ml-[2.1rem]">{subtitle}</p>}
    </div>
  );
}
