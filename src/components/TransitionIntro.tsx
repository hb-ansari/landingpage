"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

export default function TransitionIntro() {
  return (
    <section className="relative overflow-hidden bg-[#050505] py-24 md:py-32 px-6 md:px-12 flex flex-col items-center justify-center">
      {/* Background glow overlay */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <div className="w-[500px] h-[500px] rounded-full glow-spotlight-subtle blur-3xl opacity-50" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-[10px] tracking-[0.2em] text-white/80 mb-8"
        >
          <Star className="w-3.5 h-3.5 text-white/80 animate-pulse" />
          <span>WE ANALYZE YOUR DATA</span>
        </motion.div>

        {/* Text statement */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-2xl sm:text-4xl md:text-5xl font-sans font-medium tracking-tight text-white leading-relaxed max-w-4xl text-center"
        >
          We find what to{" "}
          <span className="font-serif italic text-white/95">Automate</span>, who
          your users are & how AI can optimize your{" "}
          <span className="font-serif italic text-white/95">Workflow</span>.
          Best part is we also build and launch real{" "}
          <span className="font-serif italic text-white/95">solutions</span>.
        </motion.p>
      </div>
    </section>
  );
}
