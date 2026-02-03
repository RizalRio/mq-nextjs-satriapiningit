"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Github,
  Linkedin,
  ArrowUpRight,
  Terminal,
  Instagram,
  MailIcon,
} from "lucide-react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative py-24 bg-background border-t border-white/10 overflow-hidden"
    >
      {/* Background Ambience */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-mystic/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="inline-flex items-center gap-2 border border-white/10 bg-white/5 px-3 py-1 rounded-full mb-6">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-xs font-mono text-foreground/60 uppercase tracking-widest">
                System Online
              </span>
            </div>

            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
              Siap Membereskan <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-mystic to-yellow-200">
                Digital Chaos
              </span>{" "}
              Anda?
            </h2>

            <p className="text-foreground/60 text-lg max-w-2xl mx-auto leading-relaxed">
              Jika Anda membutuhkan arsitektur sistem yang kokoh atau
              pengembangan web yang kompleks, saya siap turun tangan. Mari
              diskusikan strategi terbaik.
            </p>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col md:flex-row gap-6 justify-center items-center mb-20"
          >
            {/* Email Button (Primary) */}
            <a
              href="mailto:rizalrio1357@gmail.com"
              target="_blank"
              className="group relative px-8 py-4 bg-mystic text-black font-heading font-bold text-lg rounded overflow-hidden transition-transform hover:scale-105"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Mail size={20} /> Kirim Transmisi
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </a>

            {/* LinkedIn Button (Secondary) */}
            <a
              href="https://www.linkedin.com/in/rizal-rio-andrian-b32929207"
              target="_blank"
              className="px-8 py-4 border border-white/20 text-foreground font-heading font-bold text-lg rounded hover:border-tech hover:text-tech transition-all flex items-center gap-2 bg-black/50"
            >
              <Linkedin size={20} /> Koneksi LinkedIn
            </a>
          </motion.div>

          {/* Footer / Connection Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-white/10 pt-10 gap-8 text-left">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Terminal size={20} className="text-tech" />
                <span className="font-heading font-bold text-xl tracking-wider">
                  RIZAL<span className="text-mystic">.</span>
                </span>
              </div>
              <p className="text-foreground/40 text-sm font-sans">
                System Analyst & Full Stack Developer.
                <br />
                Building order from chaos since 2021.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-mono text-sm text-white mb-4 uppercase tracking-wider">
                Navigasi
              </h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li>
                  <a
                    href="#about"
                    className="hover:text-mystic transition-colors"
                  >
                    About Me
                  </a>
                </li>
                <li>
                  <a
                    href="#skills"
                    className="hover:text-mystic transition-colors"
                  >
                    Tech Stack
                  </a>
                </li>
                <li>
                  <a
                    href="#projects"
                    className="hover:text-mystic transition-colors"
                  >
                    Projects
                  </a>
                </li>
              </ul>
            </div>

            {/* Socials */}
            <div>
              <h4 className="font-mono text-sm text-white mb-4 uppercase tracking-wider">
                Jejaring
              </h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li>
                  <a
                    href="mailto:rizalrio1357@gmail.com"
                    target="_blank"
                    className="flex items-center gap-2 hover:text-tech transition-colors"
                  >
                    <MailIcon size={16} /> Email
                    <ArrowUpRight size={12} />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/rzlrndrn"
                    target="_blank"
                    className="flex items-center gap-2 hover:text-tech transition-colors"
                  >
                    <Instagram size={16} /> Instagram
                    <ArrowUpRight size={12} />
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/RizalRio"
                    target="_blank"
                    className="flex items-center gap-2 hover:text-tech transition-colors"
                  >
                    <Github size={16} /> GitHub
                    <ArrowUpRight size={12} />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/rizal-rio-andrian-b32929207"
                    target="_blank"
                    className="flex items-center gap-2 hover:text-tech transition-colors"
                  >
                    <Linkedin size={16} /> LinkedIn
                    <ArrowUpRight size={12} />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-16 pt-8 border-t border-white/5 text-center text-xs font-mono text-foreground/30">
            &copy; {new Date().getFullYear()} Rizal. All Systems Operational.
            Designed with Mystical Tech.
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
