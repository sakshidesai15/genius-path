import React from "react";
import { 
  Play, Download, CheckCircle, BarChart3, Users, Award, 
  Send, HelpCircle, Lock, Monitor, ArrowRight, Star, 
  Video, ArrowUpRight, CheckSquare, MessageSquare, Flame 
} from "lucide-react";

interface LearningDashboardProps {
  isLoggedIn: boolean;
  studentName: string;
  selectedExamId: string;
  onOpenLogin: () => void;
}

export default function LearningDashboard({
  isLoggedIn,
  studentName,
  selectedExamId,
  onOpenLogin,
}: LearningDashboardProps) {
  // Mock Doubt States
  const [doubtText, setDoubtText] = React.useState("");
  const [doubtHistory, setDoubtHistory] = React.useState<{ q: string; a: string; time: string }[]>([
    {
      q: "When did Sirohi merge into Rajasthan fully?",
      a: "Sirohi was merged in two parts. Abu-Deewada Delwara joined in Stage 7 (1 November 1956), while major sections merged in Stage 6 (26 January 1950).",
      time: "10:30 AM"
    }
  ]);
  const [isAnsweringDoubt, setIsAnsweringDoubt] = React.useState(false);

  // Active video lesson simulation
  const [isPlayingLecture, setIsPlayingLecture] = React.useState(false);
  const [lectureSlide, setLectureSlide] = React.useState(1);
  const [isPdfDownloaded, setIsPdfDownloaded] = React.useState<string | null>(null);

  // Live chat messages simulation for video
  const [videoChats, setVideoChats] = React.useState<string[]>([
    "Sunita: Good evening sir!",
    "Ravi: Extremely useful notes",
    "Vikram: When is RAS prelims test schedule due?"
  ]);

  React.useEffect(() => {
    if (isPlayingLecture) {
      const interval = setInterval(() => {
        setVideoChats((prev) => {
          const names = ["Aman Singh", "Deepak Garg", "Kavita Purohit", "Saurabh", "Mukesh Yadav"];
          const msgs = [
            "Are stages 4 & 5 most critical for Patwari exams?",
            "What was the capital of Matsya Union as per Sujas?",
            "Sir, Alwar, Bharatpur, Dholpur, Karauli made the Matsya Union, right?",
            "Great explanation! Handwritings notes are super clear.",
            "Can we re-watch recording unlimited times?"
          ];
          const randomName = names[Math.floor(Math.random() * names.length)];
          const randomMsg = msgs[Math.floor(Math.random() * msgs.length)];
          const update = [...prev, `${randomName}: ${randomMsg}`];
          if (update.length > 5) update.shift();
          return update;
        });

        setLectureSlide((prev) => (prev < 4 ? prev + 1 : 1));
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [isPlayingLecture]);

  // Handle PDF Notes Sim
  const triggerDownload = (fileName: string) => {
    setIsPdfDownloaded(fileName);
    setTimeout(() => {
      setIsPdfDownloaded(null);
    }, 4000);
  };

  // Submit Doubt questions and simulate coaching reply
  const handleDoubtSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!doubtText.trim()) return;

    const userQ = doubtText;
    setDoubtText("");
    setIsAnsweringDoubt(true);

    const answers = [
      "Excellent query. In the upcoming Rajasthan Budget, specific educational allocations under Yuva Sarthak grants will be prioritized. Make sure to refer to Chapter 4 of our Sujas bulletin.",
      "Yes, the Chambal Multi-purpose Valley project is a joint venture of Rajasthan and Madhya Pradesh, split exactly in a 50:50 ratio of hydropower water resources.",
      "Indeed, the Kuchamani Khyal folk theatre is highly popular in Naugar zones. The pioneer of this style was Lachhiram Ji. We have uploaded detailed study cards in the revision folder."
    ];

    setTimeout(() => {
      setDoubtHistory((prev) => [
        ...prev,
        {
          q: userQ,
          a: answers[Math.floor(Math.random() * answers.length)],
          time: "Just Now"
        }
      ]);
      setIsAnsweringDoubt(false);
    }, 1500);
  };

  return (
    <section id="dashboard" className="relative py-20 bg-white border-b border-slate-200/60 overflow-hidden">
      {/* Background neon glows */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-amber-500/5 rounded-full filter blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title details */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25">
            <Monitor className="h-4 w-4 text-[#F59E0B]" />
            <span className="text-xs font-mono font-bold tracking-wider text-[#0F172A] uppercase">
              STUDENT LEARNING ECOSYSTEM
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight text-[#0F172A]">
            Genuine Digital Classroom Experience
          </h2>
          <p className="text-sm sm:text-base text-slate-650 font-light max-w-2xl mx-auto">
            Experience the state-of-the-art SaaS interface designed for quick revisions. Review live audio classes, manage syllabus-wise pdf files, track analytics, and ask real-time doubts.
          </p>
        </div>

        {/* Stateful Conditional Logic */}
        {!isLoggedIn ? (
          /* =======================================================
             I. LOCKED / OUTSIDE VISITOR VIEW (EXCELLENT GLOWING MOCKUP)
             ======================================================= */
          <div className="relative rounded-3xl bg-slate-100 border border-slate-200 p-6 sm:p-10 shadow-xl overflow-hidden group">
            {/* Dark glass screen overlay with login button */}
            <div className="absolute inset-x-0 bottom-0 top-0 z-20 bg-[#0F172A]/90 backdrop-blur-xs flex flex-col justify-center items-center p-6 text-center">
              <div className="w-16 h-16 rounded-full bg-slate-900 border border-[#F59E0B]/50 flex items-center justify-center mb-6 shadow-md shadow-amber-500/10">
                <Lock className="h-7 w-7 text-[#F59E0B] stroke-[2]" />
              </div>
              
              <h3 className="text-xl sm:text-2xl font-display font-bold text-white max-w-md">
                Demonstration Dashboard Access Locked
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-md mt-2 font-sans">
                This is a fully-customized interactive simulation of our student study workspace. Log in now with instant credentials to unlock.
              </p>

              <button
                id="btn-fake-dashboard-login"
                onClick={onOpenLogin}
                className="mt-6 px-8 py-3.5 rounded-xl text-slate-950 bg-gradient-to-r from-amber-400 via-[#F59E0B] to-amber-600 hover:from-amber-500 hover:to-amber-700 font-display font-bold text-sm tracking-wider cursor-pointer shadow-xl shadow-amber-500/10 flex items-center space-x-2"
              >
                <span>Access Student Dashboard Now</span>
                <ArrowRight className="h-4 w-4 stroke-[2.5]" />
              </button>
            </div>

            {/* Static Mockup Presentation Backdrop */}
            <div className="opacity-30 blur-xs select-none pointer-events-none">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8 space-y-6">
                  <div className="aspect-video bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-center">
                    <p className="text-slate-700">Live &amp; Recorded Lectures Mock Frame</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="h-24 bg-slate-950 rounded-xl border border-slate-800"></div>
                    <div className="h-24 bg-slate-950 rounded-xl border border-slate-800"></div>
                  </div>
                </div>
                <div className="lg:col-span-4 space-y-6">
                  <div className="h-40 bg-slate-950 rounded-2xl border border-slate-800"></div>
                  <div className="h-56 bg-slate-950 rounded-2xl border border-slate-800"></div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* =======================================================
             II. STATEFUL ACTIVE STUDENT INTERACTIVE VIEW
             ======================================================= */
          <div className="space-y-8 animate-fadeIn">
            {/* Student Welcome Header Banner */}
            <div className="flex flex-col md:flex-row md:items-center justify-between p-6 rounded-2xl bg-[#0F172A] border border-slate-850 shadow-lg text-white">
              <div className="space-y-1">
                <p className="text-xs font-mono text-[#F59E0B] font-bold uppercase tracking-widest flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 fill-[#F59E0B] stroke-none animate-pulse" /> Active Student Session
                </p>
                <h3 className="text-lg sm:text-2xl font-display font-black text-white">
                  Welcome to Space Class, {studentName}!
                </h3>
                <p className="text-xs text-slate-300">
                  Registered Track: <span className="text-[#F59E0B] font-semibold">{selectedExamId === "ras" ? "RAS Core Complete Batch" : "RSMSSB General Blueprint Scheme"}</span>
                </p>
              </div>

              {/* Counter details */}
              <div className="flex gap-4 mt-4 md:mt-0">
                <div className="px-4 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                  <p className="text-xs text-slate-500 font-mono">STREAK</p>
                  <p className="text-lg font-display font-extrabold text-[#F59E0B]">6 Days ⚡</p>
                </div>
                <div className="px-4 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                  <p className="text-xs text-slate-500 font-mono">ACCURACY</p>
                  <p className="text-lg font-display font-extrabold text-white">88.5%</p>
                </div>
                <div className="px-4 py-2.5 rounded-xl bg-slate-950/80 border border-slate-850">
                  <p className="text-xs text-slate-500 font-mono">DOUBTS</p>
                  <p className="text-lg font-display font-extrabold text-emerald-400">Solved</p>
                </div>
              </div>
            </div>

            {/* Core Workspace Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Column: Video Lecture Player + Study Material downloads */}
              <div className="lg:col-span-8 space-y-8">
                
                {/* Simulated Classroom Screen */}
                <div className="bg-white border border-slate-200/80 rounded-3xl p-4 sm:p-6 shadow-md space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] bg-red-100 text-red-650 font-mono font-extrabold px-2 py-0.5 rounded border border-red-200 inline-flex items-center gap-1 animate-pulse">
                        <Video className="w-3 h-3 text-red-500" /> LIVE FROM DIVISION 1
                      </span>
                      <h4 className="text-sm sm:text-base font-display font-bold text-[#0F172A] mt-1.5">
                        Special Lecture: Stages &amp; Committees of Rajasthan Unification
                      </h4>
                    </div>

                    <div className="text-xs font-sans text-slate-500">
                      Faculty: <span className="text-[#F59E0B] font-semibold font-bold">RP Gaur Sir</span>
                    </div>
                  </div>

                  {/* Classroom Stage screen container */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    
                    {/* Blackboard Canvas Simulation */}
                    <div className="md:col-span-8 relative aspect-video bg-[#0F172A] rounded-2xl border border-indigo-950 flex flex-col justify-between overflow-hidden group">
                      {isPlayingLecture ? (
                        <>
                          {/* Slide Panel */}
                          <div className="inner-screen p-5 text-slate-200 font-sans space-y-4 flex-1 flex flex-col justify-center select-none bg-radial-gradient">
                            <p className="text-xs text-[#F59E0B] font-mono uppercase border-b border-indigo-900/65 pb-2">
                              Slide {lectureSlide} of 4: Unification Milestones
                            </p>
                            
                            {lectureSlide === 1 && (
                              <div className="space-y-2 animate-fadeIn">
                                <h5 className="text-sm font-bold text-white flex items-center gap-2">
                                  🚩 Stage 1: Matsya Union (18 March 1948)
                                </h5>
                                <p className="text-xs text-slate-300">Encompassed Alwar, Bharatpur, Dholpur, Karauli.</p>
                                <p className="text-xs text-[#F59E0B] font-semibold">Capital: Alwar &bull; Rajpramukh: Maharaja of Dholpur.</p>
                              </div>
                            )}

                            {lectureSlide === 2 && (
                              <div className="space-y-2 animate-fadeIn">
                                <h5 className="text-sm font-bold text-white flex items-center gap-2">
                                  ⚡ Stage 4: Greater Rajasthan (30 March 1949)
                                </h5>
                                <p className="text-xs text-slate-300">Addition of Jaipur, Jodhpur, Bikaner, Jaisalmer.</p>
                                <p className="text-xs text-[#F59E0B] font-mono font-bold">This is why 30th March is celebrated as Rajasthan Diwas!</p>
                              </div>
                            )}

                            {lectureSlide === 3 && (
                              <div className="space-y-2 animate-fadeIn">
                                <h5 className="text-sm font-bold text-white flex items-center gap-2">
                                  🏛️ Sectional Committees appointed
                                </h5>
                                <p className="text-xs text-slate-300">P. Satyanarayan Rao Committee recommended Jaipur as official Capital.</p>
                                <p className="text-xs text-slate-400">High Court set in Jodhpur, Forest section in Kota.</p>
                              </div>
                            )}

                            {lectureSlide === 4 && (
                              <div className="space-y-2 animate-fadeIn">
                                <h5 className="text-sm font-bold text-white flex items-center gap-2">
                                  🌊 Stage 7: Integration Complete (1 Nov 1956)
                                </h5>
                                <p className="text-xs text-slate-300">Final adjustments based on State Reorganisation Act.</p>
                                <p className="text-xs text-emerald-400 font-bold">Ajmer-Merwara &amp; Abu Delwara added. Modern map solidified!</p>
                              </div>
                            )}
                          </div>

                          {/* Quick video footer bar */}
                          <div className="p-3 bg-slate-950 border-t border-slate-900 flex items-center justify-between text-xs font-mono">
                            <span className="text-slate-450 animate-pulse text-xs flex items-center gap-1.5 font-bold">
                              <span className="w-2 h-2 rounded bg-emerald-500 inline-block"></span> Broad-Streaming LIVE
                            </span>
                            <button
                              id="btn-lecture-pause"
                              onClick={() => setIsPlayingLecture(false)}
                              className="text-rose-400 font-bold hover:underline cursor-pointer"
                            >
                              Pause Class
                            </button>
                          </div>
                        </>
                      ) : (
                        <div className="absolute inset-0 bg-[#0F172A] flex flex-col justify-center items-center text-center p-6 space-y-4">
                          <div className="w-12 h-12 rounded-full bg-amber-500/10 text-[#F59E0B] flex items-center justify-center">
                            <Play className="h-6 w-6 stroke-[3] text-[#F59E0B]" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-white">Interactive Lecture Stream Ready</p>
                            <p className="text-[11px] text-slate-400 mt-0.5">Click standard stream to join student chalk session.</p>
                          </div>
                          <button
                            id="btn-lecture-play"
                            onClick={() => setIsPlayingLecture(true)}
                            className="px-4 py-2 bg-[#F59E0B] hover:bg-amber-500 text-slate-950 font-display font-semibold text-xs rounded-lg transition cursor-pointer"
                          >
                            Play Class Broadcaster
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Chat box container */}
                    <div className="md:col-span-4 bg-slate-50 rounded-2xl border border-slate-150 p-3 h-full flex flex-col justify-between max-h-[160px] md:max-h-none">
                      <div className="text-[10px] font-mono text-slate-400 font-bold border-b border-slate-200 pb-1.5">
                        🔴 LIVE CLASS TALK
                      </div>
                      
                      <div className="space-y-2 overflow-y-auto py-2 flex-1 scrollbar-thin max-h-24 md:max-h-48">
                        {videoChats.map((chat, i) => (
                          <div key={i} className="text-[10px] font-mono text-slate-600 bg-white border border-slate-200/60 p-1.5 rounded">
                            <span className="text-[#F59E0B] font-extrabold">{chat.split(": ")[0]}:</span> {chat.split(": ")[1]}
                          </div>
                        ))}
                      </div>

                      <div className="text-[9px] text-slate-400 font-mono border-t border-slate-200 pt-1">
                        Updates every 5s automatically.
                      </div>
                    </div>
                  </div>
                </div>

                {/* PDF Study material lists */}
                <div className="space-y-4">
                  <h4 className="text-lg font-display font-bold text-[#0F172A] flex items-center gap-2">
                    <Download className="h-5 w-5 text-[#F59E0B]" /> Topic Workbooks &amp; PDF Notes Download
                  </h4>

                  {isPdfDownloaded && (
                    <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-600 text-xs font-mono font-medium flex items-center gap-2 animate-fadeIn animate-pulse">
                      <CheckCircle className="h-4 w-4 shrink-0" />
                      <span>{isPdfDownloaded} downloaded to device index successfully (Mock File).</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 bg-white border border-slate-200/80 rounded-xl flex items-center justify-between shadow-sm hover:border-[#F59E0B]/50 transition duration-300">
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-[#0F172A]">RAS Paper-I: Unification Complete Chronology</p>
                        <p className="text-[10px] font-mono text-slate-500">PDF File &bull; 4.2 MB &bull; June 2026 Revision</p>
                      </div>
                      <button
                        id="btn-pdf-download-1"
                        onClick={() => triggerDownload("RAS_Paper_I_Chronology.pdf")}
                        className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-[#0F172A] hover:bg-[#0F172A] hover:text-[#F59E0B] transition cursor-pointer"
                        title="Download PDF"
                      >
                        <Download className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="p-4 bg-white border border-slate-200/80 rounded-xl flex items-center justify-between shadow-sm hover:border-[#F59E0B]/50 transition duration-300">
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-[#0F172A]">Patwari &amp; LDC Computer Literacy Bluebook</p>
                        <p className="text-[10px] font-mono text-slate-500">PDF File &bull; 12.8 MB &bull; Office Applications</p>
                      </div>
                      <button
                        id="btn-pdf-download-2"
                        onClick={() => triggerDownload("LDC_Computer_Bluebook.pdf")}
                        className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-[#0F172A] hover:bg-[#0F172A] hover:text-[#F59E0B] transition cursor-pointer"
                        title="Download PDF"
                      >
                        <Download className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Performance analytics + Live Doubt Support form */}
              <div className="lg:col-span-4 space-y-8">
                
                {/* Score analytics panel */}
                <div className="p-6 bg-white border border-slate-200/80 rounded-3xl space-y-4 shadow-sm">
                  <h4 className="text-base font-display font-bold text-[#0F172A] flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-[#F59E0B]" /> Syllabus Speed &amp; Accuracy
                  </h4>

                  {/* Visual simulated stats */}
                  <div className="space-y-3 pt-2">
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-slate-600">Rajasthan G.K. (Culture focus):</span>
                        <span className="text-[#0F172A] font-bold">92%</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-[#F59E0B] font-mono" style={{ width: "92%" }}></div>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-slate-600">Current Affairs (PIB/Sujas):</span>
                        <span className="text-[#0F172A] font-bold">85%</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-slate-700 font-mono" style={{ width: "85%" }}></div>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-slate-600">Logical Reasoning &amp; Math:</span>
                        <span className="text-[#0F172A] font-bold">65%</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-rose-500 font-mono" style={{ width: "65%" }}></div>
                      </div>
                    </div>
                  </div>

                  {/* Leaderboard panel list */}
                  <div className="pt-4 border-t border-slate-100 space-y-2.5">
                    <p className="text-xs font-mono text-slate-400 font-bold uppercase">🏆 LEADERBOARD RANKINGS (June Stack)</p>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs p-2 bg-slate-50 rounded border border-slate-150">
                        <span className="text-slate-700 font-semibold flex items-center gap-1.5">
                          <span className="text-[#F59E0B] font-black">#1</span> Sunita Choudhary
                        </span>
                        <span className="text-[#F59E0B] font-mono font-bold">292 pts</span>
                      </div>
                      <div className="flex items-center justify-between text-xs p-2 bg-slate-50 rounded border border-slate-150">
                        <span className="text-slate-700 font-semibold flex items-center gap-1.5">
                          <span className="text-slate-500 font-black">#2</span> Sameer Garg
                        </span>
                        <span className="text-slate-500 font-mono">284 pts</span>
                      </div>
                      <div className="flex items-center justify-between text-xs p-2 bg-amber-500/10 rounded border border-amber-500/25">
                        <span className="text-[#0F172A] font-bold flex items-center gap-1.5">
                          <span>#14</span> {studentName || "You"} (Guest Session)
                        </span>
                        <span className="text-[#0F172A] font-mono font-extrabold">212 pts</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Live Doubt Solving widget panel */}
                <div className="p-6 bg-white border border-slate-200/80 rounded-3xl space-y-4 shadow-sm">
                  <h4 className="text-base font-display font-bold text-[#0F172A] flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-[#F59E0B]" /> Doubt Solving Support
                  </h4>
                  <p className="text-xs text-slate-650 font-sans leading-relaxed">
                    Stuck on a tricky question of historical dates or polity? Type it below and test our instant micro-educator answer resolver!
                  </p>

                  {/* Doubt Answers Feed */}
                  <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
                    {doubtHistory.map((item, dIdx) => (
                      <div key={dIdx} className="space-y-1.5 p-3 rounded-lg bg-slate-50 border border-slate-150 text-[11px] sm:text-xs">
                        <div className="flex items-start justify-between text-slate-600 gap-2 font-semibold font-sans">
                          <p className="text-slate-700">❓: "{item.q}"</p>
                          <span className="text-[9px] font-mono text-slate-400">{item.time}</span>
                        </div>
                        <div className="border-t border-slate-200 pt-1.5 text-slate-600">
                          <p className="font-bold text-[#F59E0B] text-[10px] font-mono uppercase">💡 GENIUS TUTOR RESPONSE:</p>
                          <p className="italic leading-relaxed text-[11px] text-slate-600 mt-0.5">{item.a}</p>
                        </div>
                      </div>
                    ))}
                    {isAnsweringDoubt && (
                      <div className="p-3 rounded-lg bg-slate-50 border border-slate-150 text-xs text-slate-500 italic animate-pulse">
                        Genius Path Coach is analyzing query index... Please wait.
                      </div>
                    )}
                  </div>

                  {/* Input form */}
                  <form onSubmit={handleDoubtSubmit} className="flex gap-2 pt-2 border-t border-slate-150">
                    <input
                      type="text"
                      className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-[#0F172A] focus:outline-none focus:border-[#F59E0B]/50 font-sans"
                      placeholder="Ask eg. 'Where is Chambal project?'"
                      value={doubtText}
                      onChange={(e) => setDoubtText(e.target.value)}
                    />
                    <button
                      type="submit"
                      id="btn-doubt-submit"
                      disabled={!doubtText.trim() || isAnsweringDoubt}
                      className="px-3 rounded-xl bg-[#F59E0B] text-slate-950 hover:bg-amber-500 transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center shrink-0"
                    >
                      <Send className="h-3.5 w-3.5" />
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
