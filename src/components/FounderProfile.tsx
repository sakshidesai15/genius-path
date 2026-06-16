import React from "react";
import { Award, BookOpen, Star, HelpCircle, Flame, CheckCircle2, Trophy, GraduationCap, ShieldCheck, FileCheck } from "lucide-react";

export default function FounderProfile() {
  const credentials = [
    {
      label: "IIT-JEE Entrance",
      detail: "Qualified IIT-JEE Entrance Exam (2013) with superb analytical ranks",
      year: "2013",
      icon: GraduationCap,
      color: "from-blue-500/20 to-cyan-500/10 border-blue-500/20"
    },
    {
      label: "UPSC RPSC & RSMSSB Exams",
      detail: "Appeared for UPSC RPSC & RSMSSB Exams Interview (3 Times) with high scores in Mains",
      year: "3 Interviews",
      icon: Trophy,
      color: "from-amber-500/20 to-orange-500/10 border-amber-500/20"
    },
    {
      label: "History Specialist",
      detail: "Qualified JRF (Junior Research Fellowship) with top merit in Indian & Rajasthan History",
      year: "JRF Qualified",
      icon: BookOpen,
      color: "from-purple-500/20 to-pink-500/10 border-purple-500/20"
    },
    {
      label: "RAS Alumnus",
      detail: "Cleared RAS (Rajasthan Administrative Service) in the First Attempt with custom strategy",
      year: "1st Attempt",
      icon: Award,
      color: "from-emerald-500/20 to-teal-500/10 border-emerald-500/20"
    },
    {
      label: "Professional Mentorship",
      detail: "7+ Years of professional RPSC & RSMSSB Exams training & expert lecture delivery across districts",
      year: "7+ Years",
      icon: Star,
      color: "from-rose-500/20 to-red-500/10 border-rose-500/20"
    },
    {
      label: "NITI Aayog Affiliated Award",
      detail: "Awarded with 'Bharat Vibhushan Award' by Institute affiliated by NITI Aayog in Delhi Legislative Assembly",
      year: "National Honor",
      icon: ShieldCheck,
      color: "from-amber-500/30 to-amber-600/15 border-amber-500/40"
    },
    {
      label: "Times Now Business Award",
      detail: "Recipient of the Times Now Business Award for Educational Innovation & Accessibility",
      year: "Media Excellence",
      icon: FileCheck,
      color: "from-indigo-500/20 to-violet-500/10 border-indigo-500/20"
    }
  ];

  const championsNotes = [
    {
      student: "Raju Rastogi",
      exam: "RAS 2024 Topper (SDM Rank 45)",
      noteTitle: "Rajasthan History & Art Integration Notes",
      previewText: "Mewar administration was structured on decentralization. Main officers included Pradhan, Sandhivigrahika, and Senapati...",
      comment: "Verified outstanding clarity and systematic diagrams.",
      date: "May 2026"
    },
    {
      student: "Ashu Verma",
      exam: "RPSC Lecturer Hindi (Rank 18)",
      noteTitle: "Sanskrit Sahitya & Pedagogy Core Checklist",
      previewText: "Panini's grammar framework contains 8 chapters. The concept of Shabd-Brahma was further interpreted in Vakyapadiya...",
      comment: "Precise reference links to original textual context.",
      date: "April 2026"
    },
    {
      student: "Sanjay Yadav",
      exam: "RSMSSB Patwari Topper (Rank 2)",
      noteTitle: "Revenue Land Calculations & Geometry Shortcuts",
      previewText: "Standard measurements of Bigha, Biswa, and chain lines. Calculated via modern digital GPS-hybrid survey techniques...",
      comment: "Simplifying land records formulas beautifully.",
      date: "June 2026"
    }
  ];

  const [activeTab, setActiveTab] = React.useState<"founder" | "champions">("founder");

  return (
    <section id="about-us" className="relative py-24 bg-slate-50 border-b border-slate-200/50 overflow-hidden font-light">
      {/* Background glow styling */}
      <div className="absolute top-1/4 right-[10%] w-[400px] h-[400px] bg-amber-500/5 rounded-full filter blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-[5%] w-[350px] h-[350px] bg-blue-600/5 rounded-full filter blur-[130px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Navigation Selector */}
        <div className="flex flex-col md:flex-row items-center justify-between border-b border-slate-200/80 pb-10 mb-16 gap-6">
          <div className="space-y-3 text-center md:text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25">
              <Award className="h-4 w-4 text-[#F59E0B]" />
              <span className="text-xs font-mono font-bold tracking-wider text-[#0F172A] uppercase">
                EXPERT FACULTY & CHAMPIONS OF GENIUS PATH
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight text-[#0F172A]">
              Meet Our Founder & Explore Student Work
            </h2>
            <p className="text-sm font-sans text-slate-600 max-w-2xl font-light">
              We operate with structural transparency. Learn from highly experienced instructors verified by India's biggest certifications.
            </p>
          </div>

          {/* Tab buttons like Ceramic Academy style */}
          <div className="flex p-1 bg-slate-200 border border-slate-300 rounded-2xl space-x-1 shrink-0 w-full md:w-auto">
            <button
              onClick={() => setActiveTab("founder")}
              className={`flex-1 md:flex-none px-6 py-3 rounded-xl text-xs sm:text-sm font-display font-bold transition-all flex items-center justify-center gap-2 ${
                activeTab === "founder"
                  ? "bg-[#0F172A] text-white shadow-md shadow-amber-500/5"
                  : "text-slate-650 hover:text-[#0F172A]"
              }`}
            >
              <GraduationCap className="h-4 w-4 text-[#F59E0B]" />
              Founder Educator
            </button>
            <button
              onClick={() => setActiveTab("champions")}
              className={`flex-1 md:flex-none px-6 py-3 rounded-xl text-xs sm:text-sm font-display font-bold transition-all flex items-center justify-center gap-2 ${
                activeTab === "champions"
                  ? "bg-[#0F172A] text-white shadow-md shadow-amber-500/5"
                  : "text-slate-650 hover:text-[#0F172A]"
              }`}
            >
              <FileCheck className="h-4 w-4 text-[#F59E0B]" />
              Work by Our Champions
            </button>
          </div>
        </div>

        {activeTab === "founder" ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start animate-fadeIn">
            {/* Left side: Founder Image frame & Quote */}
            <div className="lg:col-span-4 relative group">
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-[#F59E0B] to-amber-700 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-500"></div>
              
              <div className="relative rounded-3xl bg-[#0F172A] border border-indigo-950/80 p-6 shadow-2xl overflow-hidden text-center space-y-6">
                <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-[#F59E0B] shadow-xl relative animate-pulse-slow">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300&h=300"
                    alt="Dr. S. K. Choudhary"
                    className="w-full h-full object-cover grayscale brightness-110 tracking-wideScale"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-slate-950/90 py-1 text-[10px] font-mono text-[#F59E0B] font-bold uppercase">
                    FOUNDER
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-display font-black text-slate-100">
                    Dr. S. K. Choudhary
                  </h3>
                  <p className="text-xs font-mono text-[#F59E0B] font-extrabold uppercase tracking-widest">
                    MASTER EDUCATOR, EX-RAS STRATEGIST
                  </p>
                  <p className="text-xs text-slate-300 italic px-4 font-light">
                    &ldquo;Success is not about memorizing thousands of facts; it is about building the correct strategy and testing yourself frequently under true exam environments.&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-indigo-950 grid grid-cols-2 gap-2 text-xs text-slate-400">
                  <div className="p-2.5 bg-slate-950/40 rounded-xl border border-indigo-950/50">
                    <p className="text-[#F59E0B] font-black text-lg font-mono">10K+</p>
                    <p className="text-[10px] uppercase font-bold text-slate-400">Mentored Alumns</p>
                  </div>
                  <div className="p-2.5 bg-slate-950/40 rounded-xl border border-indigo-950/50">
                    <p className="text-[#F59E0B] font-black text-lg font-mono">7+ Yrs</p>
                    <p className="text-[10px] uppercase font-bold text-slate-400">Pedagogy Exp</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side: Credentials listed elegantly */}
            <div className="lg:col-span-8 space-y-6">
              <h3 className="text-xl sm:text-2xl font-display font-black text-[#0F172A] flex items-center gap-2">
                <Trophy className="h-6 w-6 text-[#F59E0B]" />
                Proven Accolades &amp; Certifications
              </h3>
              <p className="text-xs sm:text-sm text-slate-650 font-sans font-light">
                Our curriculum has been carefully cataloged and organized directly by the founder himself, ensuring no fluff or mismatched topics interfere with your study hours.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {credentials.map((cred, idx) => {
                  const Icon = cred.icon;
                  return (
                    <div
                      key={idx}
                      className={`p-5 rounded-2xl bg-white border border-slate-200 flex items-start gap-4 transition duration-300 hover:scale-[1.02] hover:border-amber-500/30 hover:shadow-md`}
                    >
                      <div className="p-2.5 rounded-xl bg-[#0F172A] text-[#F59E0B] shrink-0 shadow">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[10px] font-mono font-bold text-[#F59E0B] bg-[#0F172A] px-2 py-0.5 rounded-md">
                            {cred.year}
                          </span>
                          <span className="text-sm font-display font-black text-[#0F172A] shrink-0">
                            {cred.label}
                          </span>
                        </div>
                        <p className="text-xs text-slate-650 leading-normal font-sans">
                          {cred.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8 animate-fadeIn">
            <div className="max-w-3xl space-y-2">
              <h3 className="text-xl sm:text-2xl font-display font-black text-[#0F172A]">
                Work by Our Champions
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-sans font-light">
                Explore the premium notes, answers sheet outlines, and strategy logs authored by students who stood amongst the high ranks of Rajasthan state competitive examinations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {championsNotes.map((champ, i) => (
                <div
                  key={i}
                  className="rounded-3xl bg-white border border-slate-200/80 hover:border-[#F59E0B]/55 p-6 flex flex-col justify-between space-y-6 hover:-translate-y-1 transition-all duration-300 shadow-sm hover:shadow-lg"
                >
                  <div className="space-y-4">
                    {/* Header info */}
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded bg-slate-50 border border-slate-150 text-[10px] font-mono text-emerald-650 font-bold">
                        {champ.date}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">Verified Score Copy</span>
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-base font-display font-black text-[#0F172A]">
                        {champ.student}
                      </h4>
                      <p className="text-xs text-[#F59E0B] font-mono font-bold">
                        {champ.exam}
                      </p>
                    </div>

                    {/* Paper Preview box */}
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 relative overflow-hidden group/paper">
                      <p className="text-xs font-mono font-bold text-[#F59E0B] uppercase tracking-widest text-[10px]">
                        🗒️ {champ.noteTitle}
                      </p>
                      <p className="text-[11px] text-slate-600 font-mono leading-relaxed line-clamp-3">
                        &ldquo;{champ.previewText}&rdquo;
                      </p>
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-50 to-transparent h-8 flex items-end justify-center">
                        <span className="text-[9px] font-mono font-bold text-slate-400 mb-0.5">Note Preview File Attached</span>
                      </div>
                    </div>
                  </div>

                  {/* Comment frame */}
                  <div className="pt-4 border-t border-slate-150 space-y-1.5 text-xs text-slate-500 font-sans">
                    <p className="text-[10px] font-mono font-bold text-slate-400 uppercase">💡 INTAKE FEEDBACK</p>
                    <p className="font-light italic">&ldquo;{champ.comment}&rdquo;</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
