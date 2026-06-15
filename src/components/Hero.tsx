"use client";

import React from "react";
import { motion } from "framer-motion";
import { Moon, ArrowUpRight, Instagram, Linkedin, Twitter } from "lucide-react";

export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Generate deterministic-looking positions for cinematic particles
  const particles = [
    { id: 1, top: "15%", left: "12%", size: 2, delay: 0 },
    { id: 2, top: "25%", left: "80%", size: 3, delay: 2 },
    { id: 3, top: "60%", left: "15%", size: 1.5, delay: 1 },
    { id: 4, top: "75%", left: "75%", size: 2, delay: 3 },
    { id: 5, top: "10%", left: "50%", size: 2, delay: 1.5 },
    { id: 6, top: "85%", left: "45%", size: 3, delay: 0.5 },
    { id: 7, top: "40%", left: "90%", size: 1.5, delay: 4 },
    { id: 8, top: "50%", left: "5%", size: 2, delay: 2.5 },
    { id: 9, top: "30%", left: "30%", size: 2.5, delay: 3.5 },
    { id: 10, top: "70%", left: "25%", size: 1, delay: 0 },
  ];

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden bg-[#050505] pt-32 pb-24 px-6 md:px-12">
      {/* 1. Central Spotlight Glow */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] md:w-[850px] md:h-[850px] rounded-full glow-spotlight blur-3xl opacity-70 animate-pulse-slow" />
      </div>

      {/* 2. Dust/Star Particles Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full bg-white opacity-20 animate-sparkle"
            style={{
              top: p.top,
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${4 + p.delay}s`,
            }}
          />
        ))}
        {/* Subtle top grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-[10px] tracking-[0.2em] text-white/80 mb-8"
        >
          <Moon className="w-3.5 h-3.5 text-white/80 animate-pulse" />
          <span>NEW GEN AI AUTOMATION PARTNER</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-[1.08] text-center max-w-4xl font-sans"
        >
          Automate Smarter, <br />
          Grow Faster. <span className="font-serif italic text-white/90">With AI</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-6 text-sm sm:text-base md:text-lg text-[#A3A3A3] max-w-2xl text-center leading-relaxed"
        >
          Hypergen.ai helps modern businesses save time, reduce errors, and improve
          productivity by handling repetitive tasks with ease.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-10"
        >
          <button
            onClick={scrollToContact}
            className="relative group overflow-hidden inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-sm font-semibold tracking-wide text-white hover:border-white/30 hover:bg-white/10 transition-all duration-300 cursor-pointer"
          >
            {/* Subtle internal sliding reflection */}
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            
            <span className="flex items-center gap-1.5 relative z-10">
              Book A Free Call
              <ArrowUpRight className="w-4 h-4 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </span>
          </button>
        </motion.div>

        {/* Floating Social Proof Icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          whileInView={{ opacity: 0.5 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-20 flex flex-col items-center gap-4"
        >
          <span className="text-[10px] tracking-[0.25em] text-[#A3A3A3] uppercase">
            ESTABLISHED IN THE AI ERA
          </span>
          <div className="flex items-center gap-6">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#A3A3A3] hover:text-white transition-colors duration-300"
            >
              <Twitter className="w-4 h-4" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#A3A3A3] hover:text-white transition-colors duration-300"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#A3A3A3] hover:text-white transition-colors duration-300"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
