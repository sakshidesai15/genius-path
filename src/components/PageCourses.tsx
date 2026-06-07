import React from "react";
import { Search, Sparkles, Clock, BookOpen, Star, HelpCircle, Trophy, BookMarked, MonitorPlay } from "lucide-react";
import { Course, ExamItem } from "../types";

interface PageCoursesProps {
  courses: Course[];
  exams: ExamItem[];
  onNavigate: (path: string) => void;
  onEnroll: (courseId: string) => void;
}

export default function PageCourses({ 
  courses, 
  exams, 
  onNavigate,
  onEnroll 
}: PageCoursesProps) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState<string>("All");

  const categories = [
    "All",
    "RAS",
    "1st Grade",
    "2nd Grade",
    "CET Graduation",
    "CET 12th Level",
    "Patwari",
    "LDC",
    "VDO",
    "Assistant Professor"
  ];

  // Map database exams id to simplified menu categories for RPSC/RSMSSB taxonomy
  const filteredCourses = courses.filter((course) => {
    // 1. Filter by search query
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          course.faculty.toLowerCase().includes(searchQuery.toLowerCase());
    
    // 2. Filter by category click
    if (selectedCategory === "All") return matchesSearch;
    
    // Map course.examId matching checks
    const examKeyword = selectedCategory.toLowerCase();
    
    let matchesCategory = false;
    if (examKeyword === "ras") {
      matchesCategory = course.examId === "ras";
    } else if (examKeyword === "1st grade") {
      matchesCategory = course.examId === "rpsc-1st-grade" || course.examId === "school-lecturer";
    } else if (examKeyword === "2nd grade") {
      matchesCategory = course.examId === "rpsc-2nd-grade";
    } else if (examKeyword === "cet graduation") {
      matchesCategory = course.examId === "cet-graduation";
    } else if (examKeyword === "cet 12th level") {
      matchesCategory = course.examId === "cet-12th";
    } else if (examKeyword === "patwari") {
      matchesCategory = course.examId === "patwari";
    } else if (examKeyword === "ldc") {
      matchesCategory = course.examId === "ldc" || course.examId === "junior-assistant";
    } else if (examKeyword === "vdo") {
      matchesCategory = course.examId === "vdo";
    } else if (examKeyword === "assistant professor") {
      matchesCategory = course.examId === "assistant-professor";
    }

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-[#FAFBFD] min-h-screen pb-20">
      {/* Top Banner section - Royal Blue Gradient */}
      <section className="bg-gradient-to-r from-blue-850 via-[#1E40AF] to-blue-700 py-16 px-4 md:px-8 text-white text-center relative overflow-hidden rounded-b-[2rem] shadow-md">
        <div className="absolute top-0 right-10 w-96 h-96 bg-white/5 rounded-full blur-[90px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 border border-white/20 rounded text-xs text-amber-300 font-mono tracking-widest uppercase font-bold">
            <Sparkles className="h-3 w-3 text-[#F59E0B]" /> State Certified Pedagogy
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight text-white">
            Elite Civil Services <span className="text-[#F59E0B]">Coaching Modules</span>
          </h1>
          <p className="text-blue-100 text-xs sm:text-sm md:text-base max-w-2xl mx-auto font-medium">
            Acquire systemic conceptual strength. Explore curated syllabus blueprints, dedicated sectional mock indices, and personalized interview mentoring structures.
          </p>
        </div>
      </section>

      {/* Course Search & Filter Bar */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-8 -mt-8 relative z-20">
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-lg p-5 sm:p-6 space-y-5">
          {/* Search Row */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search target courses by name, faculty or subject focus..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 focus:border-[#1E40AF] focus:bg-white focus:outline-hidden rounded-xl text-xs sm:text-sm font-sans placeholder-slate-400 text-slate-900 transition font-medium"
            />
          </div>

          {/* Categories Grid Tab Scroller */}
          <div className="space-y-2">
            <label className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
              Filter Course Packages By Target Exam:
            </label>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition border cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-[#1E40AF] border-[#1E40AF] text-white shadow-sm"
                      : "bg-slate-50 border-slate-150 text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Courses Display Grid */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course) => (
              <div 
                key={course.id}
                className="rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col group"
              >
                {/* Visual header - Royal Blue */}
                <div className="p-6 bg-[#1E40AF] text-white relative">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-white/5 rounded-full blur-lg pointer-events-none" />
                  
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[9px] sm:text-[10px] font-mono tracking-wider text-amber-300 font-extrabold uppercase bg-white/10 px-2.5 py-0.5 rounded">
                      Category: {course.examId.toUpperCase()}
                    </span>
                    <span className="text-[9px] font-mono text-white flex items-center gap-1 bg-white/10 px-2 py-0.5 rounded font-bold">
                      <Star className="h-3 w-3 text-[#F59E0B] fill-current shrink-0" />
                      {course.rating}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-black tracking-tight text-white group-hover:text-amber-300 transition duration-150 line-clamp-1">
                    {course.title}
                  </h3>
                  <p className="text-xs text-blue-150 mt-1 font-sans">
                    Mentor: <strong className="text-white font-extrabold">{course.faculty}</strong>
                  </p>
                </div>

                {/* Info block */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-4 bg-white">
                    <div className="grid grid-cols-2 gap-2 text-xs font-sans text-slate-600 border-b border-slate-50 pb-3">
                      <div className="flex items-center gap-1.5 font-medium">
                        <Clock className="w-4 h-4 text-slate-400" />
                        <span>{course.duration} Batch</span>
                      </div>
                      <div className="flex items-center gap-1.5 justify-end font-medium">
                        <BookOpen className="w-4 h-4 text-slate-400" />
                        <span>{course.lessonsCount} Video Chapters</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <p className="text-[10px] font-mono font-black text-slate-400 uppercase tracking-widest">
                        What you will unlock:
                      </p>
                      <ul className="space-y-1.5">
                        {course.features.map((feat, i) => (
                          <li key={i} className="text-xs text-slate-600 flex items-start gap-1.5 leading-relaxed font-medium">
                            <span className="h-1.5 w-1.5 bg-[#1E40AF] rounded-full shrink-0 mt-2" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Pricing row */}
                  <div className="border-t border-slate-100 pt-5 flex items-center justify-between">
                    <div>
                      <div className="text-[11px] text-slate-405 text-slate-405 text-slate-400 line-through font-mono">₹{course.originalPrice}</div>
                      <div className="text-2xl font-black text-slate-900">₹{course.price}</div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => onNavigate(`/courses/${course.id}`)}
                        className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-lg transition"
                      >
                        Syllabus
                      </button>
                      <button
                        onClick={() => onEnroll(course.id)}
                        className="px-4 py-2 bg-[#F59E0B] hover:bg-amber-500 text-slate-950 text-xs font-bold rounded-lg shadow-sm active:scale-95 transition cursor-pointer"
                      >
                        Enroll Now
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white border border-slate-200 rounded-2xl max-w-lg mx-auto p-8 space-y-4">
            <HelpCircle className="h-12 w-12 text-slate-350 mx-auto" />
            <h3 className="text-lg font-bold text-slate-900">No Courses Match Selection</h3>
            <p className="text-xs text-slate-500 font-medium">
              We are currently adding new Rajasthan-specific syllabus revisions. Try selecting "All" or searching other keywords.
            </p>
            <button
              onClick={() => { setSelectedCategory("All"); setSearchQuery(""); }}
              className="px-4 py-2 bg-[#1E40AF] text-white rounded-lg text-xs font-bold transition"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
