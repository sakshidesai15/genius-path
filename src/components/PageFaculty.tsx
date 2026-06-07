import React from "react";
import { Award, CheckCircle2, Trophy, Clock, Star, Heart, Link, GraduationCap, Sparkles } from "lucide-react";

export default function PageFaculty() {

  const teachers = [
    { 
      name: "D.K. Meena (Founder)", 
      title: "Former Rajasthan Police Service Officer", 
      photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=300&h=300", 
      subject: "Rajasthan Governance & Economy", 
      exp: "15+ Years", 
      achieve: "Appointed over 450+ current state officers through customized descriptive sheets.", 
      feats: ["Authored State Budget Answer books", "Panel interviewer for RPSC toppers", "Jaipur Division Academic director"]
    },
    { 
      name: "Dr. Sanjay Sharma", 
      title: "Ph.D. in Ancient History, Rajasthan University", 
      photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=300&h=300", 
      subject: "Rajasthan History & Architecture Literature", 
      exp: "12+ Years", 
      achieve: "Preserved authentic Phad painting history records for state Sanskrit guidelines.", 
      feats: ["Expert in Mewar dyanstic chronicles", "Ancient rock engraving decipherer", "Weekly PYQ live evaluation lead"]
    },
    { 
      name: "Er. Mahendra Choudhary", 
      title: "B.Tech. IIT Delhi (Former UPSC Aspirant)", 
      photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=300&h=300", 
      subject: "Analytical Reasoning & Everyday Mathematics", 
      exp: "8+ Years", 
      achieve: "Designed shortcut formula worksheets that reduced math solving time by 40%.", 
      feats: ["Algebra trick developer", "CET math spectrum director", "Weekly student doubt desk head"]
    },
    { 
      name: "Prof. S. Sen", 
      title: "Formerly Head of Department, Government College Pali", 
      photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300&h=300", 
      subject: "Educational Management & Psychology", 
      exp: "20+ Years", 
      achieve: "Shaped standard pedagogical management frameworks for RPSC 1st & 2nd Grade exams.", 
      feats: ["State textbook committee reviewer", "Psychology workbook creator", "Personalized mentorship director"]
    }
  ];

  return (
    <div className="bg-[#FAFBFD] min-h-screen pb-20">
      
      {/* HEADER SPECS - Royal Blue Gradient */}
      <section className="bg-gradient-to-r from-blue-850 via-[#1E40AF] to-blue-700 py-16 px-4 md:px-8 text-white text-center relative rounded-b-[2rem] shadow-md border-b-0">
        <div className="absolute top-0 left-1/4 w-80 h-80 bg-white/5 rounded-full blur-[100px]" />
        
        <div className="max-w-4xl mx-auto space-y-4 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 border border-white/20 rounded text-xs text-white font-mono tracking-widest uppercase font-bold">
            <GraduationCap className="h-4 w-4 text-amber-300 animate-pulse" /> Verified RPSC Faculty
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight text-white">
            Rajasthan's Finest <span className="text-[#F59E0B]">Academic Mentors</span>
          </h1>
          <p className="text-blue-100 text-xs sm:text-sm md:text-base max-w-2xl mx-auto font-medium">
            Learn organic, score analytical. Connect with veteran educators, ex-civil servants, and university subject heads driving standard excellence.
          </p>
        </div>
      </section>

      {/* CORE CARDS */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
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
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
