import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-32 pb-24 max-w-7xl mx-auto px-6">
        <h1 className="text-5xl font-bold mb-8">Get in Touch</h1>
        <p className="text-zinc-400 text-xl">I'm always open to new opportunities and collaborations.</p>
        {/* Contact form would go here */}
      </div>
      <Footer />
    </main>
  );
}
