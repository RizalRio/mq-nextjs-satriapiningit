"use client";

import React from "react";
import { motion } from "framer-motion";

type Skill = { name: string; level: number };
type Category = { title: string; skills: Skill[]; color: string };

const skillData: Category[] = [
  {
    title: "Frontend Interface",
    color: "bg-tech", // Cyan untuk visual
    skills: [
      { name: "Next.js / React", level: 80 },
      { name: "Tailwind CSS", level: 95 },
      { name: "TypeScript", level: 70 },
      { name: "Bootstrap", level: 85 },
      { name: "CSS3 & HTML5", level: 90 },
    ],
  },
  {
    title: "Backend Core",
    color: "bg-mystic", // Emas untuk fondasi/logika
    skills: [
      { name: "CodeIgniter (PHP)", level: 92 },
      { name: "Laravel (PHP)", level: 94 },
      { name: "Node.js", level: 80 },
      { name: "Golang", level: 70 },
      { name: "Python", level: 75 },
      { name: "Java", level: 60 },
      { name: "C / C++", level: 70 },
      { name: "RESTful API", level: 88 },
    ],
  },
  {
    title: "Tools & Infrastructure",
    color: "bg-white",
    skills: [
      { name: "PostgreSQL", level: 85 },
      { name: "MySQL", level: 95 },
      { name: "Linux Server Management", level: 65 },
      { name: "Git / GitHub", level: 90 },
      { name: "System Analysis", level: 88 },
      { name: "Database Design", level: 80 },
      { name: "UI/UX Design", level: 75 },
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-24 bg-background relative overflow-hidden"
    >
      {/* Background Grid Accent */}
      <div className="absolute right-0 top-20 w-1/3 h-full border-l border-white/5 bg-white/[0.02] -skew-x-12 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-16 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-2">
            Digital <span className="text-mystic">Arsenal</span>
          </h2>
          <div className="flex justify-center gap-1">
            <span className="w-2 h-2 bg-tech rounded-full animate-pulse" />
            <span className="w-2 h-2 bg-mystic rounded-full animate-pulse delay-75" />
            <span className="w-2 h-2 bg-white rounded-full animate-pulse delay-150" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {skillData.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="relative p-6 border border-white/10 bg-black/50 backdrop-blur-sm group hover:border-white/20 transition-colors"
            >
              {/* Decorative Corner */}
              <div
                className={`absolute top-0 right-0 w-0 h-0 border-t-[20px] border-t-${category.color.replace("bg-", "")}/20 border-l-[20px] border-l-transparent`}
              />

              <h3
                className={`font-mono text-lg font-bold mb-6 ${category.color.replace("bg-", "text-")} uppercase tracking-wider`}
              >
                {category.title}
              </h3>

              <div className="space-y-6">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx}>
                    <div className="flex justify-between mb-1 items-end">
                      <span className="font-sans text-sm text-foreground/90 font-medium">
                        {skill.name}
                      </span>
                      <span
                        className={`font-mono text-xs ${category.color.replace("bg-", "text-")}`}
                      >
                        {skill.level}%
                      </span>
                    </div>

                    {/* The Bar Container */}
                    <div className="h-1.5 w-full bg-white/5 overflow-hidden">
                      {/* The Filling Bar */}
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1.2,
                          ease: "easeOut",
                          delay: 0.2,
                        }}
                        className={`h-full ${category.color} relative shadow-[0_0_10px_currentColor]`}
                      >
                        {/* Shine Effect */}
                        <div className="absolute right-0 top-0 h-full w-4 bg-white/50 blur-[4px]" />
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
