import React from "react";
import { ArrowLeft, BookOpen, Clock3, Sparkles, Search } from "lucide-react";
import { ExamItem, Course } from "../types";

interface PageCoursesProps {
  courses: Course[];
  exams: ExamItem[];
  onNavigate: (path: string) => void;
  onEnroll: (courseId: string) => void;
}

export default function PageCourses({ onNavigate }: PageCoursesProps) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const categories = ["All", "RAS PRE", "1st Grade", "2nd Grade", "CET Graduation", "CET 12th Level", "Patwari", "LDC", "VDO", "Assistant Professor"];

  return (
    <div className="bg-[#FAFBFD] min-h-screen pb-20">
      <section className="bg-gradient-to-r from-blue-850 via-[#1E40AF] to-blue-700 py-16 px-4 md:px-8 text-white text-center relative rounded-b-[2rem] shadow-md">
        <div className="absolute top-0 right-10 w-96 h-96 bg-white/5 rounded-full blur-[90px] pointer-events-none" />

        <div className="max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 border border-white/20 rounded text-xs text-white font-mono tracking-widest uppercase font-bold">
            <Sparkles className="h-4 w-4 text-amber-300 animate-pulse" /> Courses
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight text-white">
            Notes & Courses <span className="text-[#F59E0B]">Coming Soon</span>
          </h1>
          <p className="text-blue-100 text-xs sm:text-sm md:text-base max-w-2xl mx-auto font-medium">
            We are building the course and notes library now. The first batches will be added here when they are ready.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-8 py-8 -mt-8 relative z-20 space-y-4">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-4 sm:p-6 space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search target courses by name, faculty or subject focus..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 focus:border-[#1E40AF] focus:bg-white focus:outline-none rounded-xl text-xs sm:text-sm font-sans placeholder-slate-400 text-slate-900 transition font-medium"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-mono font-black text-slate-400 uppercase tracking-widest block">
              Filter Course Packages By Target Exam:
            </label>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition border cursor-default ${
                    cat === "All"
                      ? "bg-[#1E40AF] border-[#1E40AF] text-white shadow-sm"
                      : "bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-3xl shadow-lg p-8 sm:p-10 text-center space-y-6 max-w-3xl mx-auto">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center">
            <BookOpen className="h-8 w-8 text-[#1E40AF]" />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">Courses and notes are coming soon</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              The search and filter controls are here, but the actual course cards and notes are not live yet.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs font-mono font-bold text-slate-500">
            <Clock3 className="h-4 w-4 text-[#F59E0B]" />
            Coming soon
          </div>

          <button
            onClick={() => onNavigate("/")}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1E40AF] text-white font-bold text-sm hover:bg-blue-700 transition"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </button>
        </div>
      </section>
    </div>
  );
}
