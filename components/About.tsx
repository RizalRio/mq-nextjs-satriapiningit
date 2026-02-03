"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code, Server, ShieldCheck } from "lucide-react";

const About = () => {
  return (
    <section
      id="about"
      className="py-24 bg-background relative border-t border-white/5"
    >
      {/* Dekorasi Cahaya Samping */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-tech/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          {/* KIRI: Narasi (Story) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-1/2"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="h-[2px] w-8 bg-mystic"></div>
              <span className="text-mystic font-mono text-sm tracking-widest uppercase">
                Identity Decode
              </span>
            </div>

            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6 text-foreground">
              Satria Piningit <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-tech to-white">
                Era Digital
              </span>
            </h2>

            <div className="space-y-6 text-foreground/70 font-sans text-lg leading-relaxed text-justify">
              <p>
                Layaknya filosofi satria yang muncul saat dibutuhkan, saya hadir
                sebagai seorang <strong>AI Enthusiast</strong>,{" "}
                <strong>System Analyst</strong> dan{" "}
                <strong>Full Stack Developer</strong> untuk membereskan benang
                kusut dalam sistem digital Anda.
              </p>
              <p>
                Saat ini saya sedang membangun <em>Project Webify</em> dan
                menyelesaikan studi dengan fokus pada rekayasa perangkat lunak.
                Saya tidak hanya menulis kode; saya merancang{" "}
                <strong>arsitektur</strong>. Bagi saya, aplikasi yang baik
                adalah yang "invisible"—bekerja mulus, cepat, dan aman tanpa
                pengguna sadari kerumitannya.
              </p>
            </div>
          </motion.div>

          {/* KANAN: Highlight Points (Holographic Panel) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-1/2 w-full"
          >
            <div className="bg-black/40 backdrop-blur-sm border border-mystic/30 p-8 relative overflow-hidden group">
              {/* Sudut Cyberpunk */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-mystic" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-tech" />

              <h3 className="font-mono text-xl text-white mb-6 flex items-center gap-2">
                <span className="text-tech animate-pulse">●</span>{" "}
                SYSTEM_CAPABILITIES
              </h3>

              <ul className="space-y-6">
                {[
                  {
                    icon: <Code className="text-tech" />,
                    title: "Full Stack Engineering",
                    desc: "Next.js, React, Laravel 12, CodeIgniter 4, AI Engineering",
                  },
                  {
                    icon: <Server className="text-mystic" />,
                    title: "System Architecture",
                    desc: "Analysis, Scalable DB",
                  },
                  {
                    icon: <ShieldCheck className="text-green-400" />,
                    title: "Clean Code Protocol",
                    desc: "Maintainable & Secure Logic",
                  },
                ].map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-4 p-3 hover:bg-white/5 transition-colors border-l-2 border-transparent hover:border-tech"
                  >
                    <div className="mt-1">{item.icon}</div>
                    <div>
                      <h4 className="text-foreground font-bold font-heading">
                        {item.title}
                      </h4>
                      <p className="text-foreground/50 text-sm font-mono">
                        {item.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
