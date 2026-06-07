import React from "react";
import { 
  Tv, 
  ArrowLeft, 
  MessageCircle, 
  Users, 
  Send, 
  Sparkles, 
  FileCheck,
  Award,
  Video,
  Mic,
  Settings,
  HelpCircle
} from "lucide-react";

interface PageEClassroomProps {
  onNavigate: (path: string) => void;
  studentName: string;
}

export default function PageEClassroom({ 
  onNavigate, 
  studentName 
}: PageEClassroomProps) {

  const [doubtText, setDoubtText] = React.useState("");
  const [messages, setMessages] = React.useState([
    { id: "1", sender: "Administrator", text: "Welcome to Live Studio Jaipur Division. Live session has commenced.", time: "09:30 AM", isSystem: true },
    { id: "2", sender: "Instructor (D.K. Meena)", text: "Good morning scholars. Today focus is Mewar historical milestones.", time: "09:32 AM", isSystem: false },
    { id: "3", sender: "Sunita Choudhary (RAS Topper)", text: "I did practice test-2. The explanations on Phad painting was extremely useful sir!", time: "09:33 AM", isSystem: false }
  ]);

  const [playingVideo, setPlayingVideo] = React.useState(true);
  const [activeBoard, setActiveBoard] = React.useState(false); // toggle whiteboard simulation

  const handleAskDoubt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!doubtText.trim()) return;

    const newMsg = {
      id: "user-" + Date.now(),
      sender: studentName || "Guest Aspirant",
      text: doubtText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isSystem: false
    };

    setMessages(prev => [...prev, newMsg]);
    setDoubtText("");

    // Simulate instant RPSC teacher back-office callback response
    setTimeout(() => {
      const respMsg = {
        id: "resp-" + Date.now(),
        sender: "Instructor (D.K. Meena)",
        text: `Excellent inquiry, ${studentName || "scholar"}! Refer to PDF page 14: Mewar feudal decentralization boundaries to understand this core concept. We will discuss it synchronously in 5 mins.`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isSystem: false
      };
      setMessages(prev => [...prev, respMsg]);
    }, 1200);
  };

  return (
    <div className="bg-[#FAFBFD] min-h-screen pb-20 font-sans">
      
      {/* HEADER SPECS - Royal Blue Gradient */}
      <section className="bg-gradient-to-r from-blue-850 via-[#1E40AF] to-blue-700 py-10 px-4 md:px-8 text-white relative rounded-b-[2rem] shadow-md border-b-0">
        <div className="max-w-7xl mx-auto flex justify-between items-center flex-wrap gap-4">
          <div className="space-y-1.5">
            <button 
              onClick={() => onNavigate("/dashboard")}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-amber-300 hover:text-amber-200 transition cursor-pointer font-bold uppercase tracking-wide bg-none border-none"
            >
              <ArrowLeft className="h-4 w-4" /> STUDENT DESK
            </button>
            <h1 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
              <Video className="h-6 w-6 text-[#F59E0B] animate-pulse" /> Live Jaipur Classroom Feed
            </h1>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 border border-white/20 rounded-xl text-xs font-mono text-white font-bold">
            <Users className="h-4 w-4 text-[#F59E0B] shrink-0" /> Live attendance: 420 scholars online
          </div>
        </div>
      </section>

      {/* CLASSROOM CONSOLE SPACES */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: LIVE STREAM VIDEO FRAME & WHITEBOARD */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-slate-950 rounded-2xl overflow-hidden border border-slate-900 shadow-2xl relative">
            
            {/* Simulation Player Box */}
            <div className="aspect-video bg-slate-900 flex flex-col items-center justify-center relative select-none">
              
              {activeBoard ? (
                // Simulated Whiteboard Mode Content Pages
                <div className="absolute inset-0 bg-stone-900 p-6 flex flex-col justify-between text-stone-200 font-mono text-xs">
                  <div className="space-y-3">
                    <span className="text-[10px] text-amber-500 block font-bold uppercase tracking-widest bg-stone-950 p-2 border border-stone-800 rounded w-fit">
                      ✏️ MENTOR'S SMART WHITEBOARD SUMMARY
                    </span>
                    <div className="p-4 bg-stone-900 border border-stone-850 rounded-xl space-y-2 border-dashed">
                      <h4 className="text-sm font-black text-white">Mewar Administrative Structure:</h4>
                      <div className="pl-4 space-y-1 text-stone-400 font-bold">
                        <p>1. Maharana &rarr; Central Judicial Head (Sovereign)</p>
                        <p>2. Pradhan &rarr; Financial supervisor & general administration leads</p>
                        <p>3. Faujdar &rarr; Decentralized military coordinators (Mewar divisions)</p>
                      </div>
                    </div>
                  </div>

                  <span className="text-[10px] text-stone-500">Press "Whiteboard View" below to toggle raw studio camera feed index.</span>
                </div>
              ) : (
                // Camera Feed Mode Play/Video Mock
                <>
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-[#030712] opacity-80" />
                  
                  {playingVideo ? (
                    <div className="text-center space-y-4 relative z-10 animate-pulse p-4">
                      <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center mx-auto border border-[#1E40AF]/40 shadow-xl shadow-blue-500/10">
                        <Tv className="h-8 w-8 text-[#F59E0B]" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-extrabold text-sm sm:text-base text-white">Rajasthan Civil Foundations Batch C-2</h4>
                        <p className="text-xs font-mono uppercase tracking-widest text-[#F59E0B] font-bold">Live Audio and High-Definition Video Feed</p>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center space-y-2 relative z-10 p-4">
                      <h4 className="text-sm font-bold text-slate-450">Simulator Stream Paused</h4>
                      <p className="text-xs text-slate-500">Press resume playback below.</p>
                    </div>
                  )}
                </>
              )}

              {/* Live overlay banner */}
              <div className="absolute bottom-4 left-4 bg-slate-950/90 text-[10px] text-white border border-slate-800 rounded px-2.5 py-1 font-mono uppercase tracking-wider z-20">
                🔴 HD Live Transmission • Latency: 0.1s
              </div>
            </div>

            {/* Video Player Control Desk */}
            <div className="p-4 bg-slate-950/95 text-white flex justify-between items-center flex-wrap gap-4 text-xs font-mono border-t border-slate-900">
              <div className="flex gap-2">
                <button
                  onClick={() => setPlayingVideo(!playingVideo)}
                  className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-805 border-slate-800 rounded font-bold transition cursor-pointer"
                >
                  {playingVideo ? "Pause" : "Play/Resume"}
                </button>
                <button
                  onClick={() => setActiveBoard(!activeBoard)}
                  className={`px-3.5 py-1.5 rounded font-bold transition cursor-pointer border ${
                    activeBoard 
                      ? "bg-[#F59E0B] border-none text-slate-950" 
                      : "bg-slate-900 hover:bg-slate-800 border-slate-800 text-slate-300"
                  }`}
                >
                  {activeBoard ? "CAMS FEED" : "WHITEBOARD SUMMARY"}
                </button>
              </div>

              <div className="flex items-center gap-3 text-slate-400 text-[10px] font-bold uppercase">
                <span className="flex items-center gap-1"><Mic className="h-3.5 w-3.5 text-emerald-500" /> Mic normal</span>
                <span className="flex items-center gap-1"><Settings className="h-3.5 w-3.5" /> 720p HD</span>
              </div>
            </div>

          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-extrabold text-slate-900 text-sm">Today Class Synopsis & Notes Checklist:</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-sans font-medium">
              We are decoding historical landmarks of standard Mewar administration. Ensure you have downloaded the <strong>Bilingual daily bulletins file (CA-04 Mewar)</strong> from Study Material desk for reference during write-practice assignments.
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN: INTERACTIVE DOUBTS CHAT */}
        <div className="lg:col-span-4 flex flex-col justify-between h-[520px] bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden relative">
          
          {/* Box Header - Royal Blue */}
          <div className="p-4 bg-[#1E40AF] text-white border-b border-blue-800 flex justify-between items-center shrink-0">
            <div className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-white" />
              <div className="space-y-0.5">
                <h4 className="font-extrabold text-xs tracking-tight">Active Scholar Doubt Desk</h4>
                <p className="text-[10px] font-mono text-emerald-350 text-emerald-300 font-bold uppercase tracking-wider">Live Feed Active</p>
              </div>
            </div>
            <span className="text-[10px] bg-white/10 px-2.5 py-0.5 rounded font-mono font-bold text-white">#C2-ROOM</span>
          </div>

          {/* Messages list */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50">
            {messages.map((m) => (
              <div key={m.id} className={`space-y-1 ${m.isSystem ? "text-center" : ""}`}>
                {m.isSystem ? (
                  <span className="inline-block px-2.5 py-0.5 bg-slate-200/60 text-slate-605 text-slate-600 rounded text-[9px] font-mono font-bold uppercase tracking-wide">
                    {m.text} • {m.time}
                  </span>
                ) : (
                  <div className="space-y-0.5 animate-fadeIn">
                    <div className="flex justify-between text-[10px] font-mono font-bold uppercase">
                      <span className={`font-bold ${m.sender.includes("Instructor") ? "text-[#1E40AF]" : "text-slate-500"}`}>
                        {m.sender}
                      </span>
                      <span className="text-slate-400 text-[9px]">{m.time}</span>
                    </div>
                    <p className={`p-3 rounded-2xl text-xs font-semibold font-sans leading-relaxed ${
                      m.sender.includes("Instructor") 
                        ? "bg-amber-50 border border-amber-200 text-slate-900" 
                        : "bg-white border border-slate-200 text-slate-800 shadow-2xs"
                    }`}>
                      {m.text}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Form write input */}
          <form onSubmit={handleAskDoubt} className="p-3 bg-white border-t border-slate-200 shrink-0 flex gap-2">
            <input
              type="text"
              required
              placeholder="Ask mentor your live doubt..."
              value={doubtText}
              onChange={(e) => setDoubtText(e.target.value)}
              className="flex-1 p-2.5 bg-slate-50 border border-slate-200 focus:border-[#1E40AF] focus:bg-white focus:outline-hidden rounded-xl text-xs font-sans placeholder-slate-400 text-slate-900 transition font-medium"
            />
            <button
              type="submit"
              className="p-3 bg-[#1E40AF] hover:bg-blue-800 text-white rounded-xl transition cursor-pointer shrink-0 border-none"
            >
              <Send className="h-4 w-4 text-white" />
            </button>
          </form>

        </div>

      </section>

    </div>
  );
}
