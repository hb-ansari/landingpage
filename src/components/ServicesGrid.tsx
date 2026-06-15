"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  GitFork,
  Database,
  MessageSquare,
  Share2,
  Play,
  CheckCircle2,
  Sparkles,
  Bot,
  User,
  Twitter,
  Linkedin,
  Calendar,
  Layers,
  ArrowRight
} from "lucide-react";

export default function ServicesGrid() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section id="services" className="relative bg-[#050505] py-24 md:py-32 px-6 md:px-12 overflow-hidden">
      {/* Background radial spotlights */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0">
        <div className="w-[500px] h-[500px] rounded-full glow-spotlight blur-3xl opacity-40" />
      </div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 pointer-events-none z-0">
        <div className="w-[600px] h-[600px] rounded-full glow-spotlight blur-3xl opacity-40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-[10px] tracking-[0.2em] text-white/80 mb-6"
          >
            <Layers className="w-3 h-3 text-white/80" />
            <span>OUR ABILITIES</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-sans leading-tight"
          >
            Orchestrate Your Operations <br />
            With <span className="font-serif italic text-white/90">Intelligent Engines</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-4 text-sm sm:text-base text-[#A3A3A3] max-w-2xl mx-auto"
          >
            We replace manual workflows with smart, high-converting pipelines. Built on enterprise node setups, RAG systems, and AI callers.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {/* Card 1: Automated Workflows */}
          <motion.div
            variants={cardVariants}
            className="flex flex-col justify-between h-full bg-[#0A0A0A] border border-white/10 rounded-2xl overflow-hidden glassmorphic-hover p-6 md:p-8 min-h-[460px] group"
          >
            {/* Visual Header - Node builder mock */}
            <div className="relative w-full h-[220px] rounded-xl border border-white/5 bg-black/40 overflow-hidden p-4 flex items-center justify-center">
              {/* Mesh background */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:16px_16px]" />
              
              {/* Nodes layout */}
              <div className="relative w-full flex items-center justify-between px-4 z-10">
                {/* Node 1 */}
                <div className="flex flex-col items-center gap-1">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 bg-[#0E0E0E] text-[10px] text-white">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Webhook
                  </div>
                  <span className="text-[8px] text-[#A3A3A3]">Triggered</span>
                </div>

                {/* Connection Line 1 */}
                <div className="flex-1 h-[1px] bg-gradient-to-r from-emerald-500/50 to-blue-500/50 relative mx-2">
                  <div className="absolute w-1.5 h-1.5 rounded-full bg-emerald-400 blur-[2px] top-1/2 -translate-y-1/2 left-0 animate-[ping_1.5s_infinite]" style={{ animationDelay: '0s' }} />
                  <div className="absolute w-1 h-1 rounded-full bg-white top-1/2 -translate-y-1/2 animate-[ping_2s_infinite]" style={{ left: '50%' }} />
                </div>

                {/* Node 2 */}
                <div className="flex flex-col items-center gap-1">
                  <div className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/20 bg-[#141414] text-[10px] text-white shadow-lg shadow-white/5">
                    <GitFork className="w-3.5 h-3.5 text-blue-400" />
                    OpenAI Parse
                  </div>
                  <span className="text-[8px] text-blue-400">Processing...</span>
                </div>

                {/* Connection Line 2 */}
                <div className="flex-1 h-[1px] bg-gradient-to-r from-blue-500/50 via-purple-500/30 to-white/10 relative mx-2">
                  <div className="absolute w-1 h-1 rounded-full bg-blue-400 top-1/2 -translate-y-1/2 right-4 animate-[ping_1.8s_infinite]" />
                </div>

                {/* Node 3 */}
                <div className="flex flex-col items-center gap-1">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 bg-[#0E0E0E] text-[10px] text-white">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    Deploy
                  </div>
                  <span className="text-[8px] text-[#A3A3A3]">Idle</span>
                </div>
              </div>
            </div>

            {/* Content description */}
            <div className="mt-8">
              <h3 className="text-xl font-semibold text-white tracking-tight flex items-center gap-2">
                Automated Workflows
                <span className="text-[9px] uppercase tracking-widest text-[#A3A3A3] border border-white/10 px-1.5 py-0.5 rounded">
                  n8n & API
                </span>
              </h3>
              <p className="mt-2 text-sm text-[#A3A3A3] leading-relaxed">
                Orchestrate multi-step processes across platforms using advanced webhooks and APIs. Connect disparate software and data sources autonomously.
              </p>
            </div>
          </motion.div>

          {/* Card 2: Real-Time Intelligence */}
          <motion.div
            variants={cardVariants}
            className="flex flex-col justify-between h-full bg-[#0A0A0A] border border-white/10 rounded-2xl overflow-hidden glassmorphic-hover p-6 md:p-8 min-h-[460px] group"
          >
            {/* Visual Header - Scraper lead board */}
            <div className="relative w-full h-[220px] rounded-xl border border-white/5 bg-black/40 overflow-hidden p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between border-b border-white/5 pb-2">
                <span className="text-[10px] font-mono text-white/60">Lead Extraction Engine</span>
                <span className="text-[9px] px-2 py-0.5 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 font-medium">
                  Active (RAG)
                </span>
              </div>
              
              {/* Mock Scraper Logs/Data */}
              <div className="flex-1 flex flex-col gap-2 justify-center py-2">
                <div className="flex items-center justify-between text-[9px] bg-white/5 p-2 rounded border border-white/5">
                  <div className="flex items-center gap-2">
                    <Database className="w-3 h-3 text-white/70" />
                    <span className="text-white font-medium">CloudTech.io</span>
                  </div>
                  <span className="text-[#A3A3A3] font-mono">CTO Found</span>
                  <span className="text-emerald-400 font-bold">98% Match</span>
                </div>
                
                <div className="flex items-center justify-between text-[9px] bg-white/2 p-2 rounded border border-white/5 opacity-60">
                  <div className="flex items-center gap-2">
                    <Database className="w-3 h-3 text-white/40" />
                    <span className="text-white/70">MetricsCorp.com</span>
                  </div>
                  <span className="text-[#A3A3A3]/70 font-mono">CEO Scraped</span>
                  <span className="text-emerald-400/70 font-bold">92% Match</span>
                </div>
              </div>

              {/* Generated Draft Block */}
              <div className="border border-white/10 bg-[#0A0A0A] p-2.5 rounded-lg text-[9px] text-white/80 font-mono flex flex-col gap-1">
                <div className="flex items-center gap-1.5 text-blue-400 text-[8px]">
                  <Sparkles className="w-2.5 h-2.5" />
                  <span>Draft Generated:</span>
                </div>
                <p className="line-clamp-1 italic text-white/50">
                  "Hi Sarah, noticed your CloudTech AI push, here is how we..."
                </p>
              </div>
            </div>

            {/* Content description */}
            <div className="mt-8">
              <h3 className="text-xl font-semibold text-white tracking-tight flex items-center gap-2">
                Real-Time Intelligence
                <span className="text-[9px] uppercase tracking-widest text-[#A3A3A3] border border-white/10 px-1.5 py-0.5 rounded">
                  RAG Leads
                </span>
              </h3>
              <p className="mt-2 text-sm text-[#A3A3A3] leading-relaxed">
                Deploy RAG-based lead engines that scrape target networks, analyze signals, filter matches, and automatically personalize multi-channel outreach.
              </p>
            </div>
          </motion.div>

          {/* Card 3: AI Calling Agents & Chatbots */}
          <motion.div
            variants={cardVariants}
            className="flex flex-col justify-between h-full bg-[#0A0A0A] border border-white/10 rounded-2xl overflow-hidden glassmorphic-hover p-6 md:p-8 min-h-[460px] group"
          >
            {/* Visual Header - Active Chat Simulator */}
            <div className="relative w-full h-[220px] rounded-xl border border-white/5 bg-black/40 overflow-hidden p-4 flex flex-col justify-between">
              {/* Chat Status Header */}
              <div className="flex items-center gap-2 border-b border-white/5 pb-2">
                <div className="relative w-6 h-6 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                  <Bot className="w-3.5 h-3.5 text-white" />
                  <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-500 border border-black" />
                </div>
                <div>
                  <h4 className="text-[10px] text-white font-medium">Hypergen Support Bot</h4>
                  <p className="text-[8px] text-emerald-400">Listening (24/7)</p>
                </div>
              </div>

              {/* Chat Conversation Logs */}
              <div className="flex-1 flex flex-col gap-2 justify-center py-2 text-[9px]">
                {/* User Message */}
                <div className="flex items-start gap-1.5 max-w-[85%] self-end">
                  <div className="bg-white/5 border border-white/5 px-2.5 py-1.5 rounded-xl rounded-tr-none text-white/90">
                    How fast can we integrate the API calling agent?
                  </div>
                  <div className="w-4 h-4 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <User className="w-2.5 h-2.5 text-white" />
                  </div>
                </div>

                {/* Bot Response */}
                <div className="flex items-start gap-1.5 max-w-[85%]">
                  <div className="w-4 h-4 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                    <Bot className="w-2.5 h-2.5 text-white" />
                  </div>
                  <div className="bg-[#141414] border border-white/10 px-2.5 py-1.5 rounded-xl rounded-tl-none text-white/90">
                    In less than 48 hours. We build custom triggers for your CRM.
                  </div>
                </div>
              </div>

              {/* Live Status indicator */}
              <div className="flex items-center gap-1.5 text-[8px] text-white/40 font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping" />
                <span>Call Routing Active • TTS Engine Online</span>
              </div>
            </div>

            {/* Content description */}
            <div className="mt-8">
              <h3 className="text-xl font-semibold text-white tracking-tight flex items-center gap-2">
                AI Calling Agents & Chatbots
                <span className="text-[9px] uppercase tracking-widest text-[#A3A3A3] border border-white/10 px-1.5 py-0.5 rounded">
                  Voice & SMS
                </span>
              </h3>
              <p className="mt-2 text-sm text-[#A3A3A3] leading-relaxed">
                Deploy intelligent virtual voice callers and responsive support chatbots to handle customer queries, routing, and calendar booking seamlessly.
              </p>
            </div>
          </motion.div>

          {/* Card 4: Strategic Social Auto-Posting */}
          <motion.div
            variants={cardVariants}
            className="flex flex-col justify-between h-full bg-[#0A0A0A] border border-white/10 rounded-2xl overflow-hidden glassmorphic-hover p-6 md:p-8 min-h-[460px] group"
          >
            {/* Visual Header - Social schedule engine */}
            <div className="relative w-full h-[220px] rounded-xl border border-white/5 bg-black/40 overflow-hidden p-4 flex flex-col justify-between">
              {/* Board Header */}
              <div className="flex items-center justify-between border-b border-white/5 pb-2">
                <span className="text-[10px] text-white/60 font-mono flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-white/70" />
                  Auto-Posting Queue
                </span>
                <Share2 className="w-3.5 h-3.5 text-white/40" />
              </div>

              {/* Posting Schedule Blocks */}
              <div className="flex-1 flex flex-col gap-2 justify-center py-2">
                {/* Platform Item 1 */}
                <div className="flex items-center justify-between text-[9px] bg-white/5 p-2 rounded border border-white/5">
                  <div className="flex items-center gap-2">
                    <Twitter className="w-3.5 h-3.5 text-neutral-400" />
                    <span className="text-white font-medium">Twitter Thread</span>
                  </div>
                  <span className="text-emerald-400 font-mono text-[8px] bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded-full">
                    Published
                  </span>
                </div>
                
                {/* Platform Item 2 */}
                <div className="flex items-center justify-between text-[9px] bg-white/2 p-2 rounded border border-white/5 opacity-80">
                  <div className="flex items-center gap-2">
                    <Linkedin className="w-3.5 h-3.5 text-blue-500" />
                    <span className="text-white font-medium">LinkedIn Case Study</span>
                  </div>
                  <span className="text-blue-400 font-mono text-[8px] bg-blue-500/10 border border-blue-500/20 px-1.5 py-0.5 rounded-full animate-pulse">
                    Generating...
                  </span>
                </div>
              </div>

              {/* Dynamic prompt preview */}
              <div className="border border-white/10 bg-[#0A0A0A] p-2.5 rounded-lg text-[9px] text-[#A3A3A3] font-mono">
                <span className="text-white">Trigger:</span> Competitor analysis update. Generating insight graphs...
              </div>
            </div>

            {/* Content description */}
            <div className="mt-8">
              <h3 className="text-xl font-semibold text-white tracking-tight flex items-center gap-2">
                Strategic Social Auto-Posting
                <span className="text-[9px] uppercase tracking-widest text-[#A3A3A3] border border-white/10 px-1.5 py-0.5 rounded">
                  Content Gen
                </span>
              </h3>
              <p className="mt-2 text-sm text-[#A3A3A3] leading-relaxed">
                Connect custom auto-posting engines that analyze platform-specific trends and generate scheduled value-driven threads, reports, and articles.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
