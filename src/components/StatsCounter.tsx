import React from "react";
import { Users, Award, BookOpen, Smile, ShieldCheck } from "lucide-react";

export default function StatsCounter() {
  const stats = [
    {
      icon: Users,
      value: "10,000+",
      label: "Enrolled Students",
      desc: "Preparing actively via digital and offline hybrid schedules"
    },
    {
      icon: BookOpen,
      value: "500+",
      label: "Master Lectures",
      desc: "Syllabus-structured video concepts with bilingual support"
    },
    {
      icon: Award,
      value: "200+",
      label: "Curated Mock Exams",
      desc: "Simulating identical state testing standards & rankings"
    },
    {
      icon: Smile,
      value: "95%",
      label: "Success Satisfaction",
      desc: "Average rating reported by selected state toppers"
    }
  ];

  return (
    <section className="relative py-16 bg-[#F8FAFC] border-b border-slate-200/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-center">
          {stats.map((st, idx) => {
            const Icon = st.icon;
            return (
              <div 
                key={idx} 
                className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/80 flex flex-col justify-between items-center group hover:border-[#F59E0B]/50 hover:shadow-md transition-all duration-300 pointer-events-none"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-[#F59E0B] flex items-center justify-center mb-4 border border-amber-500/15 group-hover:bg-[#0F172A] group-hover:text-[#F59E0B] transition duration-300">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-3xl sm:text-4xl font-display font-black text-[#0F172A]">
                    {st.value}
                  </p>
                  <p className="text-xs sm:text-sm font-display font-bold text-slate-700 mt-1 uppercase tracking-wide">
                    {st.label}
                  </p>
                </div>
                <p className="text-[10px] sm:text-xs text-slate-500 font-light leading-relaxed mt-3 max-w-[180px]">
                  {st.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
