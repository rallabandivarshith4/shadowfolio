"use client";
import Link from 'next/link';

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-900 via-fuchsia-900 to-pink-900">
      <nav className="fixed w-full top-0 z-50 bg-slate-900/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-violet-500 to-fuchsia-500 bg-clip-text text-transparent">Shadowfolio</Link>
          <Link href="/" className="text-white/80 hover:text-white">Home</Link>
        </div>
      </nav>
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-white mb-8 text-center">About Us</h1>
          <div className="mb-8 rounded-2xl overflow-hidden h-64"><img src="https://images.unsplash.com/photo-1729710877242-6305c22c18b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDAxMzJ8MHwxfHNlYXJjaHwxMHx8QnVpbGQlMjBhJTIwcG9ydGZvbGlvJTIwd2Vic2l0ZSUyMHdpdGglMjBkYXJrJTIwbW9kZXxlbnwwfDB8fHwxNzY1NzkyOTc5fDA&ixlib=rb-4.1.0&q=80&w=1080" alt="About" className="w-full h-full object-cover" /></div>
          <p className="text-xl text-white/70 mb-12">1. User Preferences: Many users prefer dark mode for its aesthetics and readability, particularly in low-light environments. This preference has increased demand for websites and apps offering a dark mode option.
2. Battery Efficiency: On certain screens, dark mode can help save battery life by reducing the power needed to display bright pixels. This energy-saving feature is a significant selling point as mobile device usage grows. [...] 1. Enhanced Readability: Dark mode can improve readability, especially for users with visual impairments or sensitivity to bright light. By providing a higher</p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-white/5 border border-white/10 text-center">
              <div className="text-4xl font-bold text-violet-500">10M+</div>
              <div className="text-white/70">Users</div>
            </div>
            <div className="p-6 rounded-xl bg-white/5 border border-white/10 text-center">
              <div className="text-4xl font-bold text-fuchsia-500">99.9%</div>
              <div className="text-white/70">Uptime</div>
            </div>
            <div className="p-6 rounded-xl bg-white/5 border border-white/10 text-center">
              <div className="text-4xl font-bold text-violet-500">24/7</div>
              <div className="text-white/70">Support</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
