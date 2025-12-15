"use client";
import Link from 'next/link';

export default function Services() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-900 via-fuchsia-900 to-pink-900">
      <nav className="fixed w-full top-0 z-50 bg-slate-900/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-violet-500 to-fuchsia-500 bg-clip-text text-transparent">Shadowfolio</Link>
          <Link href="/" className="text-white/80 hover:text-white">Home</Link>
        </div>
      </nav>
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold text-white mb-16 text-center">Our Services</h1>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-8 rounded-xl bg-white/5 border border-white/10 hover:border-violet-500/50 transition group">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-all">📊</div>
              <h3 className="text-2xl font-bold text-white mb-4">Dark Mode Mastery</h3>
              <p className="text-white/70">This preference has increased demand for websites and apps offering a dark mode option</p>
            </div>
<div className="p-8 rounded-xl bg-white/5 border border-white/10 hover:border-violet-500/50 transition group">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-all">🔧</div>
              <h3 className="text-2xl font-bold text-white mb-4">Portfolio in the Shadows</h3>
              <p className="text-white/70">This energy-saving feature is a significant selling point as mobile device usage grows</p>
            </div>
<div className="p-8 rounded-xl bg-white/5 border border-white/10 hover:border-violet-500/50 transition group">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-all">💻</div>
              <h3 className="text-2xl font-bold text-white mb-4">Light Meets Dark</h3>
              <p className="text-white/70">Brand Differentiation: Offering a dark mode option can help differentiate your brand and create a un</p>
            </div>
<div className="p-8 rounded-xl bg-white/5 border border-white/10 hover:border-violet-500/50 transition group">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-all">🛡️</div>
              <h3 className="text-2xl font-bold text-white mb-4">Designing in Darkness</h3>
              <p className="text-white/70">Earlier in this guide, we outlined the benefits of dark mode together with some potential drawbacks</p>
            </div>
<div className="p-8 rounded-xl bg-white/5 border border-white/10 hover:border-violet-500/50 transition group">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-all">🌐</div>
              <h3 className="text-2xl font-bold text-white mb-4">Toggle to Impress</h3>
              <p className="text-white/70">Provide a simple toggle in the settings menu, or directly within the interface, so that users can se</p>
            </div>
<div className="p-8 rounded-xl bg-white/5 border border-white/10 hover:border-violet-500/50 transition group">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-all">💡</div>
              <h3 className="text-2xl font-bold text-white mb-4">Dark Mode Revolution</h3>
              <p className="text-white/70">First, let’s consider the benefits of dark mode and why it’s become so popular</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
