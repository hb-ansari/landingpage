"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar as CalendarIcon, Clock, Sparkles, CheckCircle2, Video, ArrowRight, ArrowLeft } from "lucide-react";

type BookingStep = "select-datetime" | "fill-details" | "confirmed";

export default function Meeting() {
  const [step, setStep] = useState<BookingStep>("select-datetime");
  const [selectedDate, setSelectedDate] = useState<string>("Mon, Jun 15");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    goal: "",
  });

  const dates = [
    { label: "Mon", day: "15", full: "Mon, Jun 15" },
    { label: "Tue", day: "16", full: "Tue, Jun 16" },
    { label: "Wed", day: "17", full: "Wed, Jun 17" },
    { label: "Thu", day: "18", full: "Thu, Jun 18" },
    { label: "Fri", day: "19", full: "Fri, Jun 19" },
  ];

  const timeSlots = ["10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM"];

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    setStep("fill-details");
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setStep("confirmed");
    }
  };

  return (
    <section id="contact" className="relative bg-[#050505] py-24 md:py-32 px-6 md:px-12 overflow-hidden">
      {/* Background spotlights */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none z-0">
        <div className="w-[800px] h-[400px] rounded-full glow-spotlight blur-3xl opacity-35" />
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
            <CalendarIcon className="w-3.5 h-3.5 text-white/80" />
            <span>GET IN TOUCH</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-sans leading-tight"
          >
            Let's Build Your{" "}
            <span className="font-serif italic text-white/90">Workflow</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-4 text-sm sm:text-base text-[#A3A3A3] max-w-2xl mx-auto"
          >
            Book a 30-minute discovery call to design your agency's next gen AI roadmap.
          </motion.p>
        </div>

        {/* Outer Glassmorphic Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md overflow-hidden"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/10">
            {/* Left Column: Call Info */}
            <div className="p-8 md:p-12 flex flex-col justify-between bg-black/20">
              <div>
                <span className="text-[10px] tracking-widest text-[#A3A3A3] uppercase font-mono">
                  DIAGNOSTIC CALL
                </span>
                <h3 className="mt-2 text-2xl font-semibold text-white tracking-tight">
                  Strategy & Scoping Session
                </h3>
                
                <div className="mt-8 space-y-4">
                  <div className="flex items-center gap-3 text-xs text-white/80">
                    <div className="w-8 h-8 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4 text-white/70" />
                    </div>
                    <div>
                      <p className="font-medium text-white">30 Minutes</p>
                      <p className="text-[10px] text-[#A3A3A3]">Video conference details provided</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 text-xs text-white/80">
                    <div className="w-8 h-8 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center shrink-0">
                      <Video className="w-4 h-4 text-white/70" />
                    </div>
                    <div>
                      <p className="font-medium text-white">Google Meet / Zoom</p>
                      <p className="text-[10px] text-[#A3A3A3]">Interactive Screen Share</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 h-[1px] bg-white/10" />

                <div className="mt-8 space-y-3">
                  <h4 className="text-xs font-semibold tracking-wider text-white uppercase font-mono">
                    WHAT WE'LL ARCHITECT:
                  </h4>
                  <ul className="space-y-2.5 text-xs text-[#A3A3A3]">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-white/50 shrink-0" />
                      Pinpoint time-sinks & repetitive tasks
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-white/50 shrink-0" />
                      Map custom webhook node triggers
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-white/50 shrink-0" />
                      Estimate pipeline ROI & timelines
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-12 text-[10px] text-white/40 font-mono">
                SECURE END-TO-END DATA HANDSHAKE
              </div>
            </div>

            {/* Right Column: Interactive Booking Widget */}
            <div className="p-8 md:p-12 flex flex-col justify-center bg-black/40 min-h-[420px]">
              <AnimatePresence mode="wait">
                {step === "select-datetime" && (
                  <motion.div
                    key="step-datetime"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col h-full justify-between"
                  >
                    <div>
                      <h4 className="text-xs font-semibold tracking-wider text-white uppercase font-mono mb-4 flex items-center gap-1.5">
                        1. Select Date
                      </h4>
                      
                      {/* Dates Selector */}
                      <div className="grid grid-cols-5 gap-2 mb-8">
                        {dates.map((d) => (
                          <button
                            key={d.day}
                            onClick={() => setSelectedDate(d.full)}
                            className={`flex flex-col items-center py-2.5 rounded-lg border text-xs font-semibold cursor-pointer transition-all duration-300 ${
                              selectedDate === d.full
                                ? "bg-white border-white text-black"
                                : "border-white/10 bg-white/5 text-white hover:border-white/20"
                            }`}
                          >
                            <span className="text-[9px] uppercase tracking-wider opacity-60 mb-0.5">
                              {d.label}
                            </span>
                            <span>{d.day}</span>
                          </button>
                        ))}
                      </div>

                      <h4 className="text-xs font-semibold tracking-wider text-white uppercase font-mono mb-4">
                        2. Select Time Slot ({selectedDate.split(",")[1].trim()})
                      </h4>

                      {/* Time Slots */}
                      <div className="flex flex-col gap-2">
                        {timeSlots.map((time) => (
                          <button
                            key={time}
                            onClick={() => handleTimeSelect(time)}
                            className="w-full py-3 rounded-xl border border-white/10 bg-white/5 text-xs text-white hover:border-white/25 hover:bg-white/10 cursor-pointer transition-all duration-300 flex justify-between items-center px-4 group"
                          >
                            <span>{time}</span>
                            <span className="text-[10px] text-[#A3A3A3] group-hover:text-white flex items-center gap-1">
                              Select <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === "fill-details" && (
                  <motion.div
                    key="step-details"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Back Button */}
                    <button
                      onClick={() => setStep("select-datetime")}
                      className="mb-6 text-xs text-[#A3A3A3] hover:text-white flex items-center gap-1 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> Back to calendar
                    </button>

                    <h4 className="text-sm font-semibold text-white mb-2">
                      Confirming {selectedDate} at {selectedTime}
                    </h4>
                    <p className="text-xs text-[#A3A3A3] mb-6">
                      Fill out your scope details to submit the booking.
                    </p>

                    {/* Booking Form */}
                    <form onSubmit={handleFormSubmit} className="space-y-4">
                      <div>
                        <label className="block text-[10px] tracking-wider uppercase text-white/60 mb-1.5">
                          Your Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-white/30"
                          placeholder="Steve Rogers"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] tracking-wider uppercase text-white/60 mb-1.5">
                          Work Email
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-white/30"
                          placeholder="steve@shield.com"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] tracking-wider uppercase text-white/60 mb-1.5">
                          Primary Automation Goal
                        </label>
                        <textarea
                          name="goal"
                          rows={3}
                          value={formData.goal}
                          onChange={handleInputChange}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-white/30 resize-none"
                          placeholder="We want to automate lead qualification scraping and connect it to our CRM..."
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-3.5 rounded-xl bg-white text-black hover:bg-neutral-200 text-xs font-semibold tracking-wide cursor-pointer transition-all duration-300 flex items-center justify-center gap-1.5"
                      >
                        Confirm Strategy Session
                        <Sparkles className="w-3.5 h-3.5 text-black" />
                      </button>
                    </form>
                  </motion.div>
                )}

                {step === "confirmed" && (
                  <motion.div
                    key="step-confirmed"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="text-center py-8"
                  >
                    <div className="flex justify-center mb-6">
                      <CheckCircle2 className="w-16 h-16 text-emerald-400 animate-bounce" />
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">Strategy Call Scheduled!</h4>
                    <p className="text-xs text-[#A3A3A3] max-w-sm mx-auto leading-relaxed">
                      Thank you, <span className="text-white font-medium">{formData.name}</span>. A calendar invitation and video link has been dispatched to <span className="text-white font-medium">{formData.email}</span>.
                    </p>
                    <div className="mt-8 border border-white/10 bg-white/5 p-4 rounded-xl max-w-sm mx-auto text-left text-xs font-mono flex flex-col gap-1.5">
                      <div className="text-white/60">DATE: <span className="text-white">{selectedDate}</span></div>
                      <div className="text-white/60">TIME: <span className="text-white">{selectedTime}</span></div>
                      <div className="text-white/60">TOPIC: <span className="text-white">Hypergen AI Diagnosis</span></div>
                    </div>
                    
                    <button
                      onClick={() => {
                        setStep("select-datetime");
                        setSelectedTime("");
                        setFormData({ name: "", email: "", company: "", goal: "" });
                      }}
                      className="mt-8 text-xs text-white/60 hover:text-white underline cursor-pointer"
                    >
                      Schedule another meeting
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
