import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function BlogPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-32 pb-24 max-w-7xl mx-auto px-6">
        <h1 className="text-5xl font-bold mb-8">Technical Blog</h1>
        <p className="text-zinc-400 text-xl">Insights and lessons from my journey as a Java Developer.</p>
        {/* Blog post list would go here */}
      </div>
      <Footer />
    </main>
  );
}
