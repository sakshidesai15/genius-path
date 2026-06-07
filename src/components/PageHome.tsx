import React from "react";
import { 
  BookOpen, 
  ArrowRight, 
  Trophy, 
  Star, 
  Users, 
  Award, 
  ChevronRight, 
  Clock, 
  Calendar,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Tv
} from "lucide-react";
import { Course, CurrentAffairsItem, Testimonial } from "../types";

interface PageHomeProps {
  courses: Course[];
  currentAffairs: CurrentAffairsItem[];
  testimonials: Testimonial[];
  onNavigate: (path: string) => void;
  onEnrollCourse: (courseId: string) => void;
}

export default function PageHome({ 
  courses, 
  currentAffairs, 
  testimonials, 
  onNavigate,
  onEnrollCourse
}: PageHomeProps) {
  
  // Featured top courses (limit 3)
  const featuredCourses = courses.slice(0, 3);
  
  // Recent current affairs items (limit 2)
  const recentAffairs = currentAffairs.slice(0, 2);

  return (
    <div className="bg-[#FAFBFD] text-slate-800 min-h-screen">
      {/* HERO SECTION - Bright & Modern */}
      <section className="relative overflow-hidden pt-20 pb-20 px-4 md:px-8 bg-white border-b border-slate-100">
        {/* Soft elegant glowing ambient blur highlights matching professional tools */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-[#F59E0B]/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero text */}
            <div className="lg:col-span-7 text-center lg:text-left space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-xs text-[#1E40AF] font-mono font-bold tracking-wide uppercase">
                <Sparkles className="h-4 w-4 animate-spin text-[#F59E0B]" />
                Rajasthan's Premium Civil Services Academy
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-slate-900">
                Empowering Minds, <br />
                Drafting <span className="text-[#1E40AF] border-b-4 border-[#F59E0B] pb-1">Success Stories</span>
              </h1>

              <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
                Unlock your potential for elite state civil service recruitments. Learn directly from distinguished ex-officers, seasoned academic scholars, and actual exam blueprint creators.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                <button
                  onClick={() => onNavigate("/courses")}
                  className="px-8 py-4 bg-[#1E40AF] hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-850/20 hover:shadow-blue-500/30 transition transform hover:-translate-y-0.5 active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                >
                  Explore Target Batches
                  <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                </button>
                <button
                  onClick={() => onNavigate("/dashboard")}
                  className="px-8 py-4 bg-slate-50 border border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-100 font-bold rounded-xl transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Tv className="h-4 w-4 text-[#F59E0B]" />
                  Watch Demo Lecture
                </button>
              </div>

              {/* Mini highlights */}
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-100 max-w-md mx-auto lg:mx-0">
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-[#1E40AF]">450+</div>
                  <div className="text-[10px] sm:text-xs text-slate-500 font-mono tracking-wider uppercase font-semibold">RAS Officers</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-[#F59E0B]">12K+</div>
                  <div className="text-[10px] sm:text-xs text-slate-500 font-mono tracking-wider uppercase font-semibold">Subscribers</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900">99.4%</div>
                  <div className="text-[10px] sm:text-xs text-slate-500 font-mono tracking-wider uppercase font-semibold">Satisfaction</div>
                </div>
              </div>
            </div>

            {/* Hero Banner Visual Card - Soft shadow & Rounded border */}
            <div className="lg:col-span-5 relative mt-6 lg:mt-0">
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-white p-5 shadow-2xl">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-[#1E40AF]" />
                
                {/* Visual badge */}
                <div className="bg-[#F8FAFC] p-4 rounded-xl border border-slate-100 space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-[#1E40AF] font-mono font-bold uppercase tracking-widest bg-blue-105/90 bg-blue-50 px-2.5 py-1 rounded border border-blue-100">RPSC Integrated Foundation</span>
                    <span className="flex h-2.5 w-2.5 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                    </span>
                  </div>
                  
                  <blockquote className="text-sm font-sans italic text-slate-600 leading-relaxed font-medium">
                    "The structure of administrative answers demands precision and context. Genius Path teaches you how to construct answers that capture examiners' maximum points."
                  </blockquote>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center border border-blue-100 shrink-0">
                      <Award className="h-5 w-5 text-[#1E40AF]" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900">D.K. Meena (Founder)</div>
                      <div className="text-[10px] text-slate-500 font-mono">Former RPS Officer & Mentor</div>
                    </div>
                  </div>
                </div>

                {/* Sub features list */}
                <div className="mt-4 px-2 space-y-2.5">
                  <div className="flex items-center gap-2.5 text-xs text-slate-600">
                    <CheckCircle2 className="h-4 w-4 text-[#1E40AF] shrink-0" />
                    <span>Access Premium PDF Bullet Notes delivered directly home</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-slate-600">
                    <CheckCircle2 className="h-4 w-4 text-[#1E40AF] shrink-0" />
                    <span>Daily Answer Writing Evaluations with Rank metrics</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-slate-600">
                    <CheckCircle2 className="h-4 w-4 text-[#1E40AF] shrink-0" />
                    <span>Mock test cycles mapped strictly to latest RPSC changes</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INSTITUTION ABOUT US */}
      <section className="py-20 px-4 md:px-8 bg-white text-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-mono font-bold tracking-widest text-[#1E40AF] uppercase">The Genius Legacy</h2>
            <p className="text-3xl md:text-4xl font-black tracking-tight text-slate-900 leading-tight">
              Leading Rajasthan's Classrooms To Officers' Chambers
            </p>
            <div className="h-1.5 w-24 bg-gradient-to-r from-[#1E40AF] to-blue-400 mx-auto rounded-full" />
            <p className="text-slate-600 font-medium">
              Headquartered in Jaipur, Genius Path is built on administrative precision, standard academic rigor, and targeted revision cycles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-[#F8FAFC] border border-slate-100 space-y-4 shadow-xs hover:shadow-md transition">
              <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center">
                <Trophy className="h-6 w-6 text-[#1E40AF]" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Proven Topper Pedagogy</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Our learning blueprint is designed alongside State Rank 12 (SDM Sunita) and Rank 29 (DYSP Vikram), addressing exact conceptual blindspots.
              </p>
            </div>
            
            <div className="p-8 rounded-2xl bg-[#F8FAFC] border border-slate-100 space-y-4 shadow-xs hover:shadow-md transition">
              <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center">
                <ShieldCheck className="h-6 w-6 text-[#F59E0B]" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Expert Faculty Roster</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Taught organically by ex-civil servants, collegiate department heads, and Subject Matter Experts who understand the RPSC evaluation matrix.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-[#F8FAFC] border border-slate-100 space-y-4 shadow-xs hover:shadow-md transition">
              <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-[#1E40AF]" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 font-sans">Full Syllabus Checks</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Every topic is supplemented with bullet notes, mindmaps, micro MCQ questionnaires, and detailed descriptive analysis worksheets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US SECT - Light Gray Background (#F8FAFC) */}
      <section className="py-20 px-4 md:px-8 bg-[#F8FAFC] border-t border-b border-slate-200/60 relative">
        <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-550/5 rounded-full blur-[90px] pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-12 text-center space-y-4 max-w-3xl mx-auto mb-12">
              <h2 className="text-xs font-mono font-bold tracking-widest text-[#1E40AF] uppercase">Ultimate Quality</h2>
              <p className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">Why Genius Path Is Unmatched</p>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="flex gap-4 p-5 rounded-2xl border border-slate-100 bg-white items-start shadow-xs shadow-slate-100">
                <div className="p-2.5 rounded-lg bg-blue-50 text-[#1E40AF] font-extrabold shrink-0 text-sm border border-blue-100">01</div>
                <div className="space-y-1">
                  <h4 className="font-extrabold text-[#1E40AF] text-base">State-Integrated Assessment Tech</h4>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    Compare your descriptive writing answers alongside approved blueprints with live peer analysis matrices.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-5 rounded-2xl border border-slate-100 bg-white items-start shadow-xs shadow-slate-100">
                <div className="p-2.5 rounded-lg bg-amber-50 text-[#F59E0B] font-extrabold shrink-0 text-sm border border-amber-100">02</div>
                <div className="space-y-1">
                  <h4 className="font-extrabold text-[#F59E0B] text-base font-sans">Bilingual Academic Support</h4>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    All video sessions, printed books, class tests, and doubts solvers exist simultaneously in Hindi & English.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-5 rounded-2xl border border-slate-100 bg-white items-start shadow-xs shadow-slate-100">
                <div className="p-2.5 rounded-lg bg-blue-50 text-[#1E40AF] font-extrabold shrink-0 text-sm border border-blue-100">03</div>
                <div className="space-y-1">
                  <h4 className="font-extrabold text-[#1E40AF] text-base">Offline Smart Prep Class Sync</h4>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    App subscribers receive access to our physical state libraries and special weekend doubt-solving sessions in Jaipur.
                  </p>
                </div>
              </div>
            </div>

            {/* Aesthetic Stats Block */}
            <div className="lg:col-span-6">
              <div className="p-8 rounded-2xl bg-white border border-slate-200/80 text-center space-y-6 shadow-md relative overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-blue-400/5 rounded-full blur-xl" />
                <h4 className="font-mono text-xs uppercase tracking-widest text-[#1E40AF] font-bold">The Hard Statistics</h4>
                
                <div className="grid grid-cols-2 gap-6 pt-4">
                  <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-100">
                    <div className="text-3xl font-black text-[#1E40AF]">94%</div>
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1 font-mono font-bold">Prelims Clear Ratio</p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-100">
                    <div className="text-3xl font-black text-[#F59E0B]">1,450+</div>
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1 font-mono font-bold">Mains Competitors</p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-100">
                    <div className="text-3xl font-black text-[#1E40AF]">4.9/5</div>
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1 font-mono font-bold">Google Rating</p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-100">
                    <div className="text-3xl font-black text-[#F59E0B]">100%</div>
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1 font-mono font-bold">Syllabus Decoded</p>
                  </div>
                </div>

                <div className="pt-2">
                  <button 
                    onClick={() => onNavigate("/about-us")}
                    className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#1E40AF] hover:text-blue-700 transition cursor-pointer"
                  >
                    LEARN ABOUT USER SUCCESS CHARTERS <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FEATURED TARGET COURSES */}
      <section className="py-20 px-4 md:px-8 bg-white text-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-16">
            <div className="space-y-4 max-w-2xl">
              <h2 className="text-xs font-mono font-bold tracking-widest text-[#1E40AF] uppercase">Top Catalog</h2>
              <h3 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">Featured Coaching Batches</h3>
              <p className="text-slate-600 text-sm font-medium">
                Enroll in highly structured target batches curated for comprehensive syllabus readiness and physical study kits delivery.
              </p>
            </div>
            <button
              onClick={() => onNavigate("/courses")}
              className="px-6 py-3 bg-[#1E40AF] hover:bg-blue-700 text-white rounded-xl font-bold font-sans text-xs tracking-wide transition shadow shrink-0 cursor-pointer"
            >
              See All Available Batches &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCourses.map((course) => (
              <div 
                key={course.id}
                className="rounded-2xl border border-slate-150 bg-white shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col group h-full"
              >
                {/* Royal Blue header block */}
                <div className="bg-[#1E40AF] text-white p-6 relative">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full blur-xl group-hover:bg-white/10 transition-all pointer-events-none" />
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] font-mono tracking-widest text-slate-100 font-extrabold uppercase bg-white/10 px-2.5 py-1 rounded">
                      Rajasthan Spec
                    </span>
                    {course.isPopular && (
                      <span className="text-[10px] font-mono tracking-wider text-slate-950 font-black uppercase bg-[#F59E0B] px-2 py-0.5 rounded flex items-center gap-1">
                        Popular
                      </span>
                    )}
                  </div>
                  <h4 className="text-lg font-black tracking-tight line-clamp-1 group-hover:text-amber-300 transition duration-200">
                    {course.title}
                  </h4>
                  <p className="text-[11px] text-blue-100 mt-1 font-mono">
                    Lead Faculty: <span className="text-white font-extrabold">{course.faculty}</span>
                  </p>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between bg-white">
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="flex items-center gap-1.5 text-slate-600 font-medium">
                        <Clock className="w-4 h-4 text-slate-405 text-slate-400 shrink-0" />
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-600 justify-end font-medium">
                        <BookOpen className="w-4 h-4 text-slate-400 shrink-0" />
                        <span>{course.lessonsCount} Core Modules</span>
                      </div>
                    </div>

                    <div className="border-t border-slate-100 pt-4">
                      <p className="text-xs font-mono font-bold text-slate-400 mb-2 uppercase tracking-wider">Features included:</p>
                      <ul className="space-y-1.5">
                        {course.features.slice(0, 3).map((feat, i) => (
                           <li key={i} className="text-xs text-slate-600 flex items-start gap-1.5 leading-relaxed font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#1E40AF] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="border-t border-slate-100 pt-6 mt-6 flex items-center justify-between">
                    <div>
                      <div className="text-[11px] text-slate-400 line-through font-mono">₹{course.originalPrice}</div>
                      <div className="text-2xl font-black text-slate-900">₹{course.price}</div>
                    </div>
                    <button
                      onClick={() => onNavigate(`/courses/${course.id}`)}
                      className="px-4 py-2.5 rounded-lg text-xs font-bold text-white bg-[#1E40AF] hover:bg-blue-700 active:scale-95 transition-all flex items-center gap-1 cursor-pointer"
                    >
                      View Details
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CURRENT AFFAIRS INTEGRATION BULLETIN - Light Gray Background (#F8FAFC) */}
      <section className="py-20 px-4 md:px-8 bg-[#F8FAFC] border-t border-slate-200/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 border border-blue-105 border-blue-105 border-blue-200 text-xs text-[#1E40AF] font-mono tracking-widest uppercase rounded font-bold">
                Daily Spectrum
              </div>
              <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">Daily Curated Current Affairs Bulletin</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Stay razor-sharp for RPSC & RSMSSB exams. Get immediate access to Rajasthan-specific directives, PIB summaries, and national developments compiled daily.
              </p>
              
              <div className="space-y-4">
                <div className="flex gap-3 items-start">
                  <div className="p-1.5 rounded bg-blue-100 text-[#1E40AF] mt-1 shrink-0">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <p className="text-xs text-slate-750 text-slate-705 text-slate-700 leading-relaxed font-medium">
                    <strong>Bilingual Summaries:</strong> Direct bullet lists mapping to answer templates.
                  </p>
                </div>
                <div className="flex gap-3 items-start">
                  <div className="p-1.5 rounded bg-amber-100 text-[#D97706] mt-1 shrink-0">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed font-medium">
                    <strong>Topic MCQs:</strong> Practice real-time questions corresponding to today's news updates.
                  </p>
                </div>
              </div>

              <div>
                <button
                  onClick={() => onNavigate("/current-affairs")}
                  className="px-6 py-3 bg-[#1E40AF] hover:bg-blue-700 text-white font-sans text-xs font-bold rounded-xl transition cursor-pointer shadow-sm flex items-center gap-1"
                >
                  OPEN REVISION DASHBOARD &rarr;
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <h4 className="font-mono text-[10px] uppercase tracking-widest text-[#1E40AF] font-bold">LATEST BULLETIN BLOCKS</h4>
              {recentAffairs.map((item) => (
                <div 
                  key={item.id}
                  className="p-6 rounded-2xl border border-slate-200 bg-white hover:border-blue-300 transition duration-200 cursor-pointer space-y-3 shadow-sm"
                  onClick={() => onNavigate("/current-affairs")}
                >
                  <div className="flex justify-between items-center text-[10px] font-mono">
                    <span className="text-[#1E40AF] bg-blue-50 px-2 py-0.5 rounded border border-blue-100 font-bold uppercase">{item.category} Affairs</span>
                    <span className="text-slate-500 flex items-center gap-1 font-semibold">
                      <Calendar className="h-3 w-3 text-slate-400" /> {item.date}
                    </span>
                  </div>
                  <h5 className="font-extrabold text-slate-900 text-sm sm:text-base leading-snug hover:text-[#1E40AF] transition line-clamp-1">
                    {item.title}
                  </h5>
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                    {item.content}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* TOP RESULTS METRICS & SUCCESS SCROLL */}
      <section className="py-20 px-4 md:px-8 bg-white text-slate-900 border-b border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-mono font-bold tracking-widest text-[#1E40AF] uppercase">Sovereign Proofs</h2>
            <h3 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900 leading-tight">
              Honoring Our Top Rank Holders
            </h3>
            <div className="h-1 bg-gradient-to-r from-blue-500 to-[#1E40AF] w-20 mx-auto" />
            <p className="text-slate-600 text-sm">
              True learning results in glorious outputs. Meet our elite candidates who cleared prestigious executive state postings.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((t) => (
              <div key={t.id} className="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-150 text-center space-y-4 hover:shadow-lg transition-all duration-300 relative group overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#F59E0B] to-amber-500" />
                <div className="relative inline-block mt-2">
                  <img 
                    src={t.image} 
                    alt={t.name}
                    referrerPolicy="no-referrer"
                    className="w-20 h-20 rounded-full mx-auto object-cover border-4 border-white shadow-md group-hover:scale-105 transition"
                  />
                  <span className="absolute bottom-0 right-1 bg-[#1E40AF] border border-white text-white rounded-full p-1.5 shadow-md">
                    <Trophy className="h-3 w-3" />
                  </span>
                </div>
                
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm sm:text-base leading-tight font-sans">{t.name}</h4>
                  <div className="inline-flex mt-1.5 px-2.5 py-0.5 rounded-full bg-amber-50 text-[#D97706] font-mono text-[9px] sm:text-[10px] font-bold uppercase border border-amber-250">
                    {t.rank}
                  </div>
                </div>

                <div className="pt-2">
                  <div className="flex justify-center text-amber-500 gap-0.5 mb-2">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-current" />
                    ))}
                  </div>
                  <blockquote className="text-slate-500 text-xs italic leading-relaxed line-clamp-3">
                    "{t.text}"
                  </blockquote>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => onNavigate("/results")}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#1E40AF] hover:bg-blue-800 text-white rounded-xl text-xs font-bold transition shadow cursor-pointer font-sans"
            >
              View Full Historical Rank Directory &rarr;
            </button>
          </div>
        </div>
      </section>

      {/* INSTITUTION CTAs FOR ENROLLING - Styled as a Premium Khan Academy/PW card */}
      <section className="py-8 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto rounded-3xl bg-gradient-to-br from-[#1E40AF] via-[#102a7c] to-blue-900 p-8 sm:p-12 md:p-16 text-center text-white relative overflow-hidden shadow-2xl border-t-8 border-[#F59E0B]">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-[110px] pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#F59E0B]/5 rounded-full blur-[110px] pointer-events-none" />
          
          <div className="max-w-3xl mx-auto space-y-6 relative z-10 text-center">
            <span className="text-[10px] text-slate-950 font-mono tracking-widest font-black uppercase bg-[#F59E0B] px-3 py-1 rounded">
              LIMITED VACANCIES AVAILABLE
            </span>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              Ready To Draft Your Name In <br />
              The State Gazette?
            </h2>
            
            <p className="text-blue-105 text-blue-100 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Reserve your seat in our Live Integrated Foundation Batch today. Claim comprehensive descriptive worksheets, weekly mocks, and physical book packages delivered to your home.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-6">
              <button
                onClick={() => onNavigate("/register")}
                className="w-full sm:w-auto px-8 py-4 bg-[#F59E0B] hover:bg-amber-500 text-slate-950 font-black rounded-xl text-sm shadow-lg hover:scale-[1.02] active:scale-95 transition cursor-pointer"
              >
                Sign Up For Demo Access Instantly
              </button>
              <button
                onClick={() => onNavigate("/contact")}
                className="w-full sm:w-auto px-8 py-4 border border-white/30 text-white font-bold hover:bg-white/10 rounded-xl text-sm transition cursor-pointer"
              >
                Consult Academic Mentor
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
