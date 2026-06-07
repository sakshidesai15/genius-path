import React from "react";
import { BookOpen, HelpCircle, Trophy, BarChart3, GraduationCap, ChevronRight } from "lucide-react";

export default function SuccessTimeline() {
  const steps = [
    {
      icon: BookOpen,
      title: "1. Learn Concepts",
      desc: "Delve deep into comprehensive syllabus lectures led by state scholars. Build robust foundations in core subjects with easy-to-understand bilingual models.",
      color: "border-blue-200 text-blue-600 bg-blue-50/70",
      accent: "bg-blue-500"
    },
    {
      icon: HelpCircle,
      title: "2. Practice Questions",
      desc: "Apply concepts to topic-wise workbooks and previous-years' questions immediately after sessions. Consolidate facts with systematic explanations.",
      color: "border-teal-200 text-teal-600 bg-teal-50/70",
      accent: "bg-teal-500"
    },
    {
      icon: Trophy,
      title: "3. Attempt Mock Tests",
      desc: "Participate in real-time scheduled OMR-mimic papers and subjective answer writings. Gauge your speed, timing pressure, and question rejection metrics.",
      color: "border-amber-200 text-[#F59E0B] bg-amber-50/70",
      accent: "bg-[#F59E0B]"
    },
    {
      icon: BarChart3,
      title: "4. Analyze Performance",
      desc: "Inspect micro-level state ranking charts, time spent per correct question, and subject inaccuracies. Pivot priorities to double-down on weak syllabus sections.",
      color: "border-purple-200 text-purple-600 bg-purple-50/70",
      accent: "bg-purple-500"
    },
    {
      icon: GraduationCap,
      title: "5. Achieve Selection",
      desc: "Refine last-mile tips on answer copy styling with SDM and RPS experts to find your name highlighted in the coveted final selection list of RPSC/RSMSSB.",
      color: "border-rose-200 text-rose-600 bg-rose-50/70",
      accent: "bg-rose-500"
    }
  ];

  return (
    <section id="timeline" className="relative py-20 bg-slate-50 border-b border-slate-200/60 overflow-hidden">
      {/* Background decoration lines */}
      <div className="absolute top-[30%] left-[-100px] w-96 h-96 bg-amber-500/5 rounded-full filter blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title metadata */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25">
            <span className="w-1.5 h-1.5 bg-[#F59E0B] rounded-full"></span>
            <span className="text-xs font-mono font-bold tracking-wider text-[#0F172A] uppercase">
              METHODOLOGY PROTOCOL
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight text-[#0F172A]">
            Our Proven 5-Step Success Journey
          </h2>
          <p className="text-sm sm:text-base text-slate-650 font-light leading-relaxed">
            Crack competitive civil exams not by sheer luck, but through our scientific methodology. Follow this pathway to achieve structured results.
          </p>
        </div>

        {/* Timelines Cards */}
        <div className="relative mt-8">
          {/* Central connecting linear channel (desktop only) */}
          <div className="hidden lg:block absolute left-4 right-4 top-[5rem] h-0.5 bg-slate-200" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8 items-stretch relative">
            {steps.map((st, idx) => {
              const Icon = st.icon;
              return (
                <div
                  key={idx}
                  className="flex flex-col rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 relative hover:border-[#F59E0B]/50 hover:-translate-y-1 hover:shadow-md transition duration-300 group"
                >
                  {/* Step counter circle indicator */}
                  <div className="absolute -top-3.5 left-6 w-7 h-7 rounded-full bg-white border border-slate-200 text-xs text-[#F59E0B] font-mono font-bold flex items-center justify-center shadow-md">
                    {idx + 1}
                  </div>

                  {/* Bullet badge */}
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border mb-6 group-hover:scale-105 transition-transform ${st.color}`}>
                    <Icon className="h-6 w-6 stroke-[1.8]" />
                  </div>

                  <h3 className="text-base sm:text-lg font-display font-bold text-[#0F172A] group-hover:text-[#F59E0B] transition-colors">
                    {st.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed font-light font-sans">
                    {st.desc}
                  </p>

                  {/* Desktop forward indicator icon */}
                  {idx < 4 && (
                    <div className="hidden lg:flex absolute top-16 -right-5 w-6 h-6 rounded-full bg-white border border-slate-200 text-slate-400 items-center justify-center z-10 group-hover:text-[#F59E0B] group-hover:translate-x-1 transition-all shadow-sm">
                      <ChevronRight className="h-4 w-4" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
