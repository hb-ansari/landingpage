"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TransitionIntro from "@/components/TransitionIntro";
import ServicesGrid from "@/components/ServicesGrid";
import Pricing from "@/components/Pricing";
import Meeting from "@/components/Meeting";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#050505] text-white">
      {/* Absolute Header Navigation */}
      <Navbar />

      {/* Main Content Layout */}
      <main className="flex-1">
        {/* Cinematic Spotlight Hero Section */}
        <Hero />

        {/* Scroll-triggered data analysis intro transition */}
        <TransitionIntro />

        {/* Bento Box style Services Grid */}
        <ServicesGrid />

        {/* Pricing tiers with Monthly/Yearly state toggle */}
        <Pricing />

        {/* Interactive Meeting Scheduler booking block */}
        <Meeting />
      </main>

      {/* Minimalistic Premium Footer */}
      <Footer />
    </div>
  );
}
