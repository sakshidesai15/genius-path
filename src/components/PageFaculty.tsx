import React from "react";
import { Award, CheckCircle2, Trophy, Clock, Star, Heart, Link, GraduationCap, Sparkles } from "lucide-react";

export default function PageFaculty() {

  const teachers = [
    {
      name: "Hari Ram Gurjar (Founder & Senior Mentor)",
      title: "Visionary Lead — Geography & Indian Polity",
      photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=300&h=300",
      subject: "Geography & Indian Polity",
      exp: "15+ Years Mastery",
      achieve: "The driving force behind Genius Path, personally guiding thousands of RPSC aspirants through Geography and Polity with high-yield answer-writing frameworks.",
      feats: ["Primary Mentor for RAS PRE & Mains", "Expert in Constitutional Frameworks", "Director of Integrated Syllabus Strategy"],
      objective: ["Physical Geography & Map Work", "Indian Political System MCQs", "Rajasthan GK & Regional Geography", "Constitutional Articles & Amendments"],
      subjective: ["Essay on Federalism & Centre-State Relations", "Descriptive Rajasthan River Systems", "Polity Answer Writing Frameworks", "Comparative State Geography Analysis"]
    }
  ];

  return (
    <div className="bg-[#FAFBFD] min-h-screen pb-20">

      {/* HEADER SPECS - Royal Blue Gradient */}
      <section className="bg-gradient-to-r from-blue-850 via-[#1E40AF] to-blue-700 py-16 px-4 md:px-8 text-white text-center relative rounded-b-[2rem] shadow-md border-b-0">
        <div className="absolute top-0 left-1/4 w-80 h-80 bg-white/5 rounded-full blur-[100px]" />

        <div className="max-w-4xl mx-auto space-y-4 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 border border-white/20 rounded text-xs text-white font-mono tracking-widest uppercase font-bold">
            <GraduationCap className="h-4 w-4 text-amber-300 animate-pulse" /> The Lead Mentor
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight text-white">
            Rooted in <span className="text-[#F59E0B]">Expertise</span>
          </h1>
          <p className="text-blue-100 text-xs sm:text-sm md:text-base max-w-2xl mx-auto font-medium">
            At Genius Path, we believe in focused mentorship. Connect directly with our visionary lead mentor, veteran educator of RPSC & RSMSSB Exams excellence.
          </p>
        </div>
      </section>

      {/* CORE CARDS */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="flex justify-center">
          <div className="max-w-3xl w-full">
            {teachers.map((teacher, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition duration-200 flex flex-col sm:flex-row gap-6 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-12 h-12 bg-blue-500/5 rounded-full blur-lg pointer-events-none" />

                {/* Profile pic */}
                <div className="shrink-0 space-y-3 mx-auto sm:mx-0">
                  <img
                    src={teacher.photo}
                    alt={teacher.name}
                    referrerPolicy="no-referrer"
                    className="w-28 h-28 rounded-2xl object-cover border border-slate-100 shadow-sm"
                  />
                  <div className="p-2 py-1 bg-slate-50 border border-slate-100 rounded-lg text-center font-mono text-[10px] text-slate-500 font-bold">
                    Exp: <span className="text-[#1E40AF] font-bold">{teacher.exp}</span>
                  </div>
                </div>

                {/* Bio & credentials */}
                <div className="flex-1 space-y-4">
                  <div className="space-y-1">
                    <h4 className="font-extrabold text-[#0D1B3E] text-sm sm:text-base leading-tight font-sans">
                      {teacher.name}
                    </h4>
                    <p className="text-xs text-[#1E40AF] font-bold uppercase tracking-wider font-sans leading-relaxed">
                      {teacher.title}
                    </p>
                    <p className="text-[10px] font-mono text-slate-450 text-slate-450 text-slate-400 tracking-wide uppercase font-semibold">
                      Core Focus: <span className="text-[#1E40AF] font-bold">{teacher.subject}</span>
                    </p>
                  </div>

                  <p className="text-slate-600 text-xs leading-relaxed font-sans font-medium">
                    <strong>Career Milestone:</strong> {teacher.achieve}
                  </p>

                  {/* Sub Features Bullet */}
                  <div className="space-y-1.5 pt-2 border-t border-slate-100">
                    {teacher.feats.map((f, fIdx) => (
                      <div key={fIdx} className="text-xs text-slate-605 text-slate-600 flex items-center gap-1.5 font-sans font-medium">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#1E40AF] shrink-0" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>

                  {/* Objective & Subjective Sections */}
                  {(teacher as any).objective && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-slate-100">
                      {/* Objective */}
                      <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 space-y-2">
                        <div className="text-[10px] font-mono font-black text-[#1E40AF] uppercase tracking-widest flex items-center gap-1">
                          <span className="h-2 w-2 rounded-full bg-[#1E40AF] inline-block" /> Objective Based
                        </div>
                        <ul className="space-y-1.5">
                          {(teacher as any).objective.map((pt: string, i: number) => (
                            <li key={i} className="flex items-start gap-1.5 text-xs text-blue-900 font-medium leading-snug">
                              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#1E40AF] shrink-0" />
                              {pt}
                            </li>
                          ))}
                        </ul>
                      </div>
                      {/* Subjective */}
                      <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 space-y-2">
                        <div className="text-[10px] font-mono font-black text-[#D97706] uppercase tracking-widest flex items-center gap-1">
                          <span className="h-2 w-2 rounded-full bg-[#F59E0B] inline-block" /> Subjective Based
                        </div>
                        <ul className="space-y-1.5">
                          {(teacher as any).subjective.map((pt: string, i: number) => (
                            <li key={i} className="flex items-start gap-1.5 text-xs text-amber-900 font-medium leading-snug">
                              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#F59E0B] shrink-0" />
                              {pt}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
