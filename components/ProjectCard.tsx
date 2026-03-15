"use client";

import React from 'react';
import { motion } from 'motion/react';
import { Github, ExternalLink, Layers, Terminal, Sparkles } from 'lucide-react';

interface ProjectProps {
  title: string;
  description: string;
  stack: string[];
  github: string;
  features: string[];
  whatIBuilt: string;
  whatILearned: string;
}

export default function ProjectCard({ title, description, stack, github, features, whatIBuilt, whatILearned }: ProjectProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.5 }}
      className="group relative glass rounded-3xl overflow-hidden hover:shadow-[0_0_40px_rgba(16,185,129,0.1)] hover:border-emerald-500/30 transition-all duration-500 flex flex-col h-full"
    >
      <div className="absolute top-0 inset-x-0 h-px w-full bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      <div className="p-8 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-8">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-white/5 border border-white/10 rounded-2xl shadow-inner backdrop-blur-sm">
              <Terminal className="text-emerald-400" size={20} />
            </div>
            <div>
              <span className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest font-semibold flex items-center gap-1">
                <Sparkles size={10} /> Featured Project
              </span>
              <h3 className="text-2xl font-bold mt-1 group-hover:text-emerald-400 transition-colors font-sans text-white">{title}</h3>
            </div>
          </div>
          <div className="flex gap-2 shrink-0">
            <a 
              href={github} 
              target="_blank"
              className="p-3 bg-white/5 border border-white/10 rounded-2xl hover:bg-emerald-500/20 hover:text-emerald-400 transition-all text-zinc-400 backdrop-blur-sm"
              aria-label="View Source on GitHub"
            >
              <Github size={20} />
            </a>
          </div>
        </div>
        
        <p className="text-zinc-400 mb-8 leading-relaxed text-sm lg:text-base font-sans flex-1">
          {description}
        </p>
        
        <div className="space-y-4 mb-8">
          <div className="p-5 bg-black/40 border border-white/5 rounded-2xl backdrop-blur-md relative overflow-hidden group/feature">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover/feature:opacity-100 transition-opacity duration-500" />
            <h4 className="text-[11px] font-mono uppercase tracking-widest text-emerald-400 mb-4 flex items-center gap-2">
              <Layers size={14} /> Key Features
            </h4>
            <ul className="space-y-3">
              {features.map((feature, i) => (
                <li key={i} className="text-sm text-zinc-300 flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 bg-black/40 border border-white/5 rounded-2xl backdrop-blur-md">
              <h4 className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-3">Architected</h4>
              <p className="text-[12px] text-zinc-400 leading-relaxed">{whatIBuilt}</p>
            </div>
            <div className="p-5 bg-black/40 border border-white/5 rounded-2xl backdrop-blur-md">
              <h4 className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-3">Learnings</h4>
              <p className="text-[12px] text-zinc-400 leading-relaxed">{whatILearned}</p>
            </div>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-white/5">
          {stack.map(tech => (
            <span 
              key={tech}
              className="text-[10px] font-mono uppercase tracking-widest px-4 py-1.5 bg-white/5 border border-white/10 text-zinc-300 rounded-xl backdrop-blur-sm"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
      
      {/* Dynamic Hover Glow */}
      <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-emerald-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10 blur-xl"></div>
    </motion.div>
  );
}
