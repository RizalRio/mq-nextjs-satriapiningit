"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Calendar } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      id: 1,
      type: "work", // work | edu
      role: "Founder & Lead Developer",
      company: "Project Webify",
      period: "Feb 2026 - Present",
      desc: "Merintis agensi pengembangan web yang fokus pada solusi bisnis UMKM & Corporate. Mengelola infrastruktur VPS, deployment, dan full stack development.",
    },
    {
      id: 2,
      type: "work",
      role: "IT System Analyst, Specialist & Developer (All-rounder)",
      company: "Titan Nusantara",
      period: "April 2022 - Present (Remote)",
      desc: "Mengelola analisis sistem, pengembangan web full stack, dan pemeliharaan infrastruktur IT untuk berbagai klien industri manufaktur. Berkontribusi pada optimasi proses bisnis melalui solusi digital.",
    },
    {
      id: 3,
      type: "edu",
      role: "Mahasiswa Informatika",
      company: "Universitas Mercu Buana Yogyakarta",
      period: "2022 - Present (Exp. Grad 2026)",
      desc: "Menempuh pendidikan di bidang Teknik Informatika dengan fokus pada Rekayasa Perangkat Lunak dan AI (Machine Learning). Mengikuti berbagai proyek akademik dan riset.",
    },
    {
      id: 4,
      type: "work",
      role: "Intern Full Stack Junior Developer",
      company: "CV. Karya Hidup Sentosa",
      period: "Maret 2021 - Maret 2022",
      desc: "Magang sebagai Full Stack Developer, berkontribusi dalam pengembangan platform e-commerce dan company profile menggunakan CodeIgniter, MySQL, Bootstrap, dan JQuery.",
    },
    {
      id: 5,
      type: "edu",
      role: "Lulusan SMK Teknik Komputer dan Jaringan",
      company: "SMK Negeri 2 Klaten",
      period: "2018 - 2021",
      desc: "Menyelesaikan pendidikan menengah kejuruan dengan fokus pada Teknik Komputer dan Jaringan. Memperoleh dasar-dasar pemrograman, administrasi jaringan, dan manajemen sistem.",
    },
  ];

  return (
    <section
      id="experience"
      className="py-24 bg-background relative overflow-hidden"
    >
      {/* Background Line Decoration */}
      <div className="absolute left-0 top-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-mystic/20 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-16 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            System <span className="text-mystic">Logs</span>
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto font-mono text-sm">
            // TRACKING_CAREER_PATH_AND_EDUCATION
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative pl-8 md:pl-0"
            >
              {/* Timeline Line (Mobile: Left, Desktop: Center logic could be applied, but kept simple left-aligned for readability) */}
              <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-white/10 md:left-4"></div>

              {/* The Node (Dot) */}
              <div
                className={`absolute left-[-5px] md:left-[11px] top-0 w-3 h-3 rounded-full border-2 ${exp.type === "work" ? "border-tech bg-black" : "border-mystic bg-black"} z-10`}
              />

              <div className="mb-12 relative ml-4 md:ml-12 group">
                {/* Card Container */}
                <div className="bg-white/5 border border-white/10 p-6 rounded-r-xl rounded-bl-xl hover:border-white/20 transition-all">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                    {/* Role & Icon */}
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-2 rounded-lg ${exp.type === "work" ? "bg-tech/10 text-tech" : "bg-mystic/10 text-mystic"}`}
                      >
                        {exp.type === "work" ? (
                          <Briefcase size={20} />
                        ) : (
                          <GraduationCap size={20} />
                        )}
                      </div>
                      <div>
                        <h3 className="font-heading text-xl font-bold text-foreground group-hover:text-white transition-colors">
                          {exp.role}
                        </h3>
                        <p className="text-foreground/70 text-sm font-mono">
                          {exp.company}
                        </p>
                      </div>
                    </div>

                    {/* Date Badge */}
                    <div className="flex items-center gap-2 text-xs font-mono text-gray-500 bg-black/30 px-3 py-1 rounded border border-white/5">
                      <Calendar size={14} />
                      {exp.period}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-foreground/70 font-sans leading-relaxed text-sm md:text-base border-l-2 border-white/5 pl-4 group-hover:border-white/20 transition-colors">
                    {exp.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
