"use client";
import Link from 'next/link';

export default function Blog() {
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
          <h1 className="text-5xl font-bold text-white mb-16 text-center">Blog</h1>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-6 rounded-xl bg-white/5 border border-white/10 hover:border-violet-500/50 transition">
              <div className="h-48 rounded-lg overflow-hidden mb-4"><img src="https://images.unsplash.com/photo-1555209183-8facf96a4349?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDAxMzJ8MHwxfHNlYXJjaHwyfHxCdWlsZCUyMGElMjBwb3J0Zm9saW8lMjB3ZWJzaXRlJTIwd2l0aCUyMGRhcmslMjBtb2RlfGVufDB8MHx8fDE3NjU3OTI5Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080" alt="Blog" className="w-full h-full object-cover" /></div>
              <h3 className="text-xl font-bold text-white mb-2">Getting Started Guide</h3>
              <p className="text-white/70 mb-4">Learn how to get started with Shadowfolio</p>
              <Link href="#" className="text-violet-500 hover:text-white">Read more →</Link>
            </div>
            <div className="p-6 rounded-xl bg-white/5 border border-white/10 hover:border-violet-500/50 transition">
              <div className="h-48 rounded-lg overflow-hidden mb-4"><img src="https://images.unsplash.com/photo-1601043057176-b67dea731473?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDAxMzJ8MHwxfHNlYXJjaHwzfHxCdWlsZCUyMGElMjBwb3J0Zm9saW8lMjB3ZWJzaXRlJTIwd2l0aCUyMGRhcmslMjBtb2RlfGVufDB8MHx8fDE3NjU3OTI5Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080" alt="Blog" className="w-full h-full object-cover" /></div>
              <h3 className="text-xl font-bold text-white mb-2">Best Practices</h3>
              <p className="text-white/70 mb-4">Tips and tricks for maximum productivity</p>
              <Link href="#" className="text-violet-500 hover:text-white">Read more →</Link>
            </div>
            <div className="p-6 rounded-xl bg-white/5 border border-white/10 hover:border-violet-500/50 transition">
              <div className="h-48 rounded-lg overflow-hidden mb-4"><img src="https://images.unsplash.com/photo-1649451844813-3130d6f42f8a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDAxMzJ8MHwxfHNlYXJjaHw0fHxCdWlsZCUyMGElMjBwb3J0Zm9saW8lMjB3ZWJzaXRlJTIwd2l0aCUyMGRhcmslMjBtb2RlfGVufDB8MHx8fDE3NjU3OTI5Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080" alt="Blog" className="w-full h-full object-cover" /></div>
              <h3 className="text-xl font-bold text-white mb-2">Case Studies</h3>
              <p className="text-white/70 mb-4">Success stories from our customers</p>
              <Link href="#" className="text-violet-500 hover:text-white">Read more →</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
