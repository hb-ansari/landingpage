"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, HelpCircle, DollarSign, Zap } from "lucide-react";

type PricingCycle = "monthly" | "yearly";

export default function Pricing() {
  const [cycle, setCycle] = useState<PricingCycle>("monthly");

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const plans = [
    {
      name: "Starter",
      description: "Ideal for startups looking to automate basic tasks.",
      priceMonthly: 50,
      priceYearly: 40,
      features: [
        "2 Active Automated Workflows",
        "Basic Lead Scraper (1,000 leads/mo)",
        "Standard Chatbot Integration",
        "E-mail Support (24h response)",
        "Standard Webhook Integrations",
      ],
      cta: "Get Started",
      highlighted: false,
    },
    {
      name: "Pro",
      description: "Perfect for scaling businesses seeking custom AI pipelines.",
      priceMonthly: 90,
      priceYearly: 72,
      features: [
        "Unlimited Automated Workflows",
        "Advanced RAG Lead Engine (10,000/mo)",
        "AI Voice Calling Agent (500 mins)",
        "Strategic Social Auto-Posting",
        "Slack Dedicated Support Channel",
        "Priority API Access (Lower Latency)",
      ],
      cta: "Build Pro Pipeline",
      highlighted: true,
    },
    {
      name: "Enterprise",
      description: "Tailored infrastructure for enterprise-level automation.",
      priceMonthly: "Custom",
      priceYearly: "Custom",
      features: [
        "Custom Fine-Tuned AI Models",
        "Dedicated GPU Calling Agents",
        "Infinite RAG Database Scraping",
        "SLA Guarantee (99.9% Uptime)",
        "1-on-1 Architect Consulting",
        "Full Source Code Handover",
      ],
      cta: "Book Consultation",
      highlighted: false,
    },
  ];

  return (
    <section id="pricing" className="relative bg-[#050505] py-24 md:py-32 px-6 md:px-12 overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0">
        <div className="w-[700px] h-[700px] rounded-full glow-spotlight-subtle blur-3xl opacity-30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-[10px] tracking-[0.2em] text-white/80 mb-6"
          >
            <DollarSign className="w-3 h-3 text-white/80" />
            <span>PRICING MODELS</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-sans leading-tight"
          >
            Flexible Plans For{" "}
            <span className="font-serif italic text-white/90">Everyone</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-4 text-sm sm:text-base text-[#A3A3A3] max-w-2xl mx-auto"
          >
            Choose the pace of your growth. Scale up or tweak variables as your workflow demands.
          </motion.p>

          {/* Toggle pill */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-10 inline-flex items-center p-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md relative"
          >
            <button
              onClick={() => setCycle("monthly")}
              className={`relative z-10 px-5 py-2 rounded-full text-xs font-semibold tracking-wide cursor-pointer transition-colors duration-300 ${
                cycle === "monthly" ? "text-white" : "text-white/40 hover:text-white/70"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setCycle("yearly")}
              className={`relative z-10 px-5 py-2 rounded-full text-xs font-semibold tracking-wide cursor-pointer transition-colors duration-300 ${
                cycle === "yearly" ? "text-white" : "text-white/40 hover:text-white/70"
              }`}
            >
              Yearly <span className="text-[10px] text-emerald-400 font-bold ml-1">-20%</span>
            </button>

            {/* Sliding Pill Background */}
            <motion.div
              layout
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
              className="absolute inset-y-1 rounded-full bg-white/10 border border-white/5"
              style={{
                left: cycle === "monthly" ? "4px" : "84px",
                width: cycle === "monthly" ? "74px" : "105px",
              }}
            />
          </motion.div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`flex flex-col justify-between rounded-2xl border bg-black/60 p-8 relative overflow-hidden transition-all duration-500 hover:scale-[1.01] ${
                plan.highlighted
                  ? "border-white/20 shadow-[0_0_30px_rgba(255,255,255,0.03)]"
                  : "border-white/10"
              }`}
            >
              {/* Highlight Background Glow */}
              {plan.highlighted && (
                <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-white/[0.04] to-transparent pointer-events-none" />
              )}
              {plan.highlighted && (
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-48 h-48 rounded-full radial-gradient blur-3xl opacity-40 pointer-events-none bg-gradient-to-r from-blue-500/20 to-purple-500/20" />
              )}

              {/* Tag / Badge */}
              <div className="flex justify-between items-center z-10">
                <span className="text-sm font-semibold tracking-wider text-white uppercase">
                  {plan.name}
                </span>
                {plan.highlighted && (
                  <span className="inline-flex items-center gap-1 text-[9px] tracking-widest bg-white/10 border border-white/20 text-white rounded-full px-2.5 py-0.5 uppercase font-bold">
                    <Zap className="w-2.5 h-2.5 fill-white" /> Popular
                  </span>
                )}
              </div>

              {/* Price Details */}
              <div className="mt-6 z-10">
                <div className="flex items-baseline text-white">
                  {typeof plan.priceMonthly === "number" ? (
                    <>
                      <span className="text-2xl font-semibold tracking-tight">$</span>
                      <span className="text-5xl font-bold tracking-tight">
                        {cycle === "monthly" ? plan.priceMonthly : plan.priceYearly}
                      </span>
                      <span className="ml-1 text-sm font-medium text-[#A3A3A3]">/mo</span>
                    </>
                  ) : (
                    <span className="text-4xl font-bold tracking-tight">{plan.priceMonthly}</span>
                  )}
                </div>
                <p className="mt-2 text-xs text-[#A3A3A3] min-h-[32px] leading-relaxed">
                  {plan.description}
                </p>
              </div>

              {/* Divider */}
              <div className="h-[1px] bg-white/10 my-6 z-10" />

              {/* Features List */}
              <ul className="space-y-4 flex-1 z-10">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-xs text-white/80">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <div className="mt-8 z-10">
                <button
                  onClick={scrollToContact}
                  className={`w-full py-3 rounded-xl text-xs font-semibold tracking-wide transition-all duration-300 cursor-pointer ${
                    plan.highlighted
                      ? "bg-white text-black hover:bg-neutral-200 border border-white"
                      : "bg-white/5 border border-white/10 text-white hover:border-white/20 hover:bg-white/10"
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
