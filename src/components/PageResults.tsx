import React from "react";
import { Award, Trophy, Star, Sparkles, CheckCircle, Flame, Users, Calendar } from "lucide-react";
import { Testimonial } from "../types";

interface PageResultsProps {
  testimonials: Testimonial[];
  onNavigate: (path: string) => void;
}

export default function PageResults({ 
  testimonials, 
  onNavigate 
}: PageResultsProps) {

  const historicalRanks = [
    { year: "2025", exam: "RPSC RAS Exam", count: "42+ Cleared", ranks: ["SDM Rank 12 (Sunita)", "DYSP Rank 29 (Vikram)", "Tehsildar Rank 45 (Sanjay)"] },
    { year: "2024", exam: "RPSC School Lecturer", count: "110+ Appointed", ranks: ["Hindi Rank 4 (Priyanka)", "Sanskrit Rank 9 (Nirmal)", "SST Rank 15 (Rajesh)"] },
    { year: "2024", exam: "RSMSSB Patwari & LDC", count: "250+ Appointed", ranks: ["Rank 15 (Ramesh)", "Rank 32 (Devender)", "Rank 41 (Sita)"] },
  ];

  return (
    <div className="bg-[#FAFBFD] min-h-screen pb-20">
      
      {/* HEADER SPECS - Royal Blue Gradient */}
      <section className="bg-gradient-to-r from-blue-805 via-[#1E40AF] to-blue-700 py-16 px-4 md:px-8 text-white text-center relative rounded-b-[2rem] shadow-md border-b-0">
        <div className="absolute top-0 right-10 w-90 h-90 bg-white/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 border border-white/20 rounded text-xs text-white font-mono tracking-widest uppercase font-bold">
            <Trophy className="h-4 w-4 text-amber-300 animate-pulse" /> Sovereign State Pride
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight text-white">
            Our Hall Of Fame & <span className="text-[#F59E0B]">Selected Ranks</span>
          </h1>
          <p className="text-blue-105 text-blue-100 text-xs sm:text-sm md:text-base max-w-2xl mx-auto font-medium">
            Read inspiring stories of village-born aspirants who decoded RPSC & RSMSSB curricula to secure elite administrative appointments.
          </p>
        </div>
      </section>

      {/* CORE STATS HIGHLIGHT */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 -mt-8 relative z-20">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-lg grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div>
            <div className="text-3xl font-black text-[#1E40AF]">450+</div>
            <p className="text-xs text-slate-500 font-mono tracking-widest mt-1 font-bold">RAS Officers Appointed</p>
          </div>
          <div className="border-[#FAFBFD] relative sm:border-x border-slate-150 py-4 sm:py-0">
            <div className="text-3xl font-black text-[#F59E0B]">1,200+</div>
            <p className="text-xs text-slate-500 font-mono tracking-widest mt-1 font-bold">School & Subordinate Selections</p>
          </div>
          <div>
            <div className="text-3xl font-black text-slate-900">92.6%</div>
            <p className="text-xs text-slate-500 font-mono tracking-widest mt-1 font-bold">Interview Confidence Clear Rate</p>
          </div>
        </div>
      </section>

      {/* DETAILED RANK DIRECTORY */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* STUDENT INDIVIDUAL SUCCESS CASES */}
        <div className="lg:col-span-8 space-y-6">
          <div className="border-b border-slate-200 pb-3">
            <h3 className="font-extrabold text-slate-900 text-base">Topper Diaries & Verified Achievements</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {testimonials.map((t) => (
              <div 
                key={t.id} 
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative flex flex-col justify-between hover:shadow-md transition group overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#F59E0B] to-amber-500" />
                
                <div className="space-y-4">
                  <div className="flex gap-4 items-center">
                    <img 
                      src={t.image} 
                      alt={t.name}
                      referrerPolicy="no-referrer"
                      className="w-14 h-14 rounded-full object-cover border-2 border-slate-100 shrink-0 shadow-sm"
                    />
                    
                    <div className="space-y-0.5">
                      <h4 className="font-extrabold text-slate-900 text-sm sm:text-base leading-tight font-sans">{t.name}</h4>
                      <span className="text-[10px] font-mono font-bold uppercase text-amber-805 text-amber-850 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded block w-fit">
                        {t.rank}
                      </span>
                    </div>
                  </div>

                  <blockquote className="text-slate-600 text-xs sm:text-sm font-sans italic leading-relaxed font-semibold">
                    "{t.text}"
                  </blockquote>
                </div>

                <div className="border-t border-slate-100 pt-4 mt-6 flex justify-between items-center text-[10px] text-slate-450 font-mono font-bold">
                  <span>Batch cycle: {t.year}</span>
                  <span className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-current shrink-0 text-amber-400" />
                    ))}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RECRUITMENT HISTORICAL DIRECTORY - White Clean Card */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-md space-y-4 text-slate-800">
            <h4 className="font-extrabold text-sm uppercase tracking-tight flex items-center gap-1.5 font-sans text-slate-900">
              <Sparkles className="h-5 w-5 text-[#1E40AF]" /> Selection Catalogs
            </h4>
            
            <p className="text-xs text-slate-605 text-slate-505 text-slate-500 leading-relaxed font-semibold">
              Examine the historical selection rosters of various recruitment cycles compiled by Genius Path.
            </p>

            <div className="space-y-4 border-t border-slate-100 pt-4">
              {historicalRanks.map((item, i) => (
                <div key={i} className="space-y-1.5">
                  <div className="flex justify-between items-center font-mono text-[10px] text-[#1E40AF] font-bold uppercase tracking-wider">
                    <span>{item.exam}</span>
                    <span className="bg-blue-50 text-[#1E40AF] px-1.5 py-0.5 rounded border border-blue-100">{item.year} Batch</span>
                  </div>
                  <div className="text-xs font-extrabold text-slate-900">{item.count} selections</div>
                  <ul className="space-y-1 pl-4 text-xs text-slate-600 list-disc font-sans font-medium">
                    {item.ranks.slice(0, 3).map((r, rIdx) => (
                      <li key={rIdx}>{r}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

      </section>

    </div>
  );
}
