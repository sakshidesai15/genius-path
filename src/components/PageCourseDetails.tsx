import React from "react";
import {
  ArrowLeft,
  Clock,
  BookOpen,
  Award,
  Tv,
  HelpCircle,
  CheckCircle2,
  ExternalLink,
  ChevronDown,
  Star
} from "lucide-react";
import { Course } from "../types";
import { youtubeLessons } from "../data";

interface PageCourseDetailsProps {
  courseId: string;
  courses: Course[];
  onNavigate: (path: string) => void;
  onEnroll: (courseId: string) => void;
}

export default function PageCourseDetails({ 
  courseId, 
  courses, 
  onNavigate,
  onEnroll 
}: PageCourseDetailsProps) {
  
  // Find course or fall back to the first one available
  const course = courses.find(c => c.id === courseId) || courses[0];

  const [activeTab, setActiveTab] = React.useState<"syllabus" | "faculty" | "demo">("syllabus");
  const [openFaq, setOpenFaq] = React.useState<number | null>(null);

  if (!course) {
    return (
      <div className="py-20 text-center text-slate-600 bg-slate-50 min-h-[60vh] space-y-4">
        <h3 className="text-xl font-bold font-sans">No Target Course Found</h3>
        <button onClick={() => onNavigate("/courses")} className="text-[#1E40AF] font-bold underline cursor-pointer">
          Go Back to Course Catalogs
        </button>
      </div>
    );
  }

  // Generate detailed syllabus corresponding to course selected
  const defaultSyllabus = [
    { title: "General Studies & Administrative Foundation", hours: "40 Hours", topics: ["Socio-Political overview", "General mental reasoning formulas", "Rajasthan state administrative guidelines"] },
    { title: "Rajasthan State Historical Spec", hours: "35 Hours", topics: ["Mewar, Marwar & Haroti dynastic lineages", "Folk arts, Phad scripts & literary milestones", "Peasant revolts & integrating Rajasthan"] },
    { title: "Geography, Environment & Climate Matrix", hours: "30 Hours", topics: ["Aravalli geomorphic zones", "River systems and Rajasthan watershed projects", "NCAP compliance policies for state divisions"] },
    { title: "Descriptive Writing and Answer Formulation", hours: "50 Hours", topics: ["Constructing high-score introductions", "Integrating graphical summaries & diagrams", "Time budget allocation tricks during exams"] }
  ];

  const faqs = [
    { q: "Is this course bilingual (Hindi/English)?", a: "Yes. All video modules, printed textbooks, study materials, mock papers, and descriptive sheets are supplied concurrently in standard Hindi and English." },
    { q: "How are my defensive/descriptive mains answers graded?", a: "Subscribers upload high-res images of their sheets through their Student Dashboard. Our team of ex-RPSC officers grades them, maps feedback markers onto the page, and lists state grades within 48 hours." },
    { q: "Will I get physical book packages delivered?", a: "Yes! Complete Target packages (RAS Foundation and School Lecturer spec books) are sent to your provided post address via Indian Post at zero extra charges." },
    { q: "Is there a refund policy available?", a: "We offer a straightforward refund policy for the first batches; the details are shared during enrollment." }
  ];

  return (
    <div className="bg-[#FAFBFD] min-h-screen pb-20">
      
      {/* HEADER SPECS BANNER - Premium Royal Blue */}
      <section className="bg-gradient-to-r from-blue-850 via-[#1E40AF] to-blue-750 py-16 px-4 md:px-8 text-white relative rounded-b-[2rem] shadow-md">
        <div className="max-w-7xl mx-auto space-y-6">
          <button 
            onClick={() => onNavigate("/courses")}
            className="inline-flex items-center gap-2 text-xs font-mono font-bold text-amber-300 hover:text-white transition cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" /> BACK TO COURSES
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4">
            <div className="lg:col-span-8 space-y-4">
              <span className="text-[10px] font-mono font-bold tracking-widest bg-white/15 text-yellow-300 px-3 py-1 rounded border border-white/10 uppercase">
                TARGET FOUNDATION BLUEPRINT
              </span>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
                {course.title}
              </h1>
              <p className="text-blue-105 text-blue-100 text-xs sm:text-sm font-medium leading-relaxed max-w-3xl">
                Uncompromising guidance designed by veteran RPSC scholars. Structured recursively to cover prelims objective elimination alongside comprehensive mains answer writing practices.
              </p>

              <div className="flex flex-wrap gap-4 pt-2 text-xs sm:text-sm font-sans text-white">
                <div className="flex items-center gap-1.5 bg-white/10 border border-white/20 px-3 py-1.5 rounded-lg font-medium">
                  <Clock className="h-4 w-4 text-[#F59E0B]" />
                  <span>{course.duration} Duration</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/10 border border-white/20 px-3 py-1.5 rounded-lg font-medium">
                  <BookOpen className="h-4 w-4 text-[#F59E0B]" />
                  <span>{course.lessonsCount} Video Chapters</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/10 border border-white/20 px-3 py-1.5 rounded-lg font-medium">
                  <Star className="h-4 w-4 text-[#F59E0B] fill-current" />
                  <span>{course.rating} Rated Course</span>
                </div>
              </div>
            </div>

            {/* Quick checkout side block - Clean premium light Card */}
            <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-200 relative z-10 shadow-xl text-slate-800">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-[#FAFBFD] bg-gradient-to-r from-[#1E40AF] to-blue-550 rounded-t-2xl" />
              <p className="text-xs font-mono uppercase text-slate-500 tracking-widest font-bold">Coaching Tuition Fee:</p>
              
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-3xl font-black text-[#1E40AF]">₹{course.price}</span>
                <span className="text-sm text-slate-400 line-through font-mono">₹{course.originalPrice}</span>
                <span className="text-xs text-emerald-600 font-extrabold ml-auto uppercase font-mono">75% OFF</span>
              </div>

              <div className="text-[10px] text-amber-600 font-mono mt-1.5 font-bold uppercase tracking-wider">
                ⚠️ Limited seats left in this batch group
              </div>

              <button
                onClick={() => onEnroll(course.id)}
                className="w-full mt-6 py-3.5 bg-[#F59E0B] hover:bg-amber-500 text-slate-950 font-black rounded-xl text-xs sm:text-sm shadow-md active:scale-95 transition cursor-pointer"
              >
                PROCEED TO ENROLL NOW
              </button>

              <p className="text-[10px] text-slate-500 text-center mt-3 font-medium">
                🔒 Safe secure gateway processing. 7 days refund policy included.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CORE SPECIFICATIONS SPLIT */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main workspace navigation tabs */}
          <div className="lg:col-span-8 space-y-8">
            <div className="flex border-b border-slate-200">
              <button
                onClick={() => setActiveTab("syllabus")}
                className={`py-3 px-6 text-sm font-bold tracking-wide transition border-b-2 cursor-pointer ${
                  activeTab === "syllabus"
                    ? "border-[#1E40AF] text-[#1E40AF]"
                    : "border-transparent text-slate-505 text-slate-500 hover:text-slate-800"
                }`}
              >
                Syllabus & Milestones
              </button>
              <button
                onClick={() => setActiveTab("faculty")}
                className={`py-3 px-6 text-sm font-bold tracking-wide transition border-b-2 cursor-pointer ${
                  activeTab === "faculty"
                    ? "border-[#1E40AF] text-[#1E40AF]"
                    : "border-transparent text-slate-505 text-slate-500 hover:text-slate-800"
                }`}
              >
                Teachers Profile
              </button>
              <button
                onClick={() => setActiveTab("demo")}
                className={`py-3 px-6 text-sm font-bold tracking-wide transition border-b-2 cursor-pointer ${
                  activeTab === "demo"
                    ? "border-[#1E40AF] text-[#1E40AF]"
                    : "border-transparent text-slate-505 text-slate-500 hover:text-slate-800"
                }`}
              >
                Sample Demo Lectures
              </button>
            </div>

            {/* TAB CONTENT */}
            {activeTab === "syllabus" && (
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
                  <h3 className="font-extrabold text-slate-900 text-lg mb-4">Tactical Syllabus Coverage Steps</h3>
                  <div className="space-y-4">
                    {defaultSyllabus.map((seg, i) => (
                      <div key={i} className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-150 space-y-2">
                        <div className="flex justify-between items-center flex-wrap gap-2">
                          <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                            Module {i+1}: {seg.title}
                          </h4>
                          <span className="text-[10px] sm:text-xs font-mono font-bold bg-blue-50 text-[#1E40AF] px-2.5 py-0.5 rounded border border-blue-100">
                            {seg.hours} Lectures
                          </span>
                        </div>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
                          {seg.topics.map((top, idx) => (
                            <li key={idx} className="text-xs text-slate-650 flex items-center gap-1.5 font-medium">
                              <CheckCircle2 className="h-3.5 w-3.5 text-[#1E40AF] shrink-0" />
                              <span>{top}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "faculty" && (
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                  <div className="flex flex-col sm:flex-row gap-5 items-start">
                    <div className="w-16 h-16 rounded-full bg-blue-550 bg-blue-50 text-[#1E40AF] flex items-center justify-center font-bold text-lg shrink-0 border border-blue-100 shadow-sm">
                      {course.faculty.charAt(0)}
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-extrabold text-slate-900 text-lg">{course.faculty}</h3>
                      <p className="text-xs font-mono text-[#1E40AF] uppercase tracking-widest font-bold">RPSC Teacher-In-Chief</p>
                      <p className="text-xs text-slate-600 mt-2 leading-relaxed font-medium">
                        D.K Meena is a distinguished educator in Rajasthan, having served extensively in administrative departments. Under his guidance, over 400+ students cleared state-level examinations.
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-slate-100 pt-4 grid grid-cols-2 gap-4 text-xs">
                    <div className="p-3 bg-[#F8FAFC] border border-slate-100 rounded-xl">
                      <strong className="text-slate-850 text-slate-900 font-bold block">Fresh Launch</strong> Focus on RPSC exam blueprints.
                    </div>
                    <div className="p-3 bg-[#F8FAFC] border border-slate-100 rounded-xl">
                      <strong className="text-slate-850 text-slate-900 font-bold block">120+ Batch Cycles</strong> Taught and guided in physical Tonk classes.
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "demo" && (
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
                  <div className="flex gap-4 p-4 rounded-xl border border-dashed border-slate-200 bg-[#F8FAFC] sm:items-center flex-col sm:flex-row">
                    <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center shrink-0 border border-blue-105 border-blue-100">
                      <Tv className="h-6 w-6 text-[#1E40AF]" />
                    </div>
                    <div className="flex-1 space-y-1 block">
                      <h4 className="font-extrabold text-slate-900 text-sm">Rajasthan Art & Folk Legacy Demo</h4>
                      <p className="text-xs text-slate-500 font-medium">Length: 26 mins • Coverage of Bhat culture, phad artwork outlines, & joshi family legacy.</p>
                    </div>
                    <button 
                      onClick={() => onNavigate("/dashboard")}
                      className="px-4 py-2 bg-[#1E40AF] text-white rounded-lg text-xs font-black shadow-sm inline-flex items-center gap-1 hover:bg-blue-700 cursor-pointer"
                    >
                      Play Lesson <ExternalLink className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="flex gap-4 p-4 rounded-xl border border-dashed border-slate-200 bg-[#F8FAFC] sm:items-center flex-col sm:flex-row">
                    <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center shrink-0 border border-blue-100">
                      <Tv className="h-6 w-6 text-[#1E40AF]" />
                    </div>
                    <div className="flex-1 space-y-1 block">
                      <h4 className="font-extrabold text-slate-900 text-sm">Mains Answer Structure & Weight Protocols</h4>
                      <p className="text-xs text-slate-500 font-medium">Length: 42 mins • How to save 8 minutes during history exams using charts.</p>
                    </div>
                    <button 
                      onClick={() => onNavigate("/dashboard")}
                      className="px-4 py-2 bg-[#1E40AF] text-white rounded-lg text-xs font-black shadow-sm inline-flex items-center gap-1 hover:bg-blue-700 cursor-pointer"
                    >
                      Play Lesson <ExternalLink className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="pt-2 border-t border-slate-100">
                    <div className="flex items-end justify-between gap-3 mb-3">
                      <div>
                        <h5 className="font-extrabold text-slate-900 text-sm">Your YouTube Demo Vault</h5>
                        <p className="text-[11px] text-slate-500 mt-1">
                          Paste your own lesson links here so they appear as clickable demo lessons.
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {youtubeLessons.slice(0, 2).map((video) => (
                        <a
                          key={video.id}
                          href={video.youtubeUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-xl border border-slate-200 bg-white p-4 hover:border-[#1E40AF] hover:shadow-sm transition"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#1E40AF] bg-blue-50 border border-blue-100 px-2 py-0.5 rounded">
                              {video.tag}
                            </span>
                            <span className="text-[10px] font-mono text-slate-400">{video.duration}</span>
                          </div>
                          <h6 className="mt-3 font-bold text-slate-900 text-sm leading-snug">
                            {video.title}
                          </h6>
                          <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                            {video.description}
                          </p>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* FREQUENT ANSWERS INDEX */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                <HelpCircle className="h-5 w-5 text-[#1E40AF] shrink-0" /> Frequently Asked Questions
              </h3>
              
              <div className="space-y-3">
                {faqs.map((f, i) => {
                  const isOpen = openFaq === i;
                  return (
                    <div key={i} className="border border-slate-150 rounded-xl overflow-hidden hover:bg-[#F8FAFC] transition">
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : i)}
                        className="w-full flex justify-between items-center text-left p-4 focus:outline-hidden cursor-pointer"
                      >
                        <span className="font-bold text-slate-900 text-xs sm:text-sm">{f.q}</span>
                        <ChevronDown className={`h-4 w-4 text-slate-450 text-slate-405 text-slate-400 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                      </button>
                      
                      {isOpen && (
                        <div className="px-4 pb-4 text-xs text-slate-600 leading-relaxed font-semibold">
                          {f.a}
                         </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right sidebar features panel */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
              <h4 className="font-extrabold text-slate-900 text-sm font-sans uppercase tracking-tight">Included in Tuition:</h4>
              
              <ul className="space-y-4 text-xs text-slate-600">
                <li className="flex gap-2.5 items-start">
                  <CheckCircle2 className="h-4 w-4 text-[#1E40AF] shrink-0 mt-0.5" />
                  <span className="font-semibold text-slate-650">480+ Recorded Lectures with Unlimited replay values</span>
                </li>
                <li className="flex gap-2.5 items-start">
                  <CheckCircle2 className="h-4 w-4 text-[#1E40AF] shrink-0 mt-0.5" />
                  <span className="font-semibold text-slate-650">Special bilingual PDF bulletins updated daily</span>
                </li>
                <li className="flex gap-2.5 items-start">
                  <CheckCircle2 className="h-4 w-4 text-[#1E40AF] shrink-0 mt-0.5" />
                  <span className="font-semibold text-slate-650">15 Mock Target test cycles with performance charts</span>
                </li>
                <li className="flex gap-2.5 items-start">
                  <CheckCircle2 className="h-4 w-4 text-[#1E40AF] shrink-0 mt-0.5" />
                  <span className="font-semibold text-slate-650">Active support chat with teachers from Tonk office</span>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
