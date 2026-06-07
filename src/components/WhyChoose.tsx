import React from "react";
import { Users, BookOpen, Calendar, Compass, ShieldCheck, IndianRupee, Trophy, GraduationCap } from "lucide-react";

export default function WhyChoose() {
  const points = [
    {
      icon: Users,
      title: "Experienced Bureaucratic Faculty",
      desc: "Learn from top administrative educators, ex-RPS officers, and subject scholars who know exactly how to decode the RPSC examiners' mindset.",
      badge: "Expert Mentors"
    },
    {
      icon: BookOpen,
      title: "Highly Updated Study Material",
      desc: "Our study content is rigorously updated. Micro-bullet summaries and structured flowcharts cover Rajasthan's changed 50-district geography flawlessly.",
      badge: "Updated 2026 Model"
    },
    {
      icon: Calendar,
      title: "Daily News & Current Affairs Hub",
      desc: "Sovereign PIB bulletins, Rajasthan Sujas, and prominent newspapers condensed into highly readable direct bullet notes and immediate daily MCQs.",
      badge: "Sujas & PIB Integrated"
    },
    {
      icon: Compass,
      title: "Strict Exam-Oriented Preparation",
      desc: "No unnecessary details. We guide you strictly through the syllabus boundaries so that every minute of study converts into state exam marks.",
      badge: "Curated Strategy"
    },
    {
      icon: Trophy,
      title: "Regular Subjective & OMR Mock Tests",
      desc: "Attempt mock tests that simulate exact exam conditions. RAS aspirants receive direct personal audio evaluation on their subjective Answer Copies.",
      badge: "OMR & Mains Evaluation"
    },
    {
      icon: IndianRupee,
      title: "Uncompromisingly Affordable Pricing",
      desc: "Premium education should be accessible to all. Best-in-class coaching at 1/10th of offline pricing. No hidden fees or recurring subscriptions.",
      badge: "Bharat Access Project"
    }
  ];

  return (
    <section id="why-choose" className="relative py-20 bg-[#F8FAFC] border-b border-slate-200/65 overflow-hidden">
      {/* Background radial effects */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-blue-500/5 rounded-full filter blur-[100px]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25">
            <ShieldCheck className="h-4 w-4 text-[#F59E0B]" />
            <span className="text-xs font-mono font-bold tracking-wider text-[#0F172A] uppercase">
              The Genius Path Edge
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight text-[#0F172A]">
            Why Hundreds of Toppers Swear By <br />
            <span className="gold-gradient-text uppercase font-black">Genius Path</span>
          </h2>
          <p className="text-sm sm:text-base text-[#1E293B] font-light leading-relaxed">
            Unlike traditional offline centers or generic educational apps, we focus strictly on Rajasthan's highly specialized testing patterns with dedicated interactive technology.
          </p>
        </div>

        {/* 3x2 Grid for Modern Card Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {points.map((pt, idx) => {
            const Icon = pt.icon;
            return (
              <div
                key={idx}
                className="relative rounded-2xl bg-white border border-slate-200/80 hover:border-[#F59E0B]/70 p-6 sm:p-8 transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/5 group flex flex-col justify-between"
              >
                {/* Micro corner tag */}
                <div className="absolute top-4 right-4 px-2 py-0.5 rounded bg-slate-50 border border-slate-200 text-[10px] font-mono text-[#1E293B]/70">
                  {pt.badge}
                </div>

                <div className="space-y-4">
                  {/* Icon Frame */}
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-slate-55 border border-slate-200 text-[#F59E0B] group-hover:bg-[#F59E0B] group-hover:text-slate-950 shadow-md transition-all duration-300">
                    <Icon className="h-6 w-6 stroke-[1.8]" />
                  </div>

                  <h3 className="text-lg sm:text-xl font-display font-bold text-[#0F172A] group-hover:text-[#F59E0B] transition-colors">
                    {pt.title}
                  </h3>
                  
                  <p className="text-xs sm:text-sm text-[#1E293B]/80 font-sans leading-relaxed">
                    {pt.desc}
                  </p>
                </div>

                {/* Subtle bottom detail */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-[11px] text-slate-500 font-mono">
                  <GraduationCap className="h-3.5 w-3.5 text-[#F59E0B]/70" />
                  <span>Verified Topper's Choice Method</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
