"use client";

import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-8 relative border-t border-white/5 bg-[#030303] overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
        <p className="text-zinc-500 text-sm font-sans flex items-center gap-2">
          Architected with <span className="text-emerald-500">Precision</span> & <span className="text-cyan-500">Passion</span>
        </p>
        <div className="flex items-center gap-6">
          <p className="text-zinc-500 text-sm font-sans">
            © {new Date().getFullYear()} Boopathi V.
          </p>
          <button 
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="p-3 glass rounded-xl hover:bg-emerald-500/10 hover:border-emerald-500/50 hover:text-emerald-400 transition-all duration-300 group shadow-lg"
          >
            <ArrowUp size={16} className="group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
