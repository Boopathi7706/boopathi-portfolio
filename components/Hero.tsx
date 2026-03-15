"use client";

import React from 'react';
import { motion } from 'motion/react';
import { Github, Linkedin, ArrowRight, Terminal, Mail } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-[#0a0a0a]">
      {/* Glowing Orbs */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/20 rounded-full blur-[120px] pointer-events-none" 
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.5, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[150px] pointer-events-none" 
      />

      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center justify-center"
        >
          {/* Availability Badge */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mb-8 inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-emerald-500/30 text-emerald-400 text-xs font-semibold shadow-[0_0_20px_rgba(16,185,129,0.15)]"
          >
            <Terminal size={12} className="text-emerald-500" />
            <span>Java Developer | Aspiring Backend Engineer</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white font-sans tracking-tight mb-6 leading-tight">
            Boopathi V
          </h1>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-8 font-sans text-white/90 leading-tight">
            Building Clean Java Applications <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 glow-text drop-shadow-sm">and Practical Software Projects</span>
          </h2>

          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-sans font-medium">
            I am an engineering student focused on Java development, backend fundamentals,
            problem solving, and building practical software projects. I am currently improving my skills
            in data structures, SQL, REST APIs, and system design.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 w-full max-w-2xl mx-auto">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#projects"
              className="w-full sm:w-auto px-8 py-4 bg-emerald-500 text-zinc-950 font-bold rounded-2xl hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 group shadow-[0_0_40px_rgba(16,185,129,0.3)] hover:shadow-[0_0_60px_rgba(16,185,129,0.5)]"
            >
              View Projects
              <ArrowRight size={18} className="group-hover:translate-x-1.5 transition-transform" />
            </motion.a>

            <div className="flex gap-4 w-full sm:w-auto justify-center">
              <motion.a
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                href="https://github.com/Boopathi7706"
                target="_blank"
                className="w-14 h-14 flex items-center justify-center glass rounded-2xl hover:border-emerald-500/50 hover:bg-emerald-500/10 transition-all text-zinc-300 hover:text-emerald-400"
                aria-label="GitHub"
              >
                <Github size={22} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                href="https://www.linkedin.com/in/boopathi-v-1409-v/"
                target="_blank"
                className="w-14 h-14 flex items-center justify-center glass rounded-2xl hover:border-emerald-500/50 hover:bg-emerald-500/10 transition-all text-zinc-300 hover:text-emerald-400"
                aria-label="LinkedIn"
              >
                <Linkedin size={22} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                className="w-14 h-14 flex items-center justify-center glass rounded-2xl hover:border-emerald-500/50 hover:bg-emerald-500/10 transition-all text-zinc-300 hover:text-emerald-400"
                aria-label="Contact"
              >
                <Mail size={22} />
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative Bottom Line */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent"></div>
    </section>
  );
}
