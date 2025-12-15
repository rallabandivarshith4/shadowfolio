"use client";
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-900 via-fuchsia-900 to-pink-900">
      <style jsx global>{`
        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-20px); } }
        @keyframes glow { 0%, 100% { box-shadow: 0 0 20px rgba(99,102,241,0.5); } 50% { box-shadow: 0 0 40px rgba(99,102,241,0.8); } }
        @keyframes slideIn { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-glow { animation: glow 2s ease-in-out infinite; }
        .animate-slide-in { animation: slideIn 0.6s ease-out; }
        html { scroll-behavior: smooth; }
      `}</style>
      <nav className="fixed w-full top-0 z-50 bg-slate-900/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold bg-gradient-to-r from-violet-500 to-fuchsia-500 bg-clip-text text-transparent">Shadowfolio</div>
          <div className="hidden md:flex gap-6 text-white/80">
            <a href="#home" className="hover:text-violet-500 hover:drop-shadow-[0_0_8px_rgba(99,102,241,0.8)] transition-all">Home</a>
            <a href="#features" className="hover:text-violet-500 hover:drop-shadow-[0_0_8px_rgba(99,102,241,0.8)] transition-all">Features</a>
            <a href="#about" className="hover:text-violet-500 hover:drop-shadow-[0_0_8px_rgba(99,102,241,0.8)] transition-all">About</a>
            <a href="#testimonials" className="hover:text-violet-500 hover:drop-shadow-[0_0_8px_rgba(99,102,241,0.8)] transition-all">Testimonials</a>
            <a href="#pricing" className="hover:text-violet-500 hover:drop-shadow-[0_0_8px_rgba(99,102,241,0.8)] transition-all">Pricing</a>
            <a href="#contact" className="hover:text-violet-500 hover:drop-shadow-[0_0_8px_rgba(99,102,241,0.8)] transition-all">Contact</a>
          </div>
          <Link href="/login" className="px-6 py-2 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white font-semibold hover:scale-110 hover:shadow-[0_0_30px_rgba(99,102,241,0.8)] transition-all duration-300">Sign In</Link>
        </div>
      </nav>

      <section id="home" className="pt-32 pb-20 px-6 animate-slide-in relative overflow-hidden min-h-screen flex items-center">
        <div className="absolute inset-0"><img src="https://images.unsplash.com/photo-1762330463863-a6a399beb5ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDAxMzJ8MHwxfHNlYXJjaHw1fHxCdWlsZCUyMGElMjBwb3J0Zm9saW8lMjB3ZWJzaXRlJTIwd2l0aCUyMGRhcmslMjBtb2RlfGVufDB8MHx8fDE3NjU3OTI5Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080" alt="Hero" className="w-full h-full object-cover" /></div>
        <div className="absolute inset-0 bg-gradient-to-b from-violet-900/90 via-violet-900/70 to-violet-900"></div>
        <div className="max-w-7xl mx-auto text-center space-y-8 relative z-10">
          <div className="inline-block px-4 py-2 rounded-full bg-violet-500/20 border border-violet-500/50 text-violet-500 text-sm font-semibold mb-4 animate-float">🚀 Next Generation Platform</div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white animate-slide-in">Shadowfolio</h1>
          <p className="text-xl text-white/70 max-w-3xl mx-auto animate-slide-in">1</p>
          <div className="flex gap-4 justify-center">
            <button className="px-8 py-4 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white font-bold hover:scale-110 hover:shadow-[0_0_40px_rgba(99,102,241,0.8)] transition-all duration-300">Get Started</button>
            <button className="px-8 py-4 rounded-full bg-white/10 border border-white/20 text-white font-bold hover:bg-white/20 hover:border-violet-500 hover:shadow-[0_0_30px_rgba(99,102,241,0.6)] transition-all duration-300">Watch Demo</button>
          </div>
        </div>
      </section>

      <section id="features" className="py-20 px-6 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">Key Features</h2>
          <p className="text-xl text-white/70 text-center mb-16">Discover what makes us different</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-gradient-to-br hover:from-violet-500/20 hover:to-fuchsia-500/20 hover:border-violet-500 hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] transition-all duration-500 hover:scale-105 hover:-translate-y-2">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-2xl mb-4 group-hover:rotate-12 group-hover:scale-110 transition-all duration-500">🚀</div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-violet-500 transition-colors">Dark Mode Mastery</h3>
              <p className="text-white/70 group-hover:text-white/90 transition-colors">This preference has increased demand for websites and apps offering a dark mode option</p>
            </div>

            <div className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-gradient-to-br hover:from-violet-500/20 hover:to-fuchsia-500/20 hover:border-violet-500 hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] transition-all duration-500 hover:scale-105 hover:-translate-y-2">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-2xl mb-4 group-hover:rotate-12 group-hover:scale-110 transition-all duration-500">⚡</div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-violet-500 transition-colors">Portfolio in the Shadows</h3>
              <p className="text-white/70 group-hover:text-white/90 transition-colors">This energy-saving feature is a significant selling point as mobile device usage grows</p>
            </div>

            <div className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-gradient-to-br hover:from-violet-500/20 hover:to-fuchsia-500/20 hover:border-violet-500 hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] transition-all duration-500 hover:scale-105 hover:-translate-y-2">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-2xl mb-4 group-hover:rotate-12 group-hover:scale-110 transition-all duration-500">🎯</div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-violet-500 transition-colors">Light Meets Dark</h3>
              <p className="text-white/70 group-hover:text-white/90 transition-colors">Brand Differentiation: Offering a dark mode option can help differentiate your brand and create a unique user experience</p>
            </div>

            <div className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-gradient-to-br hover:from-violet-500/20 hover:to-fuchsia-500/20 hover:border-violet-500 hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] transition-all duration-500 hover:scale-105 hover:-translate-y-2">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-2xl mb-4 group-hover:rotate-12 group-hover:scale-110 transition-all duration-500">💎</div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-violet-500 transition-colors">Designing in Darkness</h3>
              <p className="text-white/70 group-hover:text-white/90 transition-colors">Earlier in this guide, we outlined the benefits of dark mode together with some potential drawbacks</p>
            </div>

            <div className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-gradient-to-br hover:from-violet-500/20 hover:to-fuchsia-500/20 hover:border-violet-500 hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] transition-all duration-500 hover:scale-105 hover:-translate-y-2">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-2xl mb-4 group-hover:rotate-12 group-hover:scale-110 transition-all duration-500">🔥</div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-violet-500 transition-colors">Toggle to Impress</h3>
              <p className="text-white/70 group-hover:text-white/90 transition-colors">Provide a simple toggle in the settings menu, or directly within the interface, so that users can set their preferences </p>
            </div>

            <div className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-gradient-to-br hover:from-violet-500/20 hover:to-fuchsia-500/20 hover:border-violet-500 hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] transition-all duration-500 hover:scale-105 hover:-translate-y-2">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-2xl mb-4 group-hover:rotate-12 group-hover:scale-110 transition-all duration-500">⭐</div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-violet-500 transition-colors">Dark Mode Revolution</h3>
              <p className="text-white/70 group-hover:text-white/90 transition-colors">First, let’s consider the benefits of dark mode and why it’s become so popular</p>
            </div>

            <div className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-gradient-to-br hover:from-violet-500/20 hover:to-fuchsia-500/20 hover:border-violet-500 hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] transition-all duration-500 hover:scale-105 hover:-translate-y-2">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-2xl mb-4 group-hover:rotate-12 group-hover:scale-110 transition-all duration-500">🎨</div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-violet-500 transition-colors">Shades of Innovation</h3>
              <p className="text-white/70 group-hover:text-white/90 transition-colors">## Why design for dark mode? (The main benefits) [</p>
            </div>

            <div className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-gradient-to-br hover:from-violet-500/20 hover:to-fuchsia-500/20 hover:border-violet-500 hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] transition-all duration-500 hover:scale-105 hover:-translate-y-2">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-2xl mb-4 group-hover:rotate-12 group-hover:scale-110 transition-all duration-500">🌟</div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-violet-500 transition-colors">Stylish Night Mode</h3>
              <p className="text-white/70 group-hover:text-white/90 transition-colors">] When designing for dark mode, it’s important to balance the benefits against the potential drawbacks</p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-white">About Shadowfolio</h2>
            <p className="text-lg text-white/70">1. User Preferences: Many users prefer dark mode for its aesthetics and readability, particularly in low-light environments. This preference has increased demand for websites and apps offering a dark mode option.
2. Battery Efficiency: On certain screens, dark mode can help save battery life by reducing the power needed to display bright pixels. This energy-saving feature is a significant selling point as mobile device usage grows. [...] 1. Enhanced Readability: Dark mode can improve readability</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 rounded-xl bg-white/5 border border-white/10 hover:border-violet-500 hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] transition-all duration-300">
                <div className="text-3xl font-bold text-violet-500">99.9%</div>
                <div className="text-white/70">Uptime</div>
              </div>
              <div className="p-6 rounded-xl bg-white/5 border border-white/10 hover:border-fuchsia-500 hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] transition-all duration-300">
                <div className="text-3xl font-bold text-fuchsia-500">10M+</div>
                <div className="text-white/70">Users</div>
              </div>
            </div>
          </div>
          <div className="h-96 rounded-2xl overflow-hidden border border-white/10 animate-float"><img src="https://images.unsplash.com/photo-1505238680356-667803448bb6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDAxMzJ8MHwxfHNlYXJjaHwxfHxCdWlsZCUyMGElMjBwb3J0Zm9saW8lMjB3ZWJzaXRlJTIwd2l0aCUyMGRhcmslMjBtb2RlfGVufDB8MHx8fDE3NjU3OTI5Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080" alt="About" className="w-full h-full object-cover" /></div>
        </div>
      </section>

      <section id="testimonials" className="py-20 px-6 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">What Our Clients Say</h2>
          <p className="text-xl text-white/70 text-center mb-16">Trusted by thousands worldwide</p>
          <div className="grid md:grid-cols-3 gap-8">
            
            <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-violet-500 hover:shadow-[0_0_40px_rgba(99,102,241,0.6)] transition-all duration-500 hover:scale-105">
              <h3 className="text-xl font-bold text-violet-500 mb-3">Game Changer</h3>
              <div className="flex gap-1 mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-white/80 mb-6 italic">"Absolutely game-changing platform! Increased our productivity by 300%."</p>
              <div className="flex items-center gap-4">
                <img src="https://images.unsplash.com/photo-1613017393480-4886d9e4a3b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDAxMzJ8MHwxfHNlYXJjaHw2fHxCdWlsZCUyMGElMjBwb3J0Zm9saW8lMjB3ZWJzaXRlJTIwd2l0aCUyMGRhcmslMjBtb2RlfGVufDB8MHx8fDE3NjU3OTI5Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080" alt="Sarah Johnson" className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <div className="text-white font-bold">Sarah Johnson</div>
                  <div className="text-white/60 text-sm">CEO at TechCorp</div>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-violet-500 hover:shadow-[0_0_40px_rgba(99,102,241,0.6)] transition-all duration-500 hover:scale-105">
              <h3 className="text-xl font-bold text-violet-500 mb-3">Exceeded Expectations</h3>
              <div className="flex gap-1 mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-white/80 mb-6 italic">"Best investment we made this year. The ROI was immediate."</p>
              <div className="flex items-center gap-4">
                <img src="https://images.unsplash.com/photo-1605380477471-cf051af294bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDAxMzJ8MHwxfHNlYXJjaHw3fHxCdWlsZCUyMGElMjBwb3J0Zm9saW8lMjB3ZWJzaXRlJTIwd2l0aCUyMGRhcmslMjBtb2RlfGVufDB8MHx8fDE3NjU3OTI5Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080" alt="Michael Chen" className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <div className="text-white font-bold">Michael Chen</div>
                  <div className="text-white/60 text-sm">Product Manager</div>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-violet-500 hover:shadow-[0_0_40px_rgba(99,102,241,0.6)] transition-all duration-500 hover:scale-105">
              <h3 className="text-xl font-bold text-violet-500 mb-3">Outstanding Results</h3>
              <div className="flex gap-1 mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-white/80 mb-6 italic">"Intuitive, powerful, and exactly what we needed to scale."</p>
              <div className="flex items-center gap-4">
                <img src="https://images.unsplash.com/photo-1745674684498-1547fd240f5d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDAxMzJ8MHwxfHNlYXJjaHw4fHxCdWlsZCUyMGElMjBwb3J0Zm9saW8lMjB3ZWJzaXRlJTIwd2l0aCUyMGRhcmslMjBtb2RlfGVufDB8MHx8fDE3NjU3OTI5Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080" alt="Emily Rodriguez" className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <div className="text-white font-bold">Emily Rodriguez</div>
                  <div className="text-white/60 text-sm">Startup Founder</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="py-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"><img src="https://images.unsplash.com/photo-1675495666589-94cdafbcfcc8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDAxMzJ8MHwxfHNlYXJjaHw5fHxCdWlsZCUyMGElMjBwb3J0Zm9saW8lMjB3ZWJzaXRlJTIwd2l0aCUyMGRhcmslMjBtb2RlfGVufDB8MHx8fDE3NjU3OTI5Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080" alt="Pricing" className="w-full h-full object-cover" /></div>
        <div className="absolute inset-0 bg-gradient-to-t from-violet-900 via-transparent to-violet-900"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">Simple Pricing</h2>
          <p className="text-xl text-white/70 text-center mb-16">Choose the plan that fits your needs</p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-violet-500 hover:shadow-[0_0_40px_rgba(99,102,241,0.6)] hover:scale-105 transition-all duration-500">
              <h3 className="text-2xl font-bold text-white mb-2">Starter</h3>
              <div className="text-4xl font-bold text-white mb-6">$29<span className="text-lg text-white/60">/mo</span></div>
              <ul className="space-y-3 text-white/70 mb-8">
                <li>✓ 10 Projects</li>
                <li>✓ 100GB Storage</li>
                <li>✓ Email Support</li>
              </ul>
              <button className="w-full py-3 rounded-full bg-white/10 border border-white/20 text-white font-semibold hover:bg-violet-500 hover:border-violet-500 hover:shadow-[0_0_20px_rgba(99,102,241,0.8)] transition-all">Get Started</button>
            </div>
            <div className="p-8 rounded-2xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 border-2 border-violet-500 shadow-[0_0_40px_rgba(99,102,241,0.6)] scale-105 relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white text-sm font-bold animate-glow">POPULAR</div>
              <h3 className="text-2xl font-bold text-white mb-2">Pro</h3>
              <div className="text-4xl font-bold text-white mb-6">$99<span className="text-lg text-white/60">/mo</span></div>
              <ul className="space-y-3 text-white/70 mb-8">
                <li>✓ Unlimited Projects</li>
                <li>✓ 1TB Storage</li>
                <li>✓ Priority Support</li>
              </ul>
              <button className="w-full py-3 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white font-semibold hover:scale-110 hover:shadow-[0_0_30px_rgba(99,102,241,0.9)] transition-all">Get Started</button>
            </div>
            <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-fuchsia-500 hover:shadow-[0_0_40px_rgba(168,85,247,0.6)] hover:scale-105 transition-all duration-500">
              <h3 className="text-2xl font-bold text-white mb-2">Enterprise</h3>
              <div className="text-4xl font-bold text-white mb-6">Custom</div>
              <ul className="space-y-3 text-white/70 mb-8">
                <li>✓ Everything in Pro</li>
                <li>✓ Custom Solutions</li>
                <li>✓ Dedicated Support</li>
              </ul>
              <button className="w-full py-3 rounded-full bg-white/10 border border-white/20 text-white font-semibold hover:bg-fuchsia-500 hover:border-fuchsia-500 hover:shadow-[0_0_20px_rgba(168,85,247,0.8)] transition-all">Contact Sales</button>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 px-6 bg-slate-900/50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">Get In Touch</h2>
          <p className="text-xl text-white/70 text-center mb-12">We'd love to hear from you</p>
          <form className="space-y-6 p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-violet-500 hover:shadow-[0_0_40px_rgba(99,102,241,0.4)] transition-all duration-500">
            <input type="text" placeholder="Name" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/40 outline-none focus:border-violet-500 focus:shadow-[0_0_20px_rgba(99,102,241,0.5)] transition-all" />
            <input type="email" placeholder="Email" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/40 outline-none focus:border-violet-500 focus:shadow-[0_0_20px_rgba(99,102,241,0.5)] transition-all" />
            <textarea rows={6} placeholder="Message" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/40 outline-none focus:border-violet-500 focus:shadow-[0_0_20px_rgba(99,102,241,0.5)] transition-all resize-none"></textarea>
            <button type="submit" className="w-full py-4 rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white font-bold hover:scale-105 hover:shadow-[0_0_40px_rgba(99,102,241,0.8)] transition-all">Send Message</button>
          </form>
        </div>
      </section>

      <footer className="py-12 px-6 bg-slate-900/80 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center text-white/60">
          <p>&copy; 2024 Shadowfolio. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}