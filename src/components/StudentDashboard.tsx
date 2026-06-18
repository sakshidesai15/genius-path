import React from "react";
import {
  BookOpen, Video, ClipboardList, Download, Calendar,
  BarChart3, Award, User, Flame, Play, Clock, CheckCircle,
  ChevronRight, ArrowRight, HelpCircle, CheckSquare, RefreshCw,
  AwardIcon, UserCheck, ShieldCheck, Mail, Phone, MapPin
} from "lucide-react";
import { coursesList, mockTestsList, currentAffairsList, mcqsList, youtubeLessons } from "../data";

interface StudentDashboardProps {
  studentName: string;
  selectedExamId: string;
  onLogout: () => void;
}

export default function StudentDashboard({
  studentName = "Aspirant",
  selectedExamId = "ras",
  onLogout
}: StudentDashboardProps) {

  const [activeTab, setActiveTab] = React.useState<"courses" | "live" | "test" | "downloads" | "ca" | "analytics" | "certificates" | "profile">("courses");

  // Tab array
  const tabs = [
    { id: "courses", label: "My Courses", icon: BookOpen },
    { id: "live", label: "Live Classes", icon: Video },
    { id: "test", label: "Test Series", icon: ClipboardList },
    { id: "downloads", label: "Downloads", icon: Download },
    { id: "ca", label: "Current Affairs", icon: Calendar },
    { id: "analytics", label: "Performance Analytics", icon: BarChart3 },
    { id: "certificates", label: "Certificates", icon: Award },
    { id: "profile", label: "Profile", icon: User },
  ] as const;

  // Active Lecture state
  const [isPlayingLecture, setIsPlayingLecture] = React.useState(false);
  const [lectureSlide, setLectureSlide] = React.useState(1);
  const [videoChats, setVideoChats] = React.useState<string[]>([
    "Sunita: Jai Hind Sir, the Mewar classification notes are awesome!",
    "Ramesh: Is this slide applicable for RPSC 1st grade too?",
    "Vinay: Very clear diagrammatic representations."
  ]);

  // Live chat update simulation
  React.useEffect(() => {
    let interval: any;
    if (isPlayingLecture && activeTab === "live") {
      interval = setInterval(() => {
        setVideoChats((prev) => {
          const names = ["Prem Meena", "Arti Sen", "Raghuvir", "Monika Sharma", "Tarun Yadav"];
          const msgs = [
            "Satyanarayan Rao committee set the High Court in Jodhpur, right?",
            "Yes! Agriculture department was granted to Bharatpur division.",
            "Amazing. Quick Revision cheat codes are very helpful.",
            "Which year did stage 7 complete?",
            "1 Nov 1956 is correct, buddies."
          ];
          const randomName = names[Math.floor(Math.random() * names.length)];
          const randomMsg = msgs[Math.floor(Math.random() * msgs.length)];
          const update = [...prev, `${randomName}: ${randomMsg}`];
          return update.slice(-4);
        });
        setLectureSlide((prev) => (prev < 4 ? prev + 1 : 1));
      }, 4000);
    }
    return () => clearInterval(interval);
  }, [isPlayingLecture, activeTab]);

  // Interactive Live Quiz/Test Simulation
  const [activeTestId, setActiveTestId] = React.useState<string | null>(null);
  const [testQuestions, setTestQuestions] = React.useState<any[]>([]);
  const [currentTestQIdx, setCurrentTestQIdx] = React.useState(0);
  const [selectedAnswers, setSelectedAnswers] = React.useState<{ [key: number]: number }>({});
  const [testSubmitted, setTestSubmitted] = React.useState(false);
  const [testResult, setTestResult] = React.useState<{ score: number; total: number } | null>(null);

  const startMockTest = (testId: string) => {
    setActiveTestId(testId);
    // Take MCQs from data for simulation
    setTestQuestions(mcqsList);
    setCurrentTestQIdx(0);
    setSelectedAnswers({});
    setTestSubmitted(false);
    setTestResult(null);
  };

  const handleSelectTestAnswer = (optionIndex: number) => {
    if (testSubmitted) return;
    setSelectedAnswers({
      ...selectedAnswers,
      [currentTestQIdx]: optionIndex
    });
  };

  const submitMockTestAnswers = () => {
    let score = 0;
    testQuestions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctOptionIndex) {
        score += 1;
      }
    });
    setTestSubmitted(true);
    setTestResult({
      score: score,
      total: testQuestions.length
    });
  };

  // Downloads simulation state
  const [downloadSuccessItem, setDownloadSuccessItem] = React.useState<string | null>(null);
  const triggerDownload = (itemName: string) => {
    setDownloadSuccessItem(itemName);
    setTimeout(() => {
      setDownloadSuccessItem(null);
    }, 3000);
  };

  // Profile Edit fields
  const [profileSSO, setProfileSSO] = React.useState("SSO_GENIUS_2026");
  const [profileEmail, setProfileEmail] = React.useState("Officialgeniuspath@gmail.com");
  const [profilePhone, setProfilePhone] = React.useState("+91 7340009420");
  const [profileDivision, setProfileDivision] = React.useState("Tonk Division");
  const [profileTargetYear, setProfileTargetYear] = React.useState("2026");
  const [profileSuccessState, setProfileSuccessState] = React.useState(false);

  const saveProfileSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSuccessState(true);
    setTimeout(() => setProfileSuccessState(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fadeIn">

      {/* Dynamic Header Badge with Selection Statistics */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between p-6 rounded-3xl bg-[#0F172A] border border-[#F59E0B]/25 shadow-xl text-white gap-4 relative overflow-hidden">
        <div className="absolute top-[-30px] right-[-30px] w-48 h-48 bg-[#F59E0B]/5 rounded-full filter blur-xl"></div>

        <div className="space-y-1 relative z-10">
          <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded bg-amber-500/10 text-[#F59E0B] border border-amber-500/20 text-xs font-mono font-bold uppercase tracking-wider">
            <Flame className="w-3.5 h-3.5 fill-[#F59E0B] stroke-none animate-pulse" /> Live Student Workspace
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-black text-white">
            Welcome Back, {studentName}!
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 font-sans font-light">
            Keep crushing your target RPSC &amp; RSMSSB goals. Current syllabus progress benchmark: <span className="text-[#F59E0B] font-bold">84% completed</span>.
          </p>
        </div>

        <div className="flex gap-3 relative z-10 shrink-0">
          <button
            onClick={onLogout}
            className="px-4 py-2 text-xs font-mono font-bold text-rose-400 bg-rose-500/10 hover:bg-rose-550 hover:text-white rounded-xl border border-rose-500/20 transition cursor-pointer"
          >
            Log Out / Exit
          </button>
        </div>
      </div>

      {/* Grid wrapper for Workspace tabs navigation & content views */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        {/* Left column: Quick Tab select list */}
        <div className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl p-4 space-y-1.5 shadow-sm">
          <p className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest px-3.5 mb-2.5">
            ✏️ WORKSPACE MODULES
          </p>
          <nav className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    // Reset active test when changing tab
                    if (tab.id !== "test") {
                      setActiveTestId(null);
                    }
                  }}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-sans font-semibold transition-all cursor-pointer ${isSelected
                    ? "bg-[#0F172A] text-[#F59E0B] shadow-md shadow-amber-500/5 border-l-4 border-[#F59E0B]"
                    : "text-slate-650 hover:bg-slate-50 hover:text-[#0F172A]"
                    }`}
                >
                  <Icon className={`h-4.5 w-4.5 shrink-0 ${isSelected ? "text-[#F59E0B]" : "text-slate-400"}`} />
                  <span className="flex-1 text-left">{tab.label}</span>
                  <ChevronRight className={`h-4 w-4 shrink-0 transition ${isSelected ? "opacity-100" : "opacity-0"}`} />
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right column: Dynamic panel contents based on active tab selection */}
        <div className="lg:col-span-9 space-y-6">

          {/* ==================== 1. MY COURSES TAB ==================== */}
          {activeTab === "courses" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-slate-200 pb-4">
                <h3 className="text-xl font-display font-black text-[#0F172A]">My Subscribed Courses</h3>
                <p className="text-xs text-slate-500 mt-1">Review active, self-paced syllabus batches customized to your SSO selection indices.</p>
              </div>

              {/* Course items stack */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {coursesList.map((course) => (
                  <div key={course.id} className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] uppercase font-mono font-bold text-[#F59E0B] bg-slate-100 px-2 py-0.5 rounded border border-amber-500/10">
                          {selectedExamId.toUpperCase()} Target Series
                        </span>
                        <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                          <span className="w-2 h-2 rounded bg-emerald-500 inline-block animate-ping"></span> Active
                        </span>
                      </div>

                      <h4 className="text-base font-display font-extrabold text-[#0F172A]">
                        {course.title}
                      </h4>
                      <p className="text-xs text-slate-500">
                        Lead Instructor: <span className="text-[#0F172A] font-bold">{course.faculty}</span>
                      </p>

                      {/* Interactive Syllabus Checklist bullets */}
                      <ul className="space-y-1.5 pt-2">
                        {course.features.slice(0, 3).map((feat, idx) => (
                          <li key={idx} className="text-xs text-slate-600 flex items-start gap-2">
                            <span className="text-emerald-500 font-bold">&#10003;</span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs font-mono text-slate-400">
                        {course.lessonsCount} Total Lectures Completed
                      </span>
                      <button
                        onClick={() => {
                          setActiveTab("live");
                          setIsPlayingLecture(true);
                        }}
                        className="px-4 py-2.5 rounded-xl bg-[#0F172A] text-[#F59E0B] hover:bg-slate-900 text-xs font-display font-bold transition flex items-center gap-1.5 cursor-pointer"
                      >
                        <Play className="h-3.5 w-3.5 fill-[#F59E0B]" />
                        <span>Resume Lesson</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================== 2. LIVE CLASSES TAB ==================== */}
          {activeTab === "live" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-slate-200 pb-4">
                <h3 className="text-xl font-display font-black text-[#0F172A]">Digital Chalk Classroom</h3>
                <p className="text-xs text-slate-500 mt-1">Simultaneous daily audio lectures and blackboard outlines curated from model RPSC structures.</p>
              </div>

              <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] bg-red-100 text-red-700 font-mono font-bold px-2 py-0.5 rounded border border-red-200 inline-flex items-center gap-1 animate-pulse">
                      🔴 COMMENCING BROADCAMP NOW
                    </span>
                    <h4 className="text-base font-display font-bold text-[#0F172A] mt-1">
                      Rajasthan Administration &amp; Financial Schemes (In-Depth)
                    </h4>
                  </div>
                  <span className="text-xs font-mono text-slate-500">
                    Host: <span className="font-bold text-[#F59E0B]">Hari Ram Gurjar (Geography & Polity)</span>
                  </span>
                </div>

                {/* Chalkboard Display screen */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                  <div className="md:col-span-8 aspect-video bg-[#0F172A] rounded-2xl border border-slate-800 flex flex-col justify-between p-5 relative overflow-hidden text-slate-200 font-sans">
                    {isPlayingLecture ? (
                      <>
                        <div className="space-y-4 animate-fadeIn my-auto">
                          <p className="text-xs text-[#F59E0B] font-mono border-b border-indigo-900 pb-2 uppercase tracking-wider">
                            BOARD SLIDE {lectureSlide}: State Social Security Framework
                          </p>

                          {lectureSlide === 1 && (
                            <div className="space-y-2">
                              <h5 className="text-sm font-bold text-white">⭐ Devnarayan Scooty Vitaran Scheme (2026)</h5>
                              <p className="text-xs text-slate-300">Intended to encourage girl child education across MBC castes (Gujjar, Raika).</p>
                              <p className="text-xs text-[#F59E0B] font-semibold">Eligibility: Minimum 75% in 12th state board exam.</p>
                            </div>
                          )}

                          {lectureSlide === 2 && (
                            <div className="space-y-2 animate-fadeIn">
                              <h5 className="text-sm font-bold text-white">⭐ Mukhyamantri Chiranjeevi Swasthya Beema Update</h5>
                              <p className="text-xs text-slate-300">Coverage expanded under uniform central directives with ABHA unique ID integration.</p>
                              <p className="text-xs text-[#F59E0B] font-mono">Exam point: Direct benefit settlement timeline set to 7 business days.</p>
                            </div>
                          )}

                          {lectureSlide === 3 && (
                            <div className="space-y-2 animate-fadeIn">
                              <h5 className="text-sm font-bold text-white">⭐ Rajasthan iStart Rural Innovation Grants</h5>
                              <p className="text-xs text-slate-300">Targeting young rural startup ideations. Qualified college groups get 5L grants.</p>
                              <p className="text-xs text-slate-400">Database node: Mentored via local district DIET portals.</p>
                            </div>
                          )}

                          {lectureSlide === 4 && (
                            <div className="space-y-2 animate-fadeIn">
                              <h5 className="text-sm font-bold text-white">⭐ Indira Gandhi Shahri Rozgar Guarantee Scheme</h5>
                              <p className="text-xs text-slate-300">Guarantees 125 days of structured manual work in urban municipal belts.</p>
                              <p className="text-xs text-emerald-400 font-semibold font-mono">Critical: Administered via standard local urban body indices.</p>
                            </div>
                          )}
                        </div>

                        <div className="flex items-center justify-between text-xs font-mono pt-4 border-t border-indigo-950 text-slate-400">
                          <span className="flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Streaming 128kbps Standard
                          </span>
                          <button
                            onClick={() => setIsPlayingLecture(false)}
                            className="text-rose-450 font-bold hover:underline"
                          >
                            Pause Streaming
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="absolute inset-0 bg-slate-950 flex flex-col justify-center items-center p-6 space-y-4 text-center">
                        <div className="w-12 h-12 rounded-full bg-amber-500/10 text-[#F59E0B] flex items-center justify-center border border-amber-500/20">
                          <Video className="w-6 h-6 animate-pulse" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-white">Live Chalkboard Stream Interrupted</p>
                          <p className="text-[11px] text-slate-400 mt-0.5">Enter active stream to see current slide outlines &amp; discussions.</p>
                        </div>
                        <button
                          onClick={() => setIsPlayingLecture(true)}
                          className="px-5 py-2 rounded-xl bg-[#F59E0B] hover:bg-amber-600 text-slate-950 font-display font-bold text-xs"
                        >
                          Launch Presentation Broadcaster
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Comments log */}
                  <div className="md:col-span-4 bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col justify-between max-h-56 md:max-h-none">
                    <p className="text-[10px] font-mono text-slate-400 font-bold uppercase border-b border-slate-200 pb-1.5">
                      💬 AUDIENCE DISCUSSIONS
                    </p>
                    <div className="space-y-2 overflow-y-auto my-2 flex-1 max-h-28 md:max-h-48 pr-1">
                      {videoChats.map((c, idx) => (
                        <div key={idx} className="text-[10px] sm:text-xs font-mono bg-white border border-slate-200 p-2 rounded-lg">
                          <span className="text-[#F59E0B] font-bold">{c.split(": ")[0]}:</span> {c.split(": ")[1]}
                        </div>
                      ))}
                    </div>
                  <p className="text-[9px] text-slate-400 font-mono italic">
                      Stream synched. Auto refreshes every 4 seconds.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                  <div>
                    <h4 className="text-base font-display font-black text-[#0F172A]">Creator YouTube Library</h4>
                    <p className="text-xs text-slate-500 mt-1">
                      Best place for your own YouTube links: lesson previews, revision clips, and strategy videos.
                    </p>
                  </div>
                  <a
                    href="https://youtube.com/genius_path_rpsc"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-mono font-bold text-[#1E40AF] hover:underline"
                  >
                    Open channel
                  </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {youtubeLessons.map((video) => (
                    <a
                      key={video.id}
                      href={video.youtubeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 hover:border-[#1E40AF] hover:shadow-md transition"
                    >
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#1E40AF] bg-blue-50 border border-blue-100 px-2 py-0.5 rounded">
                          {video.tag}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">{video.duration}</span>
                      </div>
                      <h5 className="font-extrabold text-slate-900 text-sm leading-snug group-hover:text-[#1E40AF] transition">
                        {video.title}
                      </h5>
                      <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                        {video.description}
                      </p>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ==================== 3. TEST SERIES TAB ==================== */}
          {activeTab === "test" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-slate-200 pb-4">
                <h3 className="text-xl font-display font-black text-[#0F172A]">Syllabus-Standard Mock Test Series</h3>
                <p className="text-xs text-slate-500 mt-1">Realistic assessment panel simulating official RPSC &amp; RSMSSB question densities and weight guidelines.</p>
              </div>

              {!activeTestId ? (
                /* Test Catalog Selection */
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {mockTestsList.map((test) => (
                    <div key={test.id} className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between space-y-4 hover:border-amber-500/30 transition">
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="px-2 py-0.5 bg-slate-100 border text-[9px] font-mono font-bold rounded">
                            {test.examCategory} Core Mock
                          </span>
                          <span className="text-xs font-mono text-slate-500">{test.timeMinutes} mins scale</span>
                        </div>
                        <h4 className="text-sm sm:text-base font-display font-bold text-[#0F172A] leading-snug">
                          {test.title}
                        </h4>
                        <p className="text-xs text-slate-500 font-sans">
                          Contains <span className="text-[#0F172A] font-bold">{test.questionsCount} Multiple Choice Questions</span> matching previous target year templates.
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-xs text-slate-400">Class Avg: {test.avgScore}</span>
                        <button
                          onClick={() => startMockTest(test.id)}
                          className="px-4 py-2 bg-[#F59E0B] hover:bg-amber-500 text-slate-950 font-display font-semibold text-xs rounded-lg transition"
                        >
                          Start Test Session
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* Live Interactive Mock Test Exam Room */
                <div className="bg-white border-2 border-[#F59E0B]/30 rounded-3xl p-6 shadow-xl space-y-6 animate-fadeIn">

                  {/* Test State Headers */}
                  <div className="flex justify-between items-center border-b pb-4">
                    <div>
                      <h4 id="test-session-title" className="text-base sm:text-lg font-display font-bold text-[#0F172A]">
                        Exam Practice Arena: Questions &amp; Verification
                      </h4>
                      <p className="text-xs text-slate-400">Simulated true timer clock operational.</p>
                    </div>

                    <button
                      onClick={() => setActiveTestId(null)}
                      className="text-xs text-slate-500 hover:text-[#0F172A] underline"
                    >
                      Quit Session
                    </button>
                  </div>

                  {/* Question View Box */}
                  {testQuestions[currentTestQIdx] ? (
                    <div className="space-y-5">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-slate-500">QUESTION {currentTestQIdx + 1} OF {testQuestions.length}</span>
                        <span className="text-[#F59E0B] font-bold uppercase">{testQuestions[currentTestQIdx].category}</span>
                      </div>

                      <h4 className="text-sm sm:text-base font-display font-medium text-[#0F172A] leading-relaxed">
                        {testQuestions[currentTestQIdx].question}
                      </h4>

                      {/* Options Grid */}
                      <div className="grid grid-cols-1 gap-3">
                        {testQuestions[currentTestQIdx].options.map((option: string, oIdx: number) => {
                          const isSelected = selectedAnswers[currentTestQIdx] === oIdx;
                          let btnStyle = "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100";

                          if (isSelected) {
                            btnStyle = "bg-slate-950 border-[#F59E0B] text-white";
                          }
                          if (testSubmitted) {
                            const isCorrect = testQuestions[currentTestQIdx].correctOptionIndex === oIdx;
                            if (isCorrect) {
                              btnStyle = "bg-emerald-500/10 border-emerald-500 text-emerald-700 font-bold";
                            } else if (isSelected) {
                              btnStyle = "bg-red-50 border-red-300 text-red-700";
                            } else {
                              btnStyle = "bg-slate-50 border-slate-200 text-slate-400 opacity-60";
                            }
                          }

                          return (
                            <button
                              key={oIdx}
                              onClick={() => handleSelectTestAnswer(oIdx)}
                              disabled={testSubmitted}
                              className={`w-full text-left p-3.5 rounded-xl border transition text-xs sm:text-sm flex items-center gap-3 font-sans ${btnStyle}`}
                            >
                              <span className={`w-6 h-6 rounded-full border flex items-center justify-center font-mono text-xs ${isSelected ? "bg-[#F59E0B] text-slate-950 border-transparent font-bold" : "bg-white"
                                }`}>
                                {String.fromCharCode(65 + oIdx)}
                              </span>
                              <span>{option}</span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Score Result presentation inside active test */}
                      {testSubmitted && (
                        <div className="p-4 bg-[#F59E0B]/10 rounded-xl border border-amber-500/25 text-xs sm:text-sm space-y-2 animate-fadeIn">
                          <p className="font-bold text-[#0F172A] uppercase font-mono">🔎 EXAMINER DETAILED ANSWER GUIDE:</p>
                          <p className="text-slate-700 leading-relaxed font-sans">{testQuestions[currentTestQIdx].explanation}</p>
                        </div>
                      )}

                      {/* Navigate buttons footer */}
                      <div className="flex justify-between items-center pt-4 border-t">
                        <button
                          disabled={currentTestQIdx === 0}
                          onClick={() => setCurrentTestQIdx((p) => p - 1)}
                          className="px-4 py-2 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 text-slate-705 rounded-xl text-xs sm:text-sm font-sans"
                        >
                          Previous
                        </button>

                        {!testSubmitted ? (
                          <button
                            onClick={submitMockTestAnswers}
                            className="px-5 py-2.5 bg-rose-500 hover:bg-rose-600 text-white rounded-xl text-xs sm:text-sm font-semibold font-display"
                          >
                            Submit / Score Answers
                          </button>
                        ) : (
                          <div className="text-center px-4">
                            <span className="font-mono text-slate-650 font-bold text-xs">
                              Score: <span className="text-[#F59E0B] font-extrabold text-sm">{testResult?.score} / {testResult?.total}</span>
                            </span>
                          </div>
                        )}

                        {currentTestQIdx < testQuestions.length - 1 ? (
                          <button
                            onClick={() => setCurrentTestQIdx((p) => p + 1)}
                            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-705 rounded-xl text-xs sm:text-sm font-sans"
                          >
                            Next
                          </button>
                        ) : (
                          <button
                            onClick={() => {
                              setActiveTestId(null);
                              setTestSubmitted(false);
                            }}
                            className="px-4 py-2 bg-slate-950 text-white hover:bg-slate-900 rounded-xl text-xs font-mono font-bold"
                          >
                            Close Room
                          </button>
                        )}
                      </div>
                    </div>
                  ) : (
                    <p className="text-center py-6 text-slate-400">Loading exam questions...</p>
                  )}
                </div>
              )}
            </div>
          )}

          {/* ==================== 4. DOWNLOADS TAB ==================== */}
          {activeTab === "downloads" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-slate-200 pb-4">
                <h3 className="text-xl font-display font-black text-[#0F172A]">Syllabus Workbooks &amp; PDF Downloads</h3>
                <p className="text-xs text-slate-500 mt-1">Get instant download nodes of daily class PDF digests, handwritings outlines, and official state Gazettes.</p>
              </div>

              {downloadSuccessItem && (
                <div className="p-3 bg-emerald-50 text-emerald-800 border-l-4 border-emerald-500 rounded-lg text-xs font-mono font-medium animate-fadeIn animate-pulse">
                  ✅ Mock Success: "{downloadSuccessItem}" simulated download initiated to desktop folder.
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 bg-white border border-slate-200 rounded-2xl flex items-center justify-between hover:border-amber-500/20 shadow-sm transition">
                  <div className="space-y-1">
                    <h4 className="text-sm font-display font-medium text-[#0F172A] font-bold">RAS Prelims Unification Committee Analysis</h4>
                    <p className="text-[10px] font-mono text-slate-500">PDF Document &bull; 4.6 MB &bull; June 2026 Revision</p>
                  </div>
                  <button
                    onClick={() => triggerDownload("RAS_Unification_Committees.pdf")}
                    className="p-3 bg-slate-50 border hover:bg-[#0F172A] hover:text-[#F59E0B] rounded-xl text-[#0F172A] transition"
                  >
                    <Download className="h-4.5 w-4.5" />
                  </button>
                </div>

                <div className="p-5 bg-white border border-slate-200 rounded-2xl flex items-center justify-between hover:border-amber-500/20 shadow-sm transition">
                  <div className="space-y-1">
                    <h4 className="text-sm font-display font-medium text-[#0F172A] font-bold">Rajasthan iStart Startup Policy 2026 Gazette</h4>
                    <p className="text-[10px] font-mono text-slate-500">PDF Document &bull; 2.1 MB &bull; Gazette Circular</p>
                  </div>
                  <button
                    onClick={() => triggerDownload("Rajasthan_iStart_startup_policy_2026.pdf")}
                    className="p-3 bg-slate-50 border hover:bg-[#0F172A] hover:text-[#F59E0B] rounded-xl text-[#0F172A] transition"
                  >
                    <Download className="h-4.5 w-4.5" />
                  </button>
                </div>

                <div className="p-5 bg-white border border-slate-200 rounded-2xl flex items-center justify-between hover:border-amber-500/20 shadow-sm transition">
                  <div className="space-y-1">
                    <h4 className="text-sm font-display font-medium text-[#0F172A] font-bold">Standard Land Revenue Measurement Shortcuts</h4>
                    <p className="text-[10px] font-mono text-slate-500">PDF Document &bull; 8.1 MB &bull; Patwari Target special</p>
                  </div>
                  <button
                    onClick={() => triggerDownload("Patwari_Land_Measurements_CheatSheet.pdf")}
                    className="p-3 bg-slate-50 border hover:bg-[#0F172A] hover:text-[#F59E0B] rounded-xl text-[#0F172A] transition"
                  >
                    <Download className="h-4.5 w-4.5" />
                  </button>
                </div>

                <div className="p-5 bg-white border border-slate-200 rounded-2xl flex items-center justify-between hover:border-amber-500/20 shadow-sm transition">
                  <div className="space-y-1">
                    <h4 className="text-sm font-display font-medium text-[#0F172A] font-bold">Weekly Sujas Model Test Series Papers</h4>
                    <p className="text-[10px] font-mono text-slate-500">PDF Document &bull; 14.5 MB &bull; Full Syllabus Keys</p>
                  </div>
                  <button
                    onClick={() => triggerDownload("Weekly_Sujas_Model_Paper_2026.pdf")}
                    className="p-3 bg-slate-50 border hover:bg-[#0F172A] hover:text-[#F59E0B] rounded-xl text-[#0F172A] transition"
                  >
                    <Download className="h-4.5 w-4.5" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ==================== 5. CURRENT AFFAIRS TAB ==================== */}
          {activeTab === "ca" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-slate-200 pb-4">
                <h3 className="text-xl font-display font-black text-[#0F172A]">Personalized Current Affairs Daily Bullet briefs</h3>
                <p className="text-xs text-slate-500 mt-1">Syllabus-focused news briefs mapped to primary and ancillary paper requirements.</p>
              </div>

              <div className="space-y-4">
                {currentAffairsList.map((news) => (
                  <div key={news.id} className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 bg-amber-500/10 border border-amber-500/20 rounded font-mono text-[9px] font-bold text-[#F59E0B]">
                        {news.category} Category
                      </span>
                      <span className="text-xs font-mono text-slate-400">{news.date}</span>
                    </div>
                    <h4 className="text-base font-display font-extrabold text-[#0F172A]">{news.title}</h4>
                    <p className="text-xs sm:text-sm text-slate-600 font-sans font-light leading-relaxed">{news.content}</p>

                    <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
                      <p className="text-[10px] uppercase font-mono font-bold text-[#F59E0B]">📌 Syllabus Target Focal Points:</p>
                      <ul className="space-y-1">
                        {news.summaryPoints.map((pt, index) => (
                          <li key={index} className="text-xs text-slate-650 flex items-start gap-1.5 font-light">
                            <span className="text-[#F59E0B] font-bold mt-0.5">&bull;</span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================== 6. PERFORMANCE ANALYTICS TAB ==================== */}
          {activeTab === "analytics" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-slate-200 pb-4">
                <h3 className="text-xl font-display font-black text-[#0F172A]">Student Performance Analytical Board</h3>
                <p className="text-xs text-slate-500 mt-1">Review syllabus coverage, speed metrics, mock rankings, and target schedules.</p>
              </div>

              {/* Progress meters */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 bg-slate-50 rounded-2xl border text-center space-y-1">
                    <p className="text-xs text-slate-500 font-mono">DOUBTS RESOLVED</p>
                    <p className="text-3xl font-display font-black text-emerald-650">14 / 14</p>
                    <p className="text-[10px] text-slate-400 font-sans">100% resolution index</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border text-center space-y-1">
                    <p className="text-xs text-slate-500 font-mono">AVG ACCURACY</p>
                    <p className="text-3xl font-display font-black text-[#F59E0B]">88.5%</p>
                    <p className="text-[10px] text-slate-400 font-sans">Top 3% State level tier</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border text-center space-y-1">
                    <p className="text-xs text-slate-500 font-mono">STUDY HOURS LOGGED</p>
                    <p className="text-3xl font-display font-black text-[#0F172A]">184 Hrs</p>
                    <p className="text-[10px] text-slate-400 font-sans">Daily standard 6.2 hours</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">✏️ TOPIC PREPARATION INDICES</h4>

                  <div className="space-y-3">
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-mono font-bold">
                        <span className="text-slate-700">Rajasthan History &amp; Dynasty lore</span>
                        <span className="text-[#0F172A]">95% Completed</span>
                      </div>
                      <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-[#F59E0B]" style={{ width: "95%" }}></div>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-mono font-bold">
                        <span className="text-slate-700">Polity &amp; State Legislative Framework</span>
                        <span className="text-[#0F172A]">82% Completed</span>
                      </div>
                      <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-slate-700" style={{ width: "82%" }}></div>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-mono font-bold">
                        <span className="text-slate-700">Indian Economics &amp; Trade-Weighted NEER</span>
                        <span className="text-[#0F172A]">64% Completed</span>
                      </div>
                      <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-rose-500" style={{ width: "64%" }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================== 7. CERTIFICATES TAB ==================== */}
          {activeTab === "certificates" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-slate-200 pb-4">
                <h3 className="text-xl font-display font-black text-[#0F172A]">Completed Milestones &amp; Merit Certifications</h3>
                <p className="text-xs text-slate-500 mt-1">Physical simulated certifications awarded for achieving outstanding scores in our live model test arenas.</p>
              </div>

              {/* Certificate physical showcase layout */}
              <div className="p-6 sm:p-8 bg-white border-2 border-[#F59E0B]/30 rounded-3xl shadow-lg relative overflow-hidden flex flex-col items-center justify-center space-y-6 text-center max-w-2xl mx-auto">
                <div className="absolute top-0 left-0 w-24 h-24 border-t-4 border-l-4 border-[#F59E0B]"></div>
                <div className="absolute top-0 right-0 w-24 h-24 border-t-4 border-r-4 border-[#F59E0B]"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 border-b-4 border-l-4 border-[#F59E0B]"></div>
                <div className="absolute bottom-0 right-0 w-24 h-24 border-b-4 border-r-4 border-[#F59E0B]"></div>

                <div className="space-y-3 select-none">
                  <div className="flex justify-center">
                    <Award className="h-16 w-16 text-[#F59E0B] stroke-[1.5] animate-bounce" />
                  </div>

                  <span className="text-xs font-mono font-bold text-[#F59E0B] tracking-wider uppercase">
                    GENIUS PATH EDUCATION COUNCIL
                  </span>

                  <h3 className="text-2xl font-display font-black text-[#0F172A] tracking-wider uppercase">
                    Certificate of Excellence Merit
                  </h3>

                  <p className="text-xs font-mono text-slate-450 italic">
                    Awarded on 7 June 2026 to
                  </p>

                  <h4 className="text-2xl font-display font-black text-[#F59E0B] underline tracking-wide py-2">
                    {studentName || "Aspirant Name"}
                  </h4>

                  <p className="text-xs text-slate-650 max-w-md mx-auto leading-relaxed">
                    For successfully clearing the **RAS Complete Foundation Milestone Assessment** with an elite scoring tier of **88.5%** accuracy, verified by standard state educational curriculum monitors.
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-150 w-full flex justify-between items-center text-[10px] font-mono text-slate-400">
                  <div className="text-left">
                    <p className="font-bold text-[#0F172A]">DR. S. K. CHOUDHARY</p>
                    <p>Founder Master Coach</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-[#0F172A]">GENIUS PATH BOARD</p>
                    <p>Verify Code: GP-2026-MERIT-8201</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================== 8. PROFILE SETTINGS TAB ==================== */}
          {activeTab === "profile" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-slate-200 pb-4">
                <h3 className="text-xl font-display font-black text-[#0F172A]">My Personal Student Profile</h3>
                <p className="text-xs text-slate-500 mt-1">Keep administrative and contact indices updated so matching physical books and tests deliver correctly to your address.</p>
              </div>

              {profileSuccessState && (
                <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-250 rounded-xl text-xs font-mono flex items-center gap-2 animate-fadeIn">
                  <CheckCircle className="h-4 w-4 text-emerald-600 animate-pulse" />
                  <span>Student parameters verified next-gen registry successfully updated!</span>
                </div>
              )}

              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
                <form onSubmit={saveProfileSettings} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold text-slate-500">SSO UNIQUE ID</label>
                      <input
                        type="text"
                        required
                        value={profileSSO}
                        onChange={(e) => setProfileSSO(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-250 focus:border-[#F59E0B] focus:bg-white rounded-xl px-4 py-3 text-xs sm:text-sm text-[#0F172A] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold text-slate-500">FULL STUDENT NAME</label>
                      <input
                        type="text"
                        readOnly
                        value={studentName}
                        className="w-full bg-slate-100 border border-slate-200 rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-500 cursor-not-allowed outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold text-slate-500">PRIMARY EMAIL</label>
                      <input
                        type="email"
                        required
                        value={profileEmail}
                        onChange={(e) => setProfileEmail(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-250 focus:border-[#F59E0B] focus:bg-white rounded-xl px-4 py-3 text-xs sm:text-sm text-[#0F172A] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold text-slate-500">MOBILE NO. SUPPORT</label>
                      <input
                        type="text"
                        required
                        value={profilePhone}
                        onChange={(e) => setProfilePhone(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-250 focus:border-[#F59E0B] focus:bg-white rounded-xl px-4 py-3 text-xs sm:text-sm text-[#0F172A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold text-slate-500">DIVISIONAL HEADQUARTERS</label>
                      <select
                        value={profileDivision}
                        onChange={(e) => setProfileDivision(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-250 focus:border-[#F59E0B] focus:bg-white rounded-xl px-4 py-3 text-xs sm:text-sm text-[#0F172A] focus:outline-none"
                      >
                        <option value="Tonk Division">Tonk Division</option>
                        <option value="Jodhpur Division">Jodhpur Division</option>
                        <option value="Udaipur Division">Udaipur Division</option>
                        <option value="Kota Division">Kota Division</option>
                        <option value="Bikaner Division">Bikaner Division</option>
                        <option value="Ajmer Division">Ajmer Division</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold text-slate-500">TARGET EXAM YEAR</label>
                      <input
                        type="number"
                        min={2026}
                        max={2030}
                        required
                        value={profileTargetYear}
                        onChange={(e) => setProfileTargetYear(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-250 focus:border-[#F59E0B] focus:bg-white rounded-xl px-4 py-3 text-xs sm:text-sm text-[#0F172A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="mt-4 px-6 py-3 rounded-xl bg-[#0F172A] text-[#F59E0B] hover:bg-slate-900 border border-[#F59E0B]/30 font-display font-semibold text-xs sm:text-sm transition cursor-pointer"
                  >
                    Save Profile Parameters
                  </button>
                </form>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
