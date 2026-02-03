"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Terminal, Sparkles } from "lucide-react";

const Hero = () => {
  const [text, setText] = useState("");
  const fullText = "System Analyst & Full Stack Developer";

  useEffect(() => {
    let i = 0;
    const typing = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(typing);
    }, 50);
    return () => clearInterval(typing);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-background overflow-hidden pt-20">
      {/* --- MYSTICAL BACKGROUND --- */}
      {/* 1. Grid Dasar */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />

      {/* 2. Rotating Mandala / Radar Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-mystic/10 rounded-full animate-[spin_60s_linear_infinite] pointer-events-none">
        <div className="absolute top-0 left-1/2 w-4 h-4 bg-mystic/20 rounded-full blur-md" />
        <div className="absolute bottom-0 left-1/2 w-4 h-4 bg-tech/20 rounded-full blur-md" />
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-tech/10 rounded-full animate-[spin_40s_linear_infinite_reverse] pointer-events-none" />

      {/* 3. Ambient Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-mystic/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 text-center">
        {/* Identity Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 border border-mystic/30 bg-mystic/5 px-4 py-1.5 rounded-sm mb-8 backdrop-blur-md"
        >
          <Sparkles size={14} className="text-mystic" />
          <span className="text-xs font-mono text-mystic tracking-[0.2em] uppercase">
            The Satria Piningit
          </span>
        </motion.div>

        {/* Main Headline */}
        <h1 className="font-heading text-5xl md:text-7xl font-bold mb-6 text-foreground tracking-tight">
          RIZAL<span className="text-tech">.</span>
        </h1>

        {/* Typewriter Role */}
        <div className="h-8 md:h-12 mb-8 flex justify-center items-center gap-2 font-mono">
          <span className="text-tech">{">"}</span>
          <span className="text-lg md:text-2xl text-foreground/80 border-r-2 border-mystic pr-1 animate-pulse shadow-[0_0_10px_rgba(212,175,55,0.5)]">
            {text}
          </span>
        </div>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="text-foreground/60 max-w-2xl mx-auto text-lg mb-10 font-sans leading-relaxed"
        >
          Beroperasi di balik layar. Mengubah{" "}
          <span className="text-tech font-mono">chaos</span> menjadi keteraturan
          sistem. Spesialisasi dalam Arsitektur Skalabel, Keamanan Data, dan
          Logika Kompleks.
        </motion.p>

        {/* CTA Buttons (Cyberpunk Style) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="flex flex-col md:flex-row gap-5 justify-center items-center"
        >
          {/* Button 1: Tech (Primary) */}
          <a
            href="#projects"
            className="group relative px-8 py-3 bg-tech/10 border border-tech text-tech font-mono font-bold uppercase tracking-wider hover:bg-tech hover:text-black transition-all duration-300 clip-path-slant"
          >
            <span className="flex items-center gap-2">
              Lihat Pusaka <ArrowRight size={18} />
            </span>
          </a>

          {/* Button 2: Mystic (Secondary) */}
          <a
            href="#contact"
            className="px-8 py-3 border border-white/10 text-foreground/70 font-mono uppercase tracking-wider hover:text-mystic hover:border-mystic transition-colors"
          >
            Summon Me
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
