import React from "react";
import { Award, Compass, Heart, Globe, Play, Sparkles, CheckCircle2, ChevronRight, BookOpen } from "lucide-react";

export default function PageAboutUs() {

  const milestones = [
    { year: "Expertise", title: "6 Years of Professional Experience", desc: "Genius Path is founded on six years of dedicated pedagogical mastery, bringing a verified scientific approach to RPSC and RSMSSB examination cycles." },
    { year: "The Edge", title: "Government Selected Pedagogy", desc: "Our core faculty consists of government-selected specialists with deep mastery over state exam patterns and assessment blueprints." },
    { year: "The Mission", title: "Bridging the Rural Gap", desc: "Empowering aspirants in rural Barmer, Jaisalmer, Pali, and Mewar with top-tier coaching that was previously only available in costly Tonk hub." },
    { year: "The Result", title: "Verified RPSC Success", desc: "Our proven strategies have consistently helped students secure elite ranks, including SDM and DYSP positions in recent recruitment list." }
  ];

  return (
    <div className="bg-[#FAFBFD] min-h-screen pb-20">

      {/* HEADER SPECS - Royal Blue Gradient */}
      <section className="bg-gradient-to-r from-blue-805 via-[#1E40AF] to-blue-700 py-16 px-4 md:px-8 text-white text-center relative rounded-b-[2rem] shadow-md border-b-0">
        <div className="absolute top-0 right-10 w-90 h-90 bg-white/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 border border-white/20 rounded text-xs text-white font-mono tracking-widest uppercase font-bold">
            <Sparkles className="h-4 w-4 text-amber-300 animate-pulse" /> The Expert Collective
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight text-white">
            Our Mission, Vision & <span className="text-[#F59E0B]">Expert Roots</span>
          </h1>
          <p className="text-blue-100 text-xs sm:text-sm md:text-base max-w-2xl mx-auto font-medium">
            Genius Path is a specialized academy built on 6 years of experience and led by Government Selected teachers dedicated to bringing elite RPSC & RSMSSB Exams coaching to every village of Rajasthan.
          </p>
        </div>
      </section>

      {/* CORE STATEMENTS */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 grid grid-cols-1 md:grid-cols-2 gap-8 -mt-8 relative z-20">
        <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-lg space-y-4">
          <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center border border-blue-100">
            <Compass className="h-5 w-5 text-[#1E40AF]" />
          </div>
          <h3 className="font-extrabold text-slate-900 text-lg sm:text-xl font-sans">Our Mission Statement</h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans font-medium">
            To provide high-quality, scientifically-structured, and genuinely affordable exam coaching to every single aspirant across Rajasthan. We believe that geographical, language, or financial limitations should never prevent an eager student from serving their state.
          </p>
        </div>

        <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-lg space-y-4">
          <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center border border-amber-100">
            <Globe className="h-5 w-5 text-[#F59E0B]" />
          </div>
          <h3 className="font-extrabold text-slate-900 text-lg sm:text-xl font-sans">Our Vision Statement</h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans font-medium">
            To build a digital-first, state-integrated hybrid ecosystem where students can access real-time mock evaluation databases, attend physical classrooms synchronously, and evaluate standard descriptive answers with verified state blueprints.
          </p>
        </div>
      </section>

      {/* TIMELINE PATH */}
      <section className="max-w-5xl mx-auto px-4 md:px-8 py-12">
        <div className="space-y-4 mb-12 text-center">
          <h2 className="text-xs font-mono font-bold tracking-widest text-[#1E40AF] uppercase">History Chronicle</h2>
          <h3 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">Our Journey of Excellence</h3>
          <div className="h-1 bg-gradient-to-r from-blue-500 to-[#1E40AF] w-16 mx-auto" />
        </div>

        <div className="space-y-8 relative before:absolute before:inset-0 before:left-4 sm:before:left-1/2 before:w-0.5 before:bg-slate-250/70 pb-4">
          {milestones.map((mil, idx) => (
            <div key={idx} className="relative flex flex-col sm:flex-row items-start sm:items-center pl-10 sm:pl-0 gap-6">
              {/* Year dot badge - White & Blue */}
              <div className="absolute top-2 sm:top-1/2 left-0 sm:left-1/2 -translate-x-2 sm:-translate-x-1/2 w-8 h-8 rounded-full bg-white border-2 border-[#1E40AF] flex items-center justify-center font-mono text-xs text-[#1E40AF] font-black z-10 shrink-0 shadow-sm">
                ★
              </div>

              {/* Offset panels */}
              <div className={`w-full sm:w-1/2 space-y-2 ${idx % 2 === 0 ? "sm:pr-12 sm:text-right" : "sm:pl-12 sm:order-2"}`}>
                <h4 className="font-extrabold text-[#11234E] text-sm sm:text-base leading-tight font-sans">
                  {mil.year}: {mil.title}
                </h4>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans font-semibold">
                  {mil.desc}
                </p>
              </div>

              <div className="hidden sm:block w-1/2" />
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
