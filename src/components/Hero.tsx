import React from "react";
import { Play, Flame, ArrowRight, Video, FileText, ClipboardCheck, Globe, Map, Sparkles, BookOpen } from "lucide-react";

interface HeroProps {
  onJoinNow: () => void;
  onWatchDemo: () => void;
}

export default function Hero({ onJoinNow, onWatchDemo }: HeroProps) {
  const highlights = [
    { icon: Video, label: "Live Classes", desc: "Interactive dual-way lectures", color: "text-blue-400 bg-blue-500/10 border-blue-500/20" },
    { icon: FileText, label: "Premium Notes", desc: "Syllabus-focused analytical content", color: "text-teal-400 bg-teal-500/10 border-teal-500/20" },
    { icon: ClipboardCheck, label: "Test Series", desc: "OMR style & Mains writing reviews", color: "text-amber-400 bg-amber-500/10 border-amber-500/20" },
    { icon: Globe, label: "Daily Current Affairs", desc: "Rajasthan, PIB, India news summaries", color: "text-purple-400 bg-purple-500/10 border-purple-500/20" },
    { icon: Map, label: "Rajasthan Special", desc: "Comprehensive Culture, History, Map series", color: "text-rose-400 bg-rose-500/10 border-rose-500/20" },
  ];

  return (
    <section id="home" className="relative relative-box overflow-hidden bg-[#0F172A] pt-20 pb-24 md:pt-28 md:pb-36 border-b border-indigo-950">
      {/* Background radial glow */}
      <div className="absolute top-0 left-1/4 -translate-y-1/2 w-96 h-96 bg-[#F59E0B]/10 rounded-full filter blur-[120px]"></div>
      <div className="absolute bottom-0 right-1/4 translate-y-1/3 w-[500px] h-[500px] bg-blue-600/10 rounded-full filter blur-[150px]"></div>

      {/* Floating vector decorations to evoke high-tech premium aesthetics */}
      <div className="absolute top-[10%] right-[5%] text-slate-800 pointer-events-none hidden lg:block select-none">
        <svg width="220" height="220" viewBox="0 0 220 220" fill="none" opacity="0.15" className="animate-spin-slow">
          <circle cx="110" cy="110" r="100" stroke="currentColor" strokeWidth="1" strokeDasharray="6 6" />
          <circle cx="110" cy="110" r="70" stroke="currentColor" strokeWidth="1" />
          <line x1="110" y1="0" x2="110" y2="220" stroke="currentColor" strokeWidth="0.5" />
          <line x1="0" y1="110" x2="220" y2="110" stroke="currentColor" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="absolute bottom-10 left-[4%] text-slate-800 pointer-events-none hidden lg:block select-none">
        <svg width="150" height="150" viewBox="0 0 150 150" fill="none" opacity="0.12">
          <path d="M10,10 H140 V140 H10 Z" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
          <path d="M10,10 L140,140" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="75" cy="75" r="40" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Main Hero texts */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            {/* Status Batch */}
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 shadow-inner">
              <span className="flex h-2 w-2 rounded-full bg-amber-500 animate-pulse"></span>
              <span className="text-xs font-mono font-medium text-slate-300">
                ⭐ Rajasthan Exam Preparation Gold Standard
              </span>
              <Sparkles className="h-3 w-3 text-amber-400 animate-bounce" />
            </div>

            {/* Title & Brand Tagline */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight text-white leading-none">
                Crack <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-[#F59E0B] to-amber-600 font-extrabold">RPSC & RSMSSB</span> <br />
                With Absolute Confidence
              </h1>
              <p className="text-lg sm:text-xl font-sans font-medium text-[#F59E0B] tracking-wide font-display">
                GENIUS PATH — &ldquo;Your Genius, Our Path&rdquo;
              </p>
              
              {/* Ceramic Academy Highlight Badges */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 py-1">
                <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-950/40 border border-[#F59E0B]/15 text-xs text-slate-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]"></span>
                  <span className="font-mono font-medium">Lifetime Validity</span>
                </span>
                <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-950/40 border border-[#F59E0B]/15 text-xs text-slate-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]"></span>
                  <span className="font-mono font-medium">Updated Notes</span>
                </span>
                <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-950/40 border border-[#F59E0B]/15 text-xs text-slate-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]"></span>
                  <span className="font-mono font-medium">Practice Questions</span>
                </span>
              </div>

              <p className="text-base sm:text-lg font-sans text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
                Success comes through the right strategy, expert guidance, and consistent practice. Learn from Rajasthan's finest administrative minds with highly cataloged syllabus structures.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                id="hero-cta-join"
                onClick={onJoinNow}
                className="w-full sm:w-auto px-8 py-4 rounded-xl text-slate-950 font-display font-bold text-base bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-500 hover:to-amber-700 transition-all duration-300 shadow-xl shadow-amber-500/10 cursor-pointer flex items-center justify-center gap-2 hover:-translate-y-0.5"
              >
                <span>Join Now &amp; Access Free Test</span>
                <ArrowRight className="h-4.5 w-4.5 stroke-[2.5]" />
              </button>

              <button
                id="hero-cta-demo"
                onClick={onWatchDemo}
                className="w-full sm:w-auto px-7 py-4 rounded-xl text-white font-display font-semibold text-base bg-slate-900/60 border border-slate-800 hover:bg-slate-900 hover:border-slate-700 hover:text-amber-400 transition-all duration-300 cursor-pointer flex items-center justify-center gap-2"
              >
                <div className="flex items-center justify-center w-6 h-6 rounded-full bg-amber-500/25 text-amber-500">
                  <Play className="h-3 w-3 fill-amber-500 stroke-amber-500" />
                </div>
                <span>Watch Free Demo Class</span>
              </button>
            </div>

            {/* Quick trust metrics */}
            <div className="pt-6 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0 border-t border-slate-900">
              <div>
                <p className="text-2xl font-display font-extrabold text-white">10K+</p>
                <p className="text-xs text-slate-500 font-mono">SELECTIONS</p>
              </div>
              <div className="border-x border-slate-900 px-4">
                <p className="text-2xl font-display font-extrabold text-amber-500">200+</p>
                <p className="text-xs text-slate-500 font-mono">MOCK PAPERS</p>
              </div>
              <div>
                <p className="text-2xl font-display font-extrabold text-white">1:1</p>
                <p className="text-xs text-slate-500 font-mono">MENTOR PANEL</p>
              </div>
            </div>
          </div>

          {/* Right Floating Video Presentation/Card Mockups */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Decorative behind glow element */}
              <div className="absolute -inset-1 bg-gradient-to-tr from-amber-500 to-blue-600 rounded-3xl blur opacity-25"></div>
              
              {/* Premium Device Card */}
              <div className="relative rounded-3xl bg-slate-900 border border-slate-800/80 p-5 shadow-2xl overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/10 rounded-full filter blur-xl"></div>
                
                {/* Header tag */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-800/80 mb-4 text-xs font-mono">
                  <span className="text-slate-400">🔥 CURRENT BATCH: LIVE NOW</span>
                  <span className="text-amber-500 flex items-center gap-1 font-bold">
                    <Flame className="w-3.5 h-3.5 animate-bounce fill-amber-500" />
                    942 Students Online
                  </span>
                </div>

                {/* Simulated Screen */}
                <div className="relative aspect-video bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden group/video">
                  <img 
                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=640" 
                    alt="Rajasthan Integration Class" 
                    className="w-full h-full object-cover opacity-60 group-hover/video:scale-105 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-slate-950/40 flex items-center justify-center">
                    <button 
                      id="hero-play-center"
                      onClick={onWatchDemo}
                      className="w-14 h-14 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center cursor-pointer shadow-lg shadow-amber-500/30 group-hover/video:scale-110 transition duration-300"
                    >
                      <Play className="w-6 h-6 fill-slate-950 stroke-[2.5]" />
                    </button>
                  </div>
                  
                  {/* Floating topic subtray */}
                  <div className="absolute bottom-2 left-2 bg-slate-950/80 backdrop-blur border border-slate-850 px-2 py-1.5 rounded-lg">
                    <p className="text-[10px] font-mono text-amber-400">Class Topic</p>
                    <p className="text-xs text-white font-bold font-sans">Rajasthan's Integration (Stage 1-7)</p>
                  </div>
                </div>

                {/* Sub Features Bullet Grid */}
                <div className="mt-5 space-y-3.5">
                  <p className="text-xs font-semibold text-slate-400 font-mono">PLATFORM CAPABILITIES</p>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center space-x-2 p-2 bg-slate-950/50 border border-slate-850 rounded-lg">
                      <div className="w-1.5 h-1.5 bg-amber-500 rounded-full"></div>
                      <span className="text-slate-300 font-sans">Structured PDFs</span>
                    </div>
                    <div className="flex items-center space-x-2 p-2 bg-slate-950/50 border border-slate-850 rounded-lg">
                      <div className="w-1.5 h-1.5 bg-amber-500 rounded-full"></div>
                      <span className="text-slate-300 font-sans">Mains Answer Copy Review</span>
                    </div>
                    <div className="flex items-center space-x-2 p-2 bg-slate-950/50 border border-slate-850 rounded-lg">
                      <div className="w-1.5 h-1.5 bg-amber-500 rounded-full"></div>
                      <span className="text-slate-300 font-sans">OMR Standard Analysis</span>
                    </div>
                    <div className="flex items-center space-x-2 p-2 bg-slate-950/50 border border-slate-850 rounded-lg">
                      <div className="w-1.5 h-1.5 bg-amber-500 rounded-full"></div>
                      <span className="text-slate-300 font-sans">Bilingual (Hindi/Eng)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature grid display with beautiful custom color parameters */}
        <div className="mt-20">
          <p className="text-center text-xs font-mono font-bold tracking-widest text-slate-500 uppercase mb-8">
            🥇 OUR COMPLETE INSTRUCTIONAL ECOSYSTEM
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
            {highlights.map((hl, idx) => {
              const Icon = hl.icon;
              return (
                <div
                  key={idx}
                  className="flex flex-col p-4 sm:p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 hover:border-amber-500/40 transition-all duration-300 hover:bg-slate-900/60 shadow-xl group hover:-translate-y-1"
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center border mb-4 shadow-md transition-transform group-hover:scale-110 ${hl.color}`}>
                    <Icon className="h-5 w-5 stroke-[2]" />
                  </div>
                  <h3 className="text-sm sm:text-base font-display font-semibold text-white group-hover:text-amber-400 transition-colors">
                    {hl.label}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-slate-400 mt-1.5 leading-relaxed">
                    {hl.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
