import React from "react";
import { 
  BellRing, 
  Sparkles, 
  Calendar, 
  Download, 
  HelpCircle, 
  Megaphone,
  CheckCircle2, 
  Award,
  BookOpen
} from "lucide-react";

export default function PageAnnouncements() {

  const announcements = [
    {
      id: "a-1",
      tag: "NEW BATCH COMMENCEMENT",
      title: "RAS Foundations (Pre + Mains) Offline/Online Hybrid batch starts June 18, 2026",
      date: "June 07, 2026",
      desc: "Limited offline seats in Jaipur campus. Registrations open synchronously on Student dashboards. First 50 students score a 15% discount fee deduction.",
      isCrucial: true
    },
    {
      id: "a-2",
      tag: "RPSC UPDATE ALERT",
      title: "RPSC Lecturer Examination schedules and guidelines issued for Sanskrit Education divisions",
      date: "June 05, 2026",
      desc: "RPSC updated official exam metrics. Complete parsed micro-syllabus spreadsheets are released in Genius Path notes repository catalogs.",
      isCrucial: false
    },
    {
      id: "a-3",
      tag: "SCHOLARSHIP ANNOUNCEMENT",
      title: "Rajasthan Merit scholarship challenge scheduled on June 15, 2026",
      date: "June 01, 2026",
      desc: "Take our simulated offline test at Jaipur bypass campus. 10 toppers earn complete free hostel boardings and 100% tuition coverage for full RAS foundations.",
      isCrucial: true
    },
    {
      id: "a-4",
      tag: "REVISION MATERIAL ALERT",
      title: "Economic Review of Rajasthan 2025-2026 BulletMindmaps issued",
      date: "May 28, 2026",
      desc: "Get state growth stats, water projects tables, & dynamic graphs. Free download accessible for all students globally.",
      isCrucial: false
    }
  ];

  return (
    <div className="bg-[#FAFBFD] min-h-screen pb-20">
      
      {/* HEADER SPECS - Royal Blue Gradient */}
      <section className="bg-gradient-to-r from-blue-850 via-[#1E40AF] to-blue-700 py-16 px-4 md:px-8 text-white text-center relative rounded-b-[2rem] shadow-md border-b-0">
        <div className="absolute top-0 right-10 w-90 h-90 bg-white/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 border border-white/20 rounded text-xs text-white font-mono tracking-widest uppercase font-bold">
            <BellRing className="h-4 w-4 text-amber-300 animate-bounce" /> Live Board Feeds
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight text-white">
            Announcements & <span className="text-[#F59E0B]">Batch Notifications</span>
          </h1>
          <p className="text-blue-105 text-blue-100 text-xs sm:text-sm md:text-base max-w-2xl mx-auto font-medium">
            Stay ahead with micro details on state syllabus revisions, upcoming physical batches, free mock testing calendars, & ex-officer seminars.
          </p>
        </div>
      </section>

      {/* CHRONOLOGICAL LIST TIMELINE */}
      <section className="max-w-4xl mx-auto px-4 md:px-8 py-12 relative z-20 -mt-8">
        <div className="space-y-6">
          {announcements.map((item) => (
            <div 
              key={item.id}
              className={`p-6 rounded-2xl bg-white border hover:shadow-md transition duration-200 relative overflow-hidden ${
                item.isCrucial 
                  ? "border-amber-200 shadow-amber-500/5 shadow-xs" 
                  : "border-slate-200"
              }`}
            >
              {item.isCrucial && (
                <div className="absolute top-0 left-0 w-1.5 bg-[#F59E0B] h-full" />
              )}

              <div className="flex justify-between items-start md:items-center flex-col md:flex-row gap-3 mb-4">
                <span className={`text-[9.5px] font-mono font-black tracking-widest uppercase px-2.5 py-0.5 rounded border ${
                  item.isCrucial 
                    ? "bg-amber-50 text-amber-800 border-amber-100" 
                    : "bg-slate-50 text-slate-700 border-slate-100"
                }`}>
                  {item.tag}
                </span>

                <span className="text-[10px] text-slate-400 font-mono font-bold flex items-center gap-1 uppercase tracking-wider">
                  <Calendar className="h-3.5 w-3.5" /> Published: {item.date}
                </span>
              </div>

              <h3 className="text-[#1A2E5B] font-extrabold text-sm sm:text-base leading-snug font-sans">
                {item.title}
              </h3>

              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-2.5 font-sans font-medium">
                {item.desc}
              </p>

              <div className="border-t border-slate-100 pt-4 mt-5 flex justify-between items-center bg-slate-50/25 -mx-6 -mb-6 p-6">
                <span className="text-[10px] text-slate-400 font-mono font-bold">BULLETIN ID: {item.id.toUpperCase()}</span>
                
                <button
                  onClick={() => {
                    // Dummy trigger
                    const alertDiv = document.createElement("div");
                    alertDiv.className = "fixed bottom-5 right-5 bg-blue-900 border-l-4 border-[#F59E0B] text-white p-4 rounded-lg shadow-xl shrink-0 z-50 text-xs font-mono animate-fadeIn";
                    alertDiv.innerHTML = `🏆 Document compiled: <strong>Circular_${item.id.toUpperCase()}.pdf</strong> has been downloaded safely.`;
                    document.body.appendChild(alertDiv);
                    setTimeout(() => alertDiv.remove(), 4000);
                  }}
                  className="px-4 py-2 bg-white border border-slate-200 uppercase font-mono font-bold text-[10px] rounded-lg tracking-wide hover:border-[#1E40AF] hover:text-[#1E40AF] hover:bg-blue-50/30 text-slate-750 transition cursor-pointer flex items-center gap-1.5"
                >
                  <Download className="h-3.5 w-3.5 text-slate-400" />
                  PDF Attachment
                </button>
              </div>

            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
