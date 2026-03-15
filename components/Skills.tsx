"use client";

import React from 'react';
import { motion } from 'motion/react';
import { Code2, Database, Layout, Server, Cpu, Globe, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const SKILL_CATEGORIES = [
  {
    title: "Programming Languages",
    icon: <Code2 className="text-emerald-400 group-hover:text-emerald-300 transition-colors" size={24} />,
    skills: ["Java", "JavaScript", "SQL", "Dart"],
    description: "Languages I use for building backend logic, mobile apps, and managing databases.",
    className: "md:col-span-2 md:row-span-2 bg-gradient-to-br from-zinc-900/80 to-zinc-950/80"
  },
  {
    title: "Core Computer Science",
    icon: <Cpu className="text-cyan-400 group-hover:text-cyan-300 transition-colors" size={24} />,
    skills: ["Data Structures", "Object-Oriented Programming", "DBMS", "Computer Networks", "Operating System Basics", "Problem Solving"],
    description: "The fundamental concepts that form the backbone of my software engineering education.",
    className: "bg-gradient-to-br from-zinc-900/80 to-zinc-950/80"
  },
  {
    title: "Backend & App Dev",
    icon: <Server className="text-purple-400 group-hover:text-purple-300 transition-colors" size={24} />,
    skills: ["Spring Boot", "REST API Basics", "Flutter", "Firebase", "Authentication Basics"],
    description: "Technologies I use to build complete applications, from mobile interfaces to server-side logic.",
    className: "bg-gradient-to-br from-zinc-900/80 to-zinc-950/80"
  },
  {
    title: "Web Technologies",
    icon: <Globe className="text-blue-400 group-hover:text-blue-300 transition-colors" size={24} />,
    skills: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    description: "Building clean and responsive web interfaces to complement backend services.",
    className: "md:col-span-2 bg-gradient-to-br from-zinc-900/80 to-zinc-950/80"
  },
  {
    title: "Tools",
    icon: <Database className="text-rose-400 group-hover:text-rose-300 transition-colors" size={24} />,
    skills: ["Git", "GitHub", "VS Code", "MySQL", "Postman"],
    description: "Essential tools I use daily for development, version control, and testing.",
    className: "bg-gradient-to-br from-zinc-900/80 to-zinc-950/80"
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-32 bg-[#030303] relative overflow-hidden">
      {/* Background Glow Elements */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none -translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-white/10 text-zinc-300 text-xs font-semibold mb-6">
                <Code2 size={14} className="text-emerald-400" />
                <span>Skills</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 font-sans text-white">
                Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Stack</span>
              </h2>
              <p className="text-zinc-400 text-lg">
                These are the technologies and computer science fundamentals I am currently using and actively improving through projects, coursework, and regular practice.
              </p>
            </motion.div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 bg-zinc-900/50 border border-white/5 rounded-2xl hover:border-emerald-500/30 transition-all group relative overflow-hidden"
            >
              <div className="relative z-10">
                <div className="mb-6 p-3 bg-emerald-500/10 rounded-xl w-fit group-hover:scale-110 transition-transform border border-emerald-500/20">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 font-sans text-white">{category.title}</h3>
                <p className="text-sm text-zinc-500 mb-6 leading-relaxed">{category.description}</p>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map(skill => (
                    <span 
                      key={skill}
                      className="px-3 py-1 bg-zinc-950 border border-white/10 rounded-full text-[10px] font-mono text-zinc-400 uppercase tracking-wider"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* Subtle Gradient Accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-emerald-500/10 transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
