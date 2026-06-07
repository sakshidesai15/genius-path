import React from "react";
import { 
  BookOpen, 
  Clock, 
  TrendingUp, 
  Play, 
  HelpCircle, 
  Download,
  Laptop, 
  FileText, 
  CheckSquare, 
  Award, 
  Sparkles,
  CheckCircle,
  FileSpreadsheet,
  Tv,
  BellRing
} from "lucide-react";
import { Course } from "../types";

interface PageDashboardProps {
  studentName: string;
  courses: Course[];
  onNavigate: (path: string) => void;
  onLogout: () => void;
}

export default function PageDashboard({ 
  studentName, 
  courses, 
  onNavigate,
  onLogout 
}: PageDashboardProps) {

  const [activeTab, setActiveTab] = React.useState<"prep" | "courses" | "streams">("prep");
  const [syllabusTasks, setSyllabusTasks] = React.useState([
    { id: 1, text: "Read Ancient Rajasthan Art PDF chapters", done: true },
    { id: 2, text: "Unlock RAS prelims Daily current affairs test series-4", done: false },
    { id: 3, text: "Write descriptive answer on Mewar dynastic integration", done: false },
    { id: 4, text: "View Er. Mahendra algebra shortcut tricks recorded video", done: true }
  ]);

  const [customCourseIds, setCustomCourseIds] = React.useState<string[]>([]);

  React.useEffect(() => {
    // Populate simple local-state courses if student clicked "Enroll" previously
    const storedEnrolled = JSON.parse(localStorage.getItem("genius_path_enrolled") || "[]");
    if (storedEnrolled.length > 0) {
      setCustomCourseIds(storedEnrolled);
    } else {
      // By default have them enrolled in the first 2 courses for beautiful initialization
      const firstTwo = courses.slice(0, 2).map(c => c.id);
      setCustomCourseIds(firstTwo);
    }
  }, [courses]);

  const toggleTask = (id: number) => {
    setSyllabusTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const enrolledCourses = courses.filter(c => customCourseIds.includes(c.id));

  return (
    <div className="bg-[#FAFBFD] min-h-screen pb-20 font-sans">
      
      {/* DESK HEADER BAR - Royal Blue Gradient */}
      <section className="bg-gradient-to-r from-blue-850 via-[#1E40AF] to-blue-700 py-12 px-4 md:px-8 text-white relative rounded-b-[2rem] shadow-md border-b-0">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <span className="text-[10px] font-mono text-[#F59E0B] tracking-widest font-black uppercase bg-white/10 border border-white/20 px-2.5 py-0.5 rounded">
              Aspirant Workspace Account
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-white">
              Swayamvar Prep Desk: <span className="text-[#F59E0B] font-extrabold">{studentName}</span>
            </h1>
            <p className="text-blue-105 text-blue-100 text-xs sm:text-sm font-medium font-sans">
              Jaipur Division Hybrid Student Account • Active Session Code S-GP-{Date.now().toString().slice(-4)}
            </p>
          </div>

          <div className="flex gap-2 shrink-0">
            <button
               onClick={() => onNavigate("/e-classroom")}
               className="px-4 py-2 text-xs font-bold bg-[#F59E0B] hover:bg-amber-500 text-slate-950 font-mono tracking-wide rounded-xl shadow-sm cursor-pointer inline-flex items-center gap-1.5 border-none"
            >
              <Tv className="h-4 w-4 animate-bounce shrink-0" /> ENTER E-CLASSROOM
            </button>
            <button
              onClick={onLogout}
              className="px-3.5 py-2 text-xs font-bold border border-white/20 bg-white/10 hover:bg-white/20 text-white rounded-xl cursor-pointer"
            >
              Sign out
            </button>
          </div>
        </div>
      </section>

      {/* CORE WORKSPACE TABS */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-8 relative z-20">
        <div className="flex border-b border-slate-200">
          <button
            onClick={() => setActiveTab("prep")}
            className={`py-3 px-5 text-xs sm:text-sm font-bold tracking-wide transition border-b-2 cursor-pointer ${
              activeTab === "prep"
                ? "border-[#1E40AF] text-[#1E40AF] font-bold"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            My Prep Desk (Checklist)
          </button>
          <button
            onClick={() => setActiveTab("courses")}
            className={`py-3 px-5 text-xs sm:text-sm font-bold tracking-wide transition border-b-2 cursor-pointer ${
              activeTab === "courses"
                ? "border-[#1E40AF] text-[#1E40AF] font-bold"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            My Video Courses ({enrolledCourses.length})
          </button>
          <button
            onClick={() => setActiveTab("streams")}
            className={`py-3 px-5 text-xs sm:text-sm font-bold tracking-wide transition border-b-2 cursor-pointer ${
              activeTab === "streams"
                ? "border-[#1E40AF] text-[#1E40AF] font-bold"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            Active Weekly Streams
          </button>
        </div>

        {/* TAB WORKSPACE PANEL */}
        <div className="mt-8">
          
          {/* TAB 1: PREP CHECKLISTS */}
          {activeTab === "prep" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Daily Checklist */}
              <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                  <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                    <CheckSquare className="h-5 w-5 text-[#1E40AF]" /> Syllabus Checklist Objectives
                  </h3>
                  <span className="text-[10px] font-mono text-slate-400 font-extrabold uppercase tracking-wide">Click to toggle</span>
                </div>

                <div className="space-y-3">
                  {syllabusTasks.map((t) => (
                    <div 
                      key={t.id}
                      onClick={() => toggleTask(t.id)}
                      className={`p-3.5 rounded-xl border transition flex items-center gap-3 cursor-pointer ${
                        t.done 
                          ? "bg-slate-50 border-slate-150 opacity-80" 
                          : "bg-white border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      <input 
                        type="checkbox"
                        checked={t.done}
                        readOnly
                        className="rounded text-[#1E40AF] focus:ring-0 h-4.5 w-4.5 bg-white border-slate-300"
                      />
                      <span className={`text-xs sm:text-sm font-semibold tracking-wide ${t.done ? "line-through text-slate-450 text-slate-400 font-normal" : "text-slate-800"}`}>
                        {t.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Study stats sidebar - White panel with soft shadows */}
              <div className="lg:col-span-5 space-y-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-205 border-slate-200 shadow-md space-y-4 text-slate-800">
                  <h4 className="font-extrabold text-sm uppercase tracking-tight flex items-center gap-1.5 font-sans text-slate-900">
                    <TrendingUp className="h-5 w-5 text-[#1E40AF]" /> Progress tracker
                  </h4>
                  <div className="space-y-3 font-mono text-xs text-slate-700">
                    <div className="flex justify-between items-center">
                      <span>Course Completion rate:</span>
                      <span className="text-slate-900 font-black">42%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Daily study streak:</span>
                      <span className="text-[#1E40AF] font-bold">12 Days</span>
                    </div>
                  </div>
                  
                  {/* progress visualization line */}
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-500 to-[#1E40AF] w-[42%]" />
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: MY VIDEO COURSES */}
          {activeTab === "courses" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="font-extrabold text-slate-900 text-base">Your Active Subscriptions ({enrolledCourses.length})</h3>
                <button 
                  onClick={() => onNavigate("/courses")}
                  className="text-xs font-bold text-[#1E40AF] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  Explore Course Catalogues &rarr;
                </button>
              </div>

              {enrolledCourses.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {enrolledCourses.map((c) => (
                    <div key={c.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between overflow-hidden relative group">
                      
                      <div className="space-y-3">
                        <div className="flex justify-between items-center text-[10px] font-mono">
                          <span className="text-[#1E40AF] font-black uppercase tracking-wider bg-blue-50 px-2 py-0.5 rounded border border-blue-100">{c.examId} CORE</span>
                          <span className="font-bold text-slate-500">Lecturer: {c.faculty}</span>
                        </div>

                        <h4 className="font-extrabold text-slate-950 text-base leading-snug group-hover:text-[#1E40AF] transition line-clamp-1 font-sans">
                          {c.title}
                        </h4>

                        <div className="space-y-1.5 font-sans pt-1">
                          <div className="flex justify-between items-center text-[10px] text-slate-450 text-slate-400 font-bold">
                            <span>LECTURES COMPLETE</span>
                            <span className="font-mono text-slate-850 text-slate-800 font-bold">18 / {c.lessonsCount}</span>
                          </div>
                          <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-blue-500 to-[#1E40AF] w-[35%]" />
                          </div>
                        </div>
                      </div>

                      <div className="border-t border-slate-100 pt-4 mt-5 flex justify-between items-center">
                        <span className="text-[10px] text-slate-400 font-mono font-bold">RPSC Syllabus synced</span>
                        <button
                          onClick={() => onNavigate("/e-classroom")}
                          className="px-4 py-2 bg-[#1E40AF] hover:bg-blue-800 text-white rounded-lg text-xs font-bold transition inline-flex items-center gap-1 cursor-pointer border-none shadow-xs"
                        >
                          <Play className="h-3 w-3 fill-current text-white" /> Play Chapter
                        </button>
                      </div>

                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 bg-white border border-slate-200 rounded-2xl max-w-sm mx-auto space-y-4 p-6 shadow-xs">
                  <Laptop className="h-10 w-10 text-slate-300 mx-auto" />
                  <h4 className="font-bold text-slate-900">No Active Video Courses</h4>
                  <p className="text-xs text-slate-500 leading-normal font-medium">
                    Enroll in any exam package to begin watching hybrid studio classes instantly.
                  </p>
                  <button
                    onClick={() => onNavigate("/courses")}
                    className="px-4 py-2.5 bg-[#1E40AF] hover:bg-blue-800 text-white rounded-lg text-xs font-black cursor-pointer border-none shadow-sm"
                  >
                    View course catalog
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: STREAMS SCHEDULE */}
          {activeTab === "streams" && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-3">
                <h3 className="font-extrabold text-slate-900 text-base">Jaipur Live Stream Schedule</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4 relative flex flex-col justify-between">
                  <div className="absolute top-4 right-4 bg-emerald-50 text-emerald-700 text-[10px] font-mono py-0.5 px-2.5 rounded border border-emerald-200 font-bold tracking-wide">
                    ● ACTIVE STREAM NOW
                  </div>

                  <div className="space-y-2">
                    <span className="text-[9px] font-mono text-slate-400 uppercase font-bold tracking-wider">Class 1 • Live from Jaipur Studio 3</span>
                    <h4 className="font-extrabold text-slate-900 text-sm sm:text-base leading-tight font-sans">
                      Mains Answer Drafting & Graphics Integration Method
                    </h4>
                    <p className="text-xs text-slate-505 text-slate-500 leading-normal font-sans font-medium">Instructor: D.K. Meena (Founder) • Live questions welcome during streams!</p>
                  </div>

                  <button
                    onClick={() => onNavigate("/e-classroom")}
                    className="w-full mt-2 py-3 bg-[#1E40AF] hover:bg-blue-800 text-white font-bold text-xs rounded-xl transition inline-flex items-center justify-center gap-1.5 cursor-pointer border-none shadow-xs"
                  >
                    <Tv className="h-4 w-4 text-white" /> Enter Live Stream Desk
                  </button>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between opacity-80">
                  <div className="space-y-2">
                    <span className="text-[9px] font-mono text-slate-400 uppercase font-bold tracking-wider">Class 2 • June 09, 09:30 AM</span>
                    <h4 className="font-extrabold text-slate-900 text-sm sm:text-base leading-tight font-sans">
                      Rajasthan Aravalli Rivers Geomorphic drainage basin watersheds
                    </h4>
                    <p className="text-xs text-slate-500 leading-normal font-sans font-medium">Instructor: Dr. Sanjay Sharma • Notes PDF pre-released in Cloud Depots.</p>
                  </div>

                  <button
                    disabled
                    className="w-full mt-2 py-2.5 bg-slate-100 text-slate-400 font-bold text-xs rounded-xl cursor-not-allowed border-none"
                  >
                    Starts in 2 Days
                  </button>
                </div>

              </div>
            </div>
          )}

        </div>
      </section>

    </div>
  );
}
