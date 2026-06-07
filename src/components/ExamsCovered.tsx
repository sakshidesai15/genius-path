import React from "react";
import { examsList, coursesList } from "../data";
import { ExamItem } from "../types";
import { ShieldCheck, Calendar, BookOpen, Clock, Award, ArrowUpRight, GraduationCap } from "lucide-react";

interface ExamsCoveredProps {
  onSelectCourse: (courseId: string) => void;
}

export default function ExamsCovered({ onSelectCourse }: ExamsCoveredProps) {
  const [activeCategory, setActiveCategory] = React.useState<"RPSC" | "RSMSSB">("RPSC");
  const [selectedExamId, setSelectedExamId] = React.useState<string | null>("ras");

  // Filter exams based on category
  const filteredExams = examsList.filter((exam) => exam.category === activeCategory);

  // Find selected exam details
  const selectedExam = examsList.find((exam) => exam.id === selectedExamId) || filteredExams[0];

  // Find courses matching selected exam
  const matchedCourses = coursesList.filter((c) => c.id.includes(selectedExam?.id) || c.examId === selectedExam?.id);

  return (
    <section id="exams" className="relative py-20 bg-white border-b border-slate-200/60 overflow-hidden">
      {/* Background abstract overlay */}
      <div className="absolute top-[20%] right-[-50px] w-96 h-96 bg-amber-500/5 rounded-full filter blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20">
              <span className="w-1.5 h-1.5 bg-[#F59E0B] rounded-full"></span>
              <span className="text-xs font-mono font-bold tracking-wider text-[#0F172A] uppercase">
                EXAMINATION SPECTRUM
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight text-[#0F172A]">
              Targeted State Exams Covered
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-light">
              We cover all prestige state administrative and subordinate exams. Click any card to explore comprehensive syllabus checklists and target coaching courses.
            </p>
          </div>

          {/* Tab buttons to switch RPSC and RSMSSB */}
          <div className="flex p-1 bg-slate-100 border border-slate-200 rounded-xl space-x-1 w-full md:w-auto self-start md:self-end">
            <button
              id="tab-rpsc"
              onClick={() => {
                setActiveCategory("RPSC");
                const firstExam = examsList.find((e) => e.category === "RPSC");
                if (firstExam) setSelectedExamId(firstExam.id);
              }}
              className={`flex-1 md:flex-none px-6 py-3 rounded-lg text-sm font-display font-bold transition-all cursor-pointer ${
                activeCategory === "RPSC"
                  ? "bg-[#0F172A] text-[#F59E0B] shadow-md"
                  : "text-slate-600 hover:text-[#0F172A]"
              }`}
            >
              RPSC Exams
            </button>
            <button
              id="tab-rsmssb"
              onClick={() => {
                setActiveCategory("RSMSSB");
                const firstExam = examsList.find((e) => e.category === "RSMSSB");
                if (firstExam) setSelectedExamId(firstExam.id);
              }}
              className={`flex-1 md:flex-none px-6 py-3 rounded-lg text-sm font-display font-bold transition-all cursor-pointer ${
                activeCategory === "RSMSSB"
                  ? "bg-[#0F172A] text-[#F59E0B] shadow-md"
                  : "text-slate-600 hover:text-[#0F172A]"
              }`}
            >
              RSMSSB Exams
            </button>
          </div>
        </div>

        {/* Dynamic Dual-column layout for detailed interactivity */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Exam Card list */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredExams.map((exam) => {
              const isSelected = selectedExamId === exam.id;
              return (
                <div
                  key={exam.id}
                  id={`exam-card-${exam.id}`}
                  onClick={() => setSelectedExamId(exam.id)}
                  className={`relative p-5 sm:p-6 rounded-2xl cursor-pointer border transition-all duration-300 ${
                    isSelected
                      ? "bg-slate-50 border-[#F59E0B] shadow-lg shadow-amber-500/5 ring-1 ring-[#F59E0B]/25"
                      : "bg-white border-slate-200/80 hover:bg-slate-50/50 hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono font-bold tracking-widest text-[#0F172A] uppercase px-2 py-0.5 rounded bg-amber-500/10 border border-amber-550/10">
                      {exam.category}
                    </span>
                    <span className="text-xs font-mono text-slate-500">{exam.duration}</span>
                  </div>

                  <h3 className="text-base sm:text-lg font-display font-bold text-[#0F172A] mt-4 group-hover:text-[#F59E0B]">
                    {exam.name.split(" (")[0]}
                  </h3>
                  {exam.name.includes("(") && (
                    <p className="text-xs text-[#F59E0B] font-mono mt-0.5 font-bold">
                      ({exam.name.split(" (")[1]}
                    </p>
                  )}

                  <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                    {exam.description}
                  </p>

                  <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-slate-450">
                      Papers: {exam.totalMarks} Marks scale
                    </span>
                    <span className="text-xs text-[#F59E0B] font-semibold flex items-center gap-1 group-hover:underline">
                      View Details <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Detailed Checklist + Recommended Classes Panel */}
          <div className="lg:col-span-5 bg-[#0F172A] border border-indigo-950/80 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl sticky top-24 text-white">
            {selectedExam ? (
              <>
                {/* Meta details header */}
                <div className="space-y-2 pb-4 border-b border-indigo-950/60">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded bg-amber-500/10 text-[#F59E0B] border border-amber-500/20 text-xs font-mono font-bold">
                      ACTIVE STATE SYLLABUS
                    </span>
                    <span className="text-xs font-mono text-slate-400">2026 Scheme</span>
                  </div>
                  <h3 id="panel-exam-name" className="text-xl sm:text-2xl font-display font-black text-white">
                    {selectedExam.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                    {selectedExam.description}
                  </p>
                </div>

                {/* Checklist Bullet Points */}
                <div className="space-y-3">
                  <p className="text-xs font-bold text-slate-400 font-mono uppercase tracking-wider font-semibold">
                    📌 Micro Syllabus Highlight Focus
                  </p>
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                    {selectedExam.syllabus.map((syl, i) => (
                      <div key={i} className="flex items-start space-x-2.5 p-2 bg-slate-950/45 border border-indigo-950 rounded-lg">
                        <Award className="h-4 w-4 text-[#F59E0B] shrink-0 mt-0.5" />
                        <span className="text-xs text-slate-200 font-sans">{syl}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Available Courses Box */}
                <div className="space-y-3 pt-2">
                  <p className="text-xs font-bold text-slate-400 font-mono uppercase tracking-wider font-semibold">
                    🎓 RECOMMENDED TARGET COURSES
                  </p>
                  
                  {matchedCourses.length > 0 ? (
                    matchedCourses.map((course) => (
                      <div 
                        key={course.id} 
                        className="p-4 rounded-xl bg-slate-950/70 border border-amber-500/20 flex flex-col justify-between gap-4 group/course"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="text-sm font-display font-extrabold text-white group-hover/course:text-[#F59E0B] transition-colors">
                              {course.title}
                            </h4>
                            <span className="text-xs font-bold text-[#F59E0B] font-mono shrink-0">
                              ₹{course.price}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-400 mt-1 font-sans">
                            By {course.faculty} &bull; {course.duration} ({course.lessonsCount} Lectures)
                          </p>
                        </div>
                        <button
                          id={`btn-course-enroll-${course.id}`}
                          onClick={() => onSelectCourse(course.id)}
                          className="w-full text-center py-2.5 rounded-lg bg-gradient-to-r from-amber-400 to-[#F59E0B] text-slate-950 font-display font-bold text-xs hover:from-amber-300 hover:to-amber-500 transition duration-350 cursor-pointer shadow-md shadow-amber-500/10"
                        >
                          Enroll / Try Master Demo Class
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="p-5 rounded-xl bg-slate-950/40 border border-indigo-950 text-center space-y-2">
                      <GraduationCap className="h-8 w-8 text-slate-500 mx-auto" />
                      <p className="text-xs text-slate-300">
                        General Rajasthan GK &amp; Current Affairs covers this exam syllabus.
                      </p>
                      <button 
                        id="btn-general-join"
                        onClick={() => onSelectCourse("c-ras-pre-mains")}
                        className="text-[#F59E0B] text-xs font-mono font-bold hover:underline cursor-pointer"
                      >
                        Explore RAS Foundation Class &rarr;
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="text-center py-12 text-slate-400 text-sm">
                Select an exam card to view details
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
