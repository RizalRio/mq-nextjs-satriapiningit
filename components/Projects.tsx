"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Github,
  ExternalLink,
  FolderGit2,
  Loader2,
  CheckCircle2,
  Rocket,
  ArrowRight,
  Code2,
} from "lucide-react";

// 1. Definisi Tipe Status yang lebih lengkap
type ProjectStatus = "Ongoing" | "Completed" | "Deployed";

interface Project {
  title: string;
  category: string;
  status: ProjectStatus;
  desc: string;
  tech: string[];
  links: {
    repo: string; // Link Repository (Wajib isi, kalau private kasih "#")
    demo: string; // Link Live (Opsional, kosongkan string "" jika tidak ada)
  };
  featured: boolean;
}

const projects: Project[] = [
  {
    title: "Tokoquick.id - E-commerce Platform",
    category: "E-commerce Platform",
    status: "Deployed",
    desc: "Pernah berkontribusi dalam pengembangan Tokoquick.id ketika magang di CV. Karya Hidup Sentosa, platform e-commerce yang menghubungkan UKM dengan pelanggan secara online. Fokus pada optimasi performa dan pengalaman pengguna.",
    tech: ["Codeigniter 3", "MySQL", "Bootstrap", "JQuery"],
    links: {
      demo: "https://tokoquick.id",
      repo: "#",
    },
    featured: true,
  },
  {
    title: "WhatsApp Bot Notifier",
    category: "Automation / Notification",
    status: "Completed",
    desc: "Sistem notifikasi otomatis via WhatsApp untuk monitoring server dan aplikasi. Menggunakan API WhatsApp Business untuk pengiriman pesan real-time.",
    tech: ["Node.js", "Express", "WhatsApp Business API"],
    links: {
      demo: "#",
      repo: "https://github.com/RizalRio/sq-wa-bot-notif-nodejs",
    },
    featured: false,
  },
  {
    title: "Quick.co.id - Company Profile",
    category: "Business Platform",
    status: "Deployed",
    desc: "Pernah berkontribusi dalam pengembangan Quick.co.id ketika magang di CV. Karya Hidup Sentosa, platform company profile untuk manufaktur dan perusahaan industri. Fokus pada desain responsif dan optimasi SEO.",
    tech: ["Codeigniter 4", "MySQL", "Bootstrap", "JQuery"],
    links: {
      demo: "https://quick.co.id",
      repo: "#",
    },
    featured: true,
  },
  {
    title: "Titian Nusantara - Company Profile Platform",
    category: "Business Platform",
    status: "Completed",
    desc: "Platform company profile untuk Titian Nusantara, menampilkan layanan konstruksi dan proyek. Fokus pada desain responsif dan optimasi SEO.",
    tech: ["Laravel 12", "Inertia.js", "React", "MySQL", "Tailwind CSS"],
    links: {
      demo: "#",
      repo: "https://github.com/RizalRio/cp-titian-nusantara",
    },
    featured: true,
  },
  {
    title: "Flask - Todo List App",
    category: "Productivity Tool",
    status: "Completed",
    desc: "Sebuah aplikasi web sederhana untuk mengelola daftar tugas harian. Fitur termasuk penambahan, pengeditan, dan penghapusan tugas dengan antarmuka yang user-friendly.",
    tech: ["Python", "Flask", "PostgreSQL", "Tailwind CSS"],
    links: {
      demo: "#",
      repo: "https://github.com/RizalRio/flask-todolist",
    },
    featured: false,
  },
  {
    title: "Flask - Intelligent Helpdesk System",
    category: "Support System",
    status: "Completed",
    desc: "Sistem Helpdesk berbasis Web dengan fitur AI Sentiment Analysis untuk menentukan prioritas tiket secara otomatis. Dibangun menggunakan Flask (Python).",
    tech: ["Python", "Flask", "PostgreSQL", "Bootstrap 5"],
    links: {
      demo: "#",
      repo: "https://github.com/RizalRio/flask-helpdesk",
    },
    featured: false,
  },
  {
    title: "Web Import & Perhitungan Psikoter",
    category: "Automation / Utility",
    status: "Completed",
    desc: "Aplikasi berbasis web untuk mengimpor data psikoter dan melakukan perhitungan otomatis menggunakan logika tertentu. Dibangun menggunakan CodeIgniter 4 dan MySQL, cocok digunakan untuk kebutuhan penelitian, asesmen psikologi, atau sistem rekomendasi berbasis data responden.",
    tech: ["PHP", "CodeIgniter 4", "MySQL", "Bootstrap 5", "JQuery"],
    links: {
      demo: "#",
      repo: "https://github.com/RizalRio/web-import-dan-perhitungan-psikoter-ci4",
    },
    featured: false,
  },
  {
    title: "CAT System Architecture",
    category: "System Analysis & Full Stack",
    status: "Ongoing",
    desc: "Sistem ujian online (Computer Assisted Test) komprehensif. Menangani manajemen user role kompleks, bank soal, dan analisis hasil ujian realtime.",
    tech: ["Laravel 12", "Inertia.js", "React", "PostgreSQL"],
    links: {
      demo: "#",
      repo: "#",
    },
    featured: true,
  },
  {
    title: "Wellness App",
    category: "Mobile & Web Ecosystem",
    status: "Ongoing",
    desc: "Ekosistem aplikasi kesehatan mental dengan fitur tracking mood, konsultasi psikolog, dan konten edukasi. Integrasi cross-platform mobile dan web.",
    tech: ["Flutter", "Laravel API", "MySQL"],
    links: {
      demo: "#",
      repo: "#",
    },
    featured: true,
  },
  {
    title: "Project Webify",
    category: "Business Platform",
    status: "Ongoing",
    desc: "Platform agensi web development dengan integrasi Client Portal. Dibangun dengan fokus pada SEO, performa tinggi, dan animasi interaktif.",
    tech: ["Laravel 12", "Inertia.js", "React", "PostgreSQL", "Tailwind"],
    links: {
      demo: "https://projectwebify.my.id",
      repo: "#",
    },
    featured: false,
  },
  {
    title: "Asdos CLI Tool",
    category: "Automation / Utility",
    status: "Completed",
    desc: "Command Line Interface berbasis Golang untuk mengotomatisasi tugas asisten dosen, mulai dari setup folder hingga kalkulasi nilai mahasiswa.",
    tech: ["Golang", "Cobra CLI", "IO Operations"],
    links: {
      demo: "#",
      repo: "https://github.com/RizalRio/sq-asdos-cli-golang",
    },
    featured: false,
  },
  {
    title: "Sampada - Mental Wellness App",
    category: "Mobile & Web Ecosystem",
    status: "Ongoing",
    desc: "Aplikasi kesehatan mental dengan fitur tracking mood, konsultasi psikolog, dan konten edukasi. Tersedia di platform mobile dan web.",
    tech: ["Flutter", "Laravel API", "MySQL"],
    links: {
      demo: "#",
      repo: "#",
    },
    featured: true,
  },
  {
    title: "Deteksi Penyakit Kulit – Metode Certainity Factor",
    category: "Expert System",
    status: "Completed",
    desc: "Aplikasi web untuk mendiagnosa penyakit kulit menggunakan metode Certainity Factor. Memungkinkan pengguna mendapatkan diagnosa awal berdasarkan gejala yang diinput.",
    tech: ["PHP", "CodeIgniter 4", "MySQL", "Bootstrap 5", "JQuery"],
    links: {
      demo: "#",
      repo: "https://github.com/RizalRio/skin-disease-es-certainlyfactor-ci4",
    },
    featured: false,
  },
  {
    title: "Sistem Rekomendasi Tanaman – Metode SAW",
    category: "Decision Support System",
    status: "Completed",
    desc: "Aplikasi web sistem rekomendasi tanaman hias menggunakan metode Simple Additive Weighting (SAW). Membantu pengguna memilih tanaman berdasarkan preferensi dan kondisi lingkungan.",
    tech: ["PHP", "CodeIgniter 4", "MySQL", "Bootstrap 5", "JQuery"],
    links: {
      demo: "#",
      repo: "https://github.com/RizalRio/plant-recommendation-saw-ci4",
    },
    featured: false,
  },
  {
    title: "Knowledge Management System - Slim Framework",
    category: "Information System",
    status: "Completed",
    desc: "Sebuah aplikasi sederhana berbasis web untuk pengelolaan pengetahuan (Knowledge Management System), dibangun menggunakan Slim Framework sebagai backend ringan dan efisien.",
    tech: [
      "PHP",
      "Slim Framework",
      "MySQL",
      "Bootstrap 5",
      "JQuery",
      "Medoo",
      "Twig",
    ],
    links: {
      demo: "#",
      repo: "https://github.com/RizalRio/knowledge-management-system-slim",
    },
    featured: false,
  },
  {
    title: "POS App CodeIgniter 3",
    category: "Business Application",
    status: "Completed",
    desc: "Aplikasi Point of Sale (POS) sederhana untuk usaha kecil, dibangun menggunakan CodeIgniter 3. Fitur meliputi manajemen produk, transaksi penjualan, dan laporan penjualan.",
    tech: ["PHP", "CodeIgniter 3", "MySQL", "Bootstrap 5", "JQuery"],
    links: {
      demo: "#",
      repo: "https://github.com/RizalRio/pos-app-codeigniter3",
    },
    featured: false,
  },
  {
    title: "Titian Indonesia - Company Profile",
    category: "Business Platform",
    status: "Deployed",
    desc: "Platform company profile untuk Titian Indonesia, menampilkan layanan. Fokus pada desain responsif dan optimasi SEO.",
    tech: ["Codeigniter 4", "MySQL", "Bootstrap 4", "JQuery"],
    links: {
      demo: "https://titian-indonesia.id",
      repo: "#",
    },
    featured: true,
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-background relative">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-tech/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-2">
              Featured <span className="text-tech">Artifacts</span>
            </h2>
            <p className="text-foreground/60 max-w-lg">
              Koleksi solusi digital yang telah dideploy, tools otomasi, maupun
              arsitektur yang sedang dibangun.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <a
              href="https://github.com"
              target="_blank"
              className="text-sm font-mono text-mystic hover:text-white flex items-center gap-2 transition-colors border-b border-mystic/30 pb-1 hover:border-mystic"
            >
              VIEW_ALL_REPOS <ArrowRight size={14} />
            </a>
          </motion.div>
        </div>

        {/* Grid Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`group relative bg-white/[0.02] rounded-xl overflow-hidden border transition-all duration-300 flex flex-col ${
                project.featured
                  ? "border-mystic/30 hover:border-mystic/60 bg-mystic/[0.02]"
                  : "border-white/10 hover:border-tech/50"
              }`}
            >
              {/* Status Bar (Top) */}
              <div className="px-8 pt-6 flex justify-between items-start">
                <div className="text-xs font-mono text-foreground/50 uppercase tracking-wider">
                  {project.category}
                </div>

                {/* --- LOGIKA VISUAL STATUS --- */}
                {project.status === "Ongoing" && (
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-[10px] font-mono tracking-widest">
                    <Loader2 size={12} className="animate-spin" /> BUILDING
                  </div>
                )}

                {project.status === "Completed" && (
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-500 text-[10px] font-mono tracking-widest">
                    <CheckCircle2 size={12} /> COMPLETED
                  </div>
                )}

                {project.status === "Deployed" && (
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-tech/10 border border-tech/20 text-tech text-[10px] font-mono tracking-widest">
                    <Rocket size={12} /> DEPLOYED
                  </div>
                )}
              </div>

              {/* Content Wrapper */}
              <div className="p-8 pt-4 flex-grow flex flex-col">
                {/* Title & Icon */}
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-heading text-2xl font-bold text-foreground group-hover:text-white transition-colors">
                    {project.title}
                  </h3>
                  {/* Icon sudut kanan tergantung kategori/status */}
                  {project.category.includes("Utility") ? (
                    <Code2
                      className="text-foreground/20 group-hover:text-white/50 transition-colors"
                      size={24}
                    />
                  ) : (
                    <FolderGit2
                      className={
                        project.status === "Ongoing"
                          ? "text-yellow-500/50"
                          : "text-tech/50"
                      }
                      size={24}
                    />
                  )}
                </div>

                {/* Description */}
                <p className="text-foreground/70 mb-8 font-sans leading-relaxed text-sm">
                  {project.desc}
                </p>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-2 mt-auto mb-8">
                  {project.tech.map((t, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 text-xs font-mono rounded bg-white/5 border border-white/5 text-gray-400 group-hover:text-foreground group-hover:border-white/20 transition-colors"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* --- LOGIKA TOMBOL LINK --- */}
                <div className="flex gap-5 pt-6 border-t border-white/5">
                  {/* Tombol Source (Selalu muncul, kecuali stringnya "#" kita bisa disable style-nya kalau mau) */}
                  <a
                    href={project.links.repo}
                    target="_blank"
                    className={`flex items-center gap-2 text-sm font-mono transition-colors ${
                      project.links.repo === "#"
                        ? "text-gray-600 cursor-not-allowed"
                        : "text-foreground/60 hover:text-white"
                    }`}
                  >
                    <Github size={16} /> Source
                  </a>

                  {/* Tombol Live Demo (HANYA MUNCUL JIKA STRING TIDAK KOSONG DAN BUKAN #) */}
                  {project.links.demo && project.links.demo !== "#" && (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      className="flex items-center gap-2 text-sm font-mono text-tech hover:text-white transition-colors"
                    >
                      <ExternalLink size={16} /> Live Demo
                    </a>
                  )}

                  {/* Jika Ongoing tapi tidak ada demo, kasih info teks kecil */}
                  {project.status === "Ongoing" &&
                    (!project.links.demo || project.links.demo === "#") && (
                      <span className="flex items-center gap-2 text-xs font-mono text-yellow-500/40 cursor-default ml-auto">
                        <Loader2 size={12} className="animate-spin" />{" "}
                        Development
                      </span>
                    )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
