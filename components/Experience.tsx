"use client";

import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Code, Terminal, CheckCircle2, BookOpen } from 'lucide-react';

const JOURNEY = [
  {
    type: "Education",
    title: "Bachelor of Engineering",
    organization: "Panimalar Engineering College",
    period: "2023 — 2027",
    description: "I am currently pursuing my engineering degree, where I am building my foundation in Java, software development, DBMS, problem solving, computer networks, and practical project work.",
    achievements: [
      "Core focus on Java and Object-Oriented Programming",
      "Practical experience with Database Management Systems",
      "Understanding of Computer Networks and OS fundamentals"
    ],
    icon: <GraduationCap size={20} />
  },
  {
    type: "Personal Growth",
    title: "Self-Driven Project Development",
    organization: "Independent Learning",
    period: "2024 — ONGOING",
    description: "I have built academic and personal projects in Java and Flutter to improve software design, coding discipline, and practical development skills.",
    achievements: [
      "Developed mobile apps using Flutter and Firebase",
      "Built Java-based management systems",
      "Focused on writing clean and maintainable code"
    ],
    icon: <Code size={20} />
  },
  {
    type: "Specialization",
    title: "Backend Learning Path",
    organization: "Online Resources & Courses",
    period: "2024 — PRESENT",
    description: "I am currently learning backend development, Spring Boot fundamentals, SQL, REST APIs, and system design concepts to grow into a stronger backend engineer.",
    achievements: [
      "Learning Spring Boot for building RESTful APIs",
      "Mastering SQL for efficient data management",
      "Exploring architectural patterns and system design"
    ],
    icon: <Terminal size={20} />
  },
  {
    type: "Practice",
    title: "Problem Solving Practice",
    organization: "LeetCode / HackerRank",
    period: "DAILY",
    description: "I regularly practice data structures and algorithms to improve logical thinking, coding ability, and technical interview readiness.",
    achievements: [
      "Consistent practice of DSA patterns",
      "Improving algorithmic efficiency and complexity analysis",
      "Preparing for technical challenges and interviews"
    ],
    icon: <BookOpen size={20} />
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-32 bg-[#030303] relative overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none -translate-x-1/2"></div>
      <div className="absolute bottom-1/4 right-0 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[150px] pointer-events-none translate-x-1/2"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-6">
              <BookOpen size={14} />
              <span>CONTINUOUS LEARNING IN PROGRESS</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 font-sans text-white uppercase uppercase tracking-tighter">
              LEARNING <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 italic">JOURNEY</span>
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed font-mono text-sm uppercase tracking-widest">
              Education_&_Growth_Log.v1
            </p>
          </motion.div>
        </div>

        <div className="space-y-6">
          {JOURNEY.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-zinc-900/30 border border-white/5 p-8 rounded-sm hover:border-emerald-500/30 transition-all"
            >
              <div className="grid md:grid-cols-[1fr_2fr] gap-8">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-emerald-500/10 rounded-sm text-emerald-500">
                      {item.icon}
                    </div>
                    <span className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest">
                      {item.type}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold mb-1 font-sans text-white">{item.title}</h3>
                  <p className="text-zinc-400 font-medium mb-4">{item.organization}</p>
                  <div className="inline-block px-3 py-1 bg-zinc-800 text-zinc-400 text-[10px] font-mono rounded-sm">
                    {item.period}
                  </div>
                </div>

                <div>
                  <p className="text-zinc-400 mb-6 leading-relaxed">
                    {item.description}
                  </p>
                  <div className="grid sm:grid-cols-1 gap-3">
                    {item.achievements.map((achievement, i) => (
                      <div key={i} className="flex items-start gap-3 group/item">
                        <CheckCircle2 size={14} className="text-emerald-500 mt-1 shrink-0 opacity-50 group-hover/item:opacity-100 transition-opacity" />
                        <span className="text-sm text-zinc-500 group-hover/item:text-zinc-300 transition-colors font-mono">
                          {achievement}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Decorative corner accent */}
              <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none overflow-hidden">
                <div className="absolute top-[-1px] right-[-1px] w-4 h-4 border-t border-r border-emerald-500/0 group-hover:border-emerald-500/40 transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
