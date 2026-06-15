"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Globe } from "lucide-react";

export default function Navbar() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="absolute top-0 left-0 right-0 z-50 px-6 py-6 lg:px-12"
    >
      <div className="mx-auto max-w-7xl flex items-center justify-between">
        {/* Left: Logo */}
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <div className="relative flex items-center justify-center w-8 h-8 rounded-full border border-white/20 bg-white/5 backdrop-blur-md">
            <Globe className="w-4 h-4 text-white group-hover:rotate-45 transition-transform duration-500" />
            <div className="absolute inset-0 rounded-full bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm" />
          </div>
          <span className="font-sans font-bold tracking-tight text-white text-lg">
            Hypergen<span className="text-white/60">.ai</span>
          </span>
        </div>

        {/* Center: Glassmorphic Nav Links */}
        <nav className="hidden md:flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1.5 backdrop-blur-md">
          {["Services", "Process", "Pricing", "Contact"].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item.toLowerCase())}
              className="px-5 py-2 rounded-full text-xs font-medium tracking-wide text-white/60 hover:text-white transition-colors duration-200 cursor-pointer"
            >
              {item}
            </button>
          ))}
        </nav>

        {/* Right: Contact CTA Button */}
        <div className="flex items-center">
          <button
            onClick={() => scrollToSection("contact")}
            className="relative group overflow-hidden px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-xs font-semibold tracking-wide text-white hover:border-white/30 transition-all duration-300 cursor-pointer"
          >
            {/* Hover Glow Background */}
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-white/0 via-white/5 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            
            <span className="flex items-center gap-1.5 relative z-10">
              Contact
              <Sparkles className="w-3.5 h-3.5 text-white/80 group-hover:text-white group-hover:animate-pulse transition-colors" />
            </span>
          </button>
        </div>
      </div>
    </motion.header>
  );
}
