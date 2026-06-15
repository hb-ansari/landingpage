"use client";

import React from "react";
import { Globe } from "lucide-react";

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative border-t border-white/10 bg-black/60 py-12 px-6 md:px-12 z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        {/* Left Side: Logo */}
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <div className="relative flex items-center justify-center w-7 h-7 rounded-full border border-white/20 bg-white/5">
            <Globe className="w-3.5 h-3.5 text-white/80 group-hover:rotate-12 transition-transform duration-300" />
          </div>
          <span className="font-sans font-bold text-sm tracking-tight text-white">
            Hypergen<span className="text-white/60">.ai</span>
          </span>
        </div>

        {/* Center: Navigation Links */}
        <div className="flex items-center gap-6 text-xs text-white/50">
          {["Services", "Pricing", "Contact"].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item.toLowerCase())}
              className="hover:text-white transition-colors duration-200 cursor-pointer"
            >
              {item}
            </button>
          ))}
        </div>

        {/* Right Side: Copyright */}
        <div className="text-right text-[10px] tracking-widest text-[#A3A3A3] uppercase font-mono">
          © {new Date().getFullYear()} HYPERGEN. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
}
