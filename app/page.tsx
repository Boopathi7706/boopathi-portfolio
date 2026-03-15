"use client";

import React from 'react';
import { motion } from 'motion/react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Skills from '@/components/Skills';
import ProjectCard from '@/components/ProjectCard';
import Experience from '@/components/Experience';
import Footer from '@/components/Footer';
import { Github, BookOpen, User, Sparkles, Terminal, Mail, Linkedin, ArrowRight } from 'lucide-react';

const projects = [
  {
    title: "StreakFlow Habit Tracker",
    description: "A habit tracking application designed to help users build consistency, monitor progress, and maintain daily streaks through a simple and structured interface.",
    stack: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Boopathi7706/streakflow-habit-tracker",
    features: ["Manage habits", "Follow daily progress", "Maintain daily streaks"],
    whatIBuilt: "I worked on building a habit tracking interface that allows users to manage habits, follow daily progress, and stay consistent through a clear and user-friendly design.",
    whatILearned: "Frontend structuring, user-focused design, organizing interactive features, and building applications around daily use cases."
  },
  {
    title: "Todo List Java",
    description: "A Java-based task management application built to help users organize daily tasks, manage priorities, and improve productivity through a structured workflow.",
    stack: ["Java"],
    github: "https://github.com/Boopathi7706/todo-list-java",
    features: ["Create and update tasks", "Organize daily tasks", "Manage priorities"],
    whatIBuilt: "I developed the core task management logic for creating, updating, and organizing tasks in a structured Java application with a focus on clean flow and usability.",
    whatILearned: "Object-oriented programming, application flow design, modular thinking, and building practical Java-based solutions."
  },
  {
    title: "Student Management System Java",
    description: "A Java application developed to manage student records, organize academic details, and perform basic operations such as adding, updating, and viewing student information.",
    stack: ["Java"],
    github: "https://github.com/Boopathi7706/student-management-system-java",
    features: ["Manage student records", "Organize academic details", "Add, update, and view info"],
    whatIBuilt: "I built modules for handling student data, organizing records, and managing basic operations in a structured Java application.",
    whatILearned: "Core Java programming, object-oriented design, record management logic, and structuring beginner-friendly management systems."
  }
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />

      {/* About Section */}
      <section id="about" className="py-32 relative overflow-hidden bg-[#0a0a0a]">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-6">
              <User size={14} />
              <span>About Me</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-8 font-sans text-white">
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Me</span>
            </h2>
            <div className="space-y-6 text-zinc-300 text-lg md:text-xl leading-relaxed font-sans max-w-3xl mx-auto backdrop-blur-sm p-8 rounded-3xl border border-white/5 bg-white/[0.02] shadow-2xl">
              <p>
                I’m Boopathi V, an engineering student with a strong interest in Java development and software engineering.
                I enjoy building practical applications, understanding how software systems work internally,
                and improving my problem-solving skills through continuous practice.
              </p>
              <p>
                My current focus is on backend development, data structures and algorithms, SQL, and writing
                clean, maintainable code. I am also exploring system design and software architecture to
                become a stronger developer.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Skills />

      {/* Projects Section */}
      <section id="projects" className="py-32 bg-[#030303] relative">
        <div className="absolute top-0 inset-x-0 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
        <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none -translate-x-1/2 -translate-y-1/2"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-6">
                  <Sparkles size={14} />
                  <span>Projects</span>
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 font-sans text-white">
                  Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">Projects</span>
                </h2>
                <p className="text-zinc-400 text-lg leading-relaxed">
                  A selection of academic and personal projects that helped me improve my skills in Java,
                  mobile app development, backend fundamentals, and software design.
                </p>
              </motion.div>
            </div>
            
            <a
              href="https://github.com/Boopathi7706"
              target="_blank"
              className="flex items-center gap-2 px-6 py-3.5 glass rounded-xl hover:bg-white/5 transition-all text-sm font-bold text-white shadow-lg border-white/10 group"
            >
              <Github size={18} />
              View GitHub Profile
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform opacity-50" />
            </a>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
            {projects.map((project, i) => (
              <ProjectCard key={i} {...project} />
            ))}
          </div>
        </div>
      </section>



      <Experience />

      {/* Contact Section */}
      <section id="contact" className="py-32 relative bg-[#0a0a0a] overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[800px] h-[400px] bg-emerald-500/10 rounded-[100%] blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-6">
                <Mail size={14} />
                <span>Contact</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-8 font-sans text-white">
                Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Touch</span>
              </h2>
              <p className="text-zinc-400 text-lg md:text-xl mb-16 font-sans leading-relaxed">
                I’m open to internship opportunities, project collaborations, and learning-focused
                software engineering discussions. Feel free to connect with me through GitHub, LinkedIn, or email.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
              {[
                { icon: <Mail className="w-8 h-8 text-emerald-400 mb-6 group-hover:scale-110 transition-transform duration-500" />, title: "Email", desc: "boopathiv1409@gmail.com", href: "mailto:boopathiv1409@gmail.com" },
                { icon: <Github className="w-8 h-8 text-emerald-400 mb-6 group-hover:scale-110 transition-transform duration-500" />, title: "GitHub", desc: "View Repositories", href: "https://github.com/Boopathi7706" },
                { icon: <Linkedin className="w-8 h-8 text-emerald-400 mb-6 group-hover:scale-110 transition-transform duration-500" />, title: "LinkedIn", desc: "Professional Network", href: "https://www.linkedin.com/in/boopathi-v-1409-v/" },
              ].map((item, idx) => (
                <motion.a 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  href={item.href} 
                  target={item.title === 'Email' ? undefined : "_blank"}
                  className="p-10 glass border border-white/5 rounded-3xl hover:border-emerald-500/40 hover:bg-white/[0.03] transition-all duration-500 group flex flex-col items-center justify-center shadow-lg"
                >
                  {item.icon}
                  <h3 className="font-bold text-xl mb-2 text-white">{item.title}</h3>
                  <p className="text-sm text-zinc-400">{item.desc}</p>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
