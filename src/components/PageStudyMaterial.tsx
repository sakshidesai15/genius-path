import React from "react";
import { 
  BookOpen, 
  Download, 
  Search, 
  HelpCircle, 
  FileCheck, 
  Sparkles,
  MapPin, 
  Calculator, 
  FileText,
  BadgeAlert,
  FolderSync
} from "lucide-react";

interface PageStudyMaterialProps {
  onNavigate: (path: string) => void;
}

export default function PageStudyMaterial({ onNavigate }: PageStudyMaterialProps) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedSubject, setSelectedSubject] = React.useState("All");

  const subjects = ["All", "Rajasthan History", "Indian Polity", "Geography", "General Science", "Basic Computer"];

  const notesList = [
    { id: "1", title: "Mewar Administrative Decentralization Scrolls", subject: "Rajasthan History", pages: "42 Pages", updated: "June 04, 2026", isPremium: false },
    { id: "2", title: "Sovereign gold bonds & Capital Gains taxation rules index", subject: "Indian Polity", pages: "18 Pages", updated: "June 05, 2026", isPremium: true },
    { id: "3", title: "Aravalli geomorphic zones & river basin watersheds", subject: "Geography", pages: "55 Pages", updated: "June 06, 2026", isPremium: false },
    { id: "4", title: "NCAP compliance targets for 5 major Rajasthan divisions", subject: "General Science", pages: "14 Pages", updated: "May 29, 2026", isPremium: false },
    { id: "5", title: "SSO Portal authentication protocols & database systems", subject: "Basic Computer", pages: "29 Pages", updated: "June 01, 2026", isPremium: true }
  ];

  const filteredNotes = notesList.filter(n => {
    const matchesSearch = n.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSubject = selectedSubject === "All" || n.subject === selectedSubject;
    return matchesSearch && matchesSubject;
  });

  const triggerDownloadAction = (title: string, isPremium: boolean) => {
    if (isPremium) {
      // Prompt user to register if they click premium
      const alertDiv = document.createElement("div");
      alertDiv.className = "fixed bottom-5 right-5 bg-rose-900 border-l-4 border-rose-400 text-white p-4 rounded-lg shadow-xl shrink-0 z-50 text-xs font-mono animate-fadeIn";
      alertDiv.innerHTML = `⚠️ Premium restriction: <strong>${title}</strong> requires an active Student Account. Log in or claim a free demo account today!`;
      document.body.appendChild(alertDiv);
      setTimeout(() => alertDiv.remove(), 4000);
      return;
    }

    // Free download success trigger
    const alertDiv = document.createElement("div");
    alertDiv.className = "fixed bottom-5 right-5 bg-blue-900 border-l-4 border-[#F59E0B] text-white p-4 rounded-lg shadow-xl shrink-0 z-50 text-xs font-mono animate-fadeIn";
    alertDiv.innerHTML = `🏆 Download completed: <strong>${title.replace(/\s+/g, "_")}.pdf</strong> has been compiled from Genius Path cloud folders.`;
    document.body.appendChild(alertDiv);
    setTimeout(() => alertDiv.remove(), 4500);
  };

  return (
    <div className="bg-[#FAFBFD] min-h-screen pb-20">
      
      {/* HEADER SPECS - Royal Blue Gradient */}
      <section className="bg-gradient-to-r from-blue-855 via-[#1E40AF] to-blue-700 py-16 px-4 md:px-8 text-white text-center relative rounded-b-[2rem] shadow-md border-b-0">
        <div className="absolute top-0 left-12 w-80 h-80 bg-white/5 rounded-full blur-[110px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 border border-white/20 rounded text-xs text-white font-mono tracking-widest uppercase font-bold">
            <Sparkles className="h-4 w-4 text-amber-300 animate-pulse" /> CLOUD STUDY DEPOT
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight text-white">
            Rajasthan Revision <span className="text-[#F59E0B]">Notes & PDFs</span>
          </h1>
          <p className="text-blue-100 text-xs sm:text-sm md:text-base max-w-2xl mx-auto font-medium">
            Acquire concise mindmaps, high-quality bullet references, and bilingual PDF manuals formatted specifically for state civil syllabus revisions.
          </p>
        </div>
      </section>

      {/* FILTER SEARCH PANEL */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-8 -mt-8 relative z-20">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-5 sm:p-6 space-y-5">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Filter syllabus study notes by title or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 focus:border-[#1E40AF] focus:bg-white focus:outline-hidden rounded-xl text-xs sm:text-sm font-sans placeholder-slate-400 text-slate-900 transition font-medium"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block font-bold">SUBJECT FILTERS:</label>
            <div className="flex flex-wrap gap-1.5">
              {subjects.map(subj => (
                <button
                  key={subj}
                  onClick={() => setSelectedSubject(subj)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition border border-slate-200 cursor-pointer ${
                    selectedSubject === subj
                      ? "bg-[#1E40AF] border-[#1E40AF] text-white shadow-sm"
                      : "bg-slate-50 text-slate-650 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  {subj}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* NOTES DIRECTORY */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredNotes.length > 0 ? (
            filteredNotes.map((note) => (
              <div 
                key={note.id} 
                className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col justify-between p-6 relative group"
              >
                {note.isPremium && (
                  <span className="absolute top-4 right-4 bg-amber-50 text-[#D97706] text-[9px] font-bold font-mono py-0.5 px-2.5 rounded border border-amber-200">
                    Premium lock
                  </span>
                )}
                
                <div className="space-y-4 bg-white">
                  <span className="text-[9px] font-mono font-black uppercase text-slate-400 block tracking-widest">{note.subject}</span>
                  <h4 className="font-extrabold text-slate-950 text-sm sm:text-base leading-snug group-hover:text-[#1E40AF] transition">
                    {note.title}
                  </h4>
                </div>

                <div className="border-t border-slate-100 pt-4 mt-6 flex justify-between items-center text-xs">
                  <div className="space-y-0.5">
                    <span className="text-slate-500 block font-semibold">Pages: {note.pages}</span>
                    <span className="text-[10px] text-slate-400 font-mono font-semibold">Updated: {note.updated}</span>
                  </div>
                  
                  <button
                    onClick={() => triggerDownloadAction(note.title, note.isPremium)}
                    className="p-3 bg-slate-55 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-slate-800 hover:text-[#1E40AF] hover:border-slate-300 transition inline-flex items-center gap-1.5 cursor-pointer font-bold shrink-0 text-xs"
                  >
                    <Download className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#1E40AF]" />
                    Download PDF
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="lg:col-span-3 text-center py-16 bg-white border border-slate-200 rounded-2xl max-w-sm mx-auto p-6 space-y-4">
              <FolderSync className="h-10 w-10 text-slate-350 mx-auto animate-spin" />
              <h4 className="font-bold text-slate-900">No Revision Sheets Found</h4>
              <p className="text-xs text-slate-500">Try selecting other tags or resetting the query filter.</p>
            </div>
          )}
        </div>
      </section>

    </div>
  );
}
