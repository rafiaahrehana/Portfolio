import React from "react";
import { profile } from "../data/content";

export default function Footer() {
  return (
    <footer className="px-4 sm:px-8 py-10 text-center">
      <p className="text-xs text-slate-700">
        © {new Date().getFullYear()} {profile.name}
      </p>
    </footer>
  );
}
