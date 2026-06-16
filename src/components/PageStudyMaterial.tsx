import React from "react";
import {
  BookOpen, Download, Search, Sparkles, FolderSync,
  Globe, Map, Landmark, BookMarked, PenLine, Calculator, ChevronDown
} from "lucide-react";

interface PageStudyMaterialProps {
  onNavigate: (path: string) => void;
}

type Note = { id: string; title: string; category: string; subject: string; pages: string; updated: string; isPremium: boolean };

const allNotes: Note[] = [
  // RAJASTHAN POLITY
  { id: "p1", title: "Constitution, Panchayati Raj & Local Governance", category: "Rajasthan Polity", subject: "Rajasthan Polity", pages: "54 Pages", updated: "June 10, 2026", isPremium: false },
  { id: "p2", title: "Administrative Structure & State Legislature", category: "Rajasthan Polity", subject: "Rajasthan Polity", pages: "38 Pages", updated: "June 12, 2026", isPremium: false },
  { id: "p3", title: "Rajasthan High Court & Judiciary System", category: "Rajasthan Polity", subject: "Rajasthan Polity", pages: "30 Pages", updated: "June 14, 2026", isPremium: false },
  // RAJASTHAN GEOGRAPHY
  { id: "gr1", title: "Physical Features, Rivers & Climate Zones of Rajasthan", category: "Geography", subject: "Rajasthan Geography", pages: "60 Pages", updated: "June 08, 2026", isPremium: false },
  { id: "gr2", title: "Minerals, Soil Types & Wildlife Reserves", category: "Geography", subject: "Rajasthan Geography", pages: "44 Pages", updated: "June 09, 2026", isPremium: false },
  { id: "gr3", title: "Rajasthan Districts — Map Work & Regional Division", category: "Geography", subject: "Rajasthan Geography", pages: "32 Pages", updated: "June 11, 2026", isPremium: false },
  // INDIA GEOGRAPHY
  { id: "gi1", title: "Physiographic Divisions & Drainage Systems of India", category: "Geography", subject: "India Geography", pages: "72 Pages", updated: "June 06, 2026", isPremium: false },
  { id: "gi2", title: "Climate, Natural Vegetation & Economic Resources", category: "Geography", subject: "India Geography", pages: "50 Pages", updated: "June 07, 2026", isPremium: false },
  { id: "gi3", title: "Indian Agriculture, Industry & Transport Networks", category: "Geography", subject: "India Geography", pages: "45 Pages", updated: "June 10, 2026", isPremium: false },
  // WORLD GEOGRAPHY
  { id: "gw1", title: "Continents, Oceans & Major Mountain Ranges", category: "Geography", subject: "World Geography", pages: "66 Pages", updated: "June 04, 2026", isPremium: false },
  { id: "gw2", title: "Latitude, Longitude, Time Zones & Map Work", category: "Geography", subject: "World Geography", pages: "35 Pages", updated: "June 05, 2026", isPremium: false },
  { id: "gw3", title: "World Climate Zones, Biomes & Ocean Currents", category: "Geography", subject: "World Geography", pages: "40 Pages", updated: "June 07, 2026", isPremium: false },
  // GEOGRAPHY FOUNDATION
  { id: "gf1", title: "Basics of Physical & Human Geography", category: "Geography", subject: "Geography Foundation", pages: "28 Pages", updated: "June 01, 2026", isPremium: false },
  { id: "gf2", title: "Maps, Scale, Projections & Spatial Concepts", category: "Geography", subject: "Geography Foundation", pages: "22 Pages", updated: "June 02, 2026", isPremium: false },
  // RAJ ART & CULTURE
  { id: "ac1", title: "Folk Arts, Paintings & Classical Dance Forms", category: "Raj Art & Culture", subject: "Raj Art & Culture", pages: "48 Pages", updated: "June 13, 2026", isPremium: false },
  { id: "ac2", title: "Fairs, Festivals, Costumes & Architecture of Rajasthan", category: "Raj Art & Culture", subject: "Raj Art & Culture", pages: "42 Pages", updated: "June 14, 2026", isPremium: false },
  // INDIAN HISTORY
  { id: "ih1", title: "Ancient India — Indus Valley, Vedic Period & Mauryan Empire", category: "Indian History", subject: "Indian History", pages: "68 Pages", updated: "June 05, 2026", isPremium: false },
  { id: "ih2", title: "Medieval India — Delhi Sultanate, Mughal Empire & Bhakti Movement", category: "Indian History", subject: "Indian History", pages: "60 Pages", updated: "June 06, 2026", isPremium: false },
  { id: "ih3", title: "Modern India — British Rule, Freedom Struggle & Independence", category: "Indian History", subject: "Indian History", pages: "75 Pages", updated: "June 08, 2026", isPremium: false },
  // HINDI & ENGLISH
  { id: "he1", title: "Hindi Grammar — Sandhi, Samas, Karak & Ras", category: "Hindi & English", subject: "Hindi & English", pages: "50 Pages", updated: "June 09, 2026", isPremium: false },
  { id: "he2", title: "English Grammar — Tenses, Active-Passive & Articles", category: "Hindi & English", subject: "Hindi & English", pages: "44 Pages", updated: "June 10, 2026", isPremium: false },
  { id: "he3", title: "Comprehension & Essay Writing — Hindi & English", category: "Hindi & English", subject: "Hindi & English", pages: "36 Pages", updated: "June 12, 2026", isPremium: false },
  // MATHS & REASONING
  { id: "mr1", title: "Number System, LCM-HCF, Percentage & Profit-Loss", category: "Maths & Reasoning", subject: "Maths & Reasoning", pages: "58 Pages", updated: "June 07, 2026", isPremium: false },
  { id: "mr2", title: "Ratio, Proportion, Time-Work & Speed-Distance", category: "Maths & Reasoning", subject: "Maths & Reasoning", pages: "46 Pages", updated: "June 09, 2026", isPremium: false },
  { id: "mr3", title: "Logical Reasoning — Series, Analogies, Coding & Puzzles", category: "Maths & Reasoning", subject: "Maths & Reasoning", pages: "52 Pages", updated: "June 11, 2026", isPremium: false },
];

const geoSubjects = ["All Geography", "Rajasthan Geography", "India Geography", "World Geography", "Geography Foundation"];

const mainCategories = [
  { key: "All", label: "All Subjects", icon: BookOpen },
  { key: "Rajasthan Polity", label: "Rajasthan Polity", icon: Landmark },
  { key: "Geography", label: "Geography", icon: Globe },
  { key: "Raj Art & Culture", label: "Raj Art & Culture", icon: BookMarked },
  { key: "Indian History", label: "Indian History", icon: Map },
  { key: "Hindi & English", label: "Hindi & English", icon: PenLine },
  { key: "Maths & Reasoning", label: "Maths & Reasoning", icon: Calculator },
];

export default function PageStudyMaterial({ onNavigate }: PageStudyMaterialProps) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState("All");
  const [selectedGeoSub, setSelectedGeoSub] = React.useState("All Geography");

  const filteredNotes = allNotes.filter(n => {
    const matchSearch = n.title.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchSearch) return false;
    if (selectedCategory === "All") return true;
    if (selectedCategory === "Geography") {
      if (selectedGeoSub === "All Geography") return n.category === "Geography";
      return n.subject === selectedGeoSub;
    }
    return n.category === selectedCategory;
  });

  const triggerDownload = (title: string) => {
    const alertDiv = document.createElement("div");
    alertDiv.className = "fixed bottom-5 right-5 bg-blue-900 border-l-4 border-[#F59E0B] text-white p-4 rounded-lg shadow-xl z-50 text-xs font-mono";
    alertDiv.innerHTML = `🏆 Download: <strong>${title.replace(/\s+/g, "_")}.pdf</strong> compiled from Genius Path cloud.`;
    document.body.appendChild(alertDiv);
    setTimeout(() => alertDiv.remove(), 4500);
  };

  return (
    <div className="bg-[#FAFBFD] min-h-screen pb-20">

      {/* HEADER */}
      <section className="bg-gradient-to-r from-blue-855 via-[#1E40AF] to-blue-700 py-16 px-4 md:px-8 text-white text-center relative rounded-b-[2rem] shadow-md">
        <div className="absolute top-0 left-12 w-80 h-80 bg-white/5 rounded-full blur-[110px] pointer-events-none" />
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 border border-white/20 rounded text-xs text-white font-mono tracking-widest uppercase font-bold">
            <Sparkles className="h-4 w-4 text-amber-300 animate-pulse" /> CLOUD STUDY DEPOT
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight text-white">
            Rajasthan Revision <span className="text-[#F59E0B]">Notes & PDFs</span>
          </h1>
          <p className="text-blue-100 text-xs sm:text-sm md:text-base max-w-2xl mx-auto font-medium">
            Concise bullet references and bilingual PDF manuals formatted for state civil syllabus revisions.
          </p>
        </div>
      </section>

      {/* FILTER PANEL */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-8 -mt-8 relative z-20 space-y-4">

        {/* Search */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search study notes by title or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 focus:border-[#1E40AF] focus:bg-white focus:outline-none rounded-xl text-xs sm:text-sm font-sans placeholder-slate-400 text-slate-900 transition font-medium"
            />
          </div>
        </div>

        {/* Main Category Tabs */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-4 space-y-4">
          <label className="text-[10px] font-mono font-black text-slate-400 uppercase tracking-widest block">SUBJECT CATEGORY:</label>
          <div className="flex flex-wrap gap-2">
            {mainCategories.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => {
                  setSelectedCategory(key);
                  if (key !== "Geography") setSelectedGeoSub("All Geography");
                }}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition border cursor-pointer ${selectedCategory === key
                    ? "bg-[#1E40AF] border-[#1E40AF] text-white shadow-sm"
                    : "bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                {label}
              </button>
            ))}
          </div>

          {/* Geography Sub-Dropdowns */}
          {selectedCategory === "Geography" && (
            <div className="pt-3 border-t border-slate-100 space-y-2">
              <label className="text-[10px] font-mono font-black text-[#1E40AF] uppercase tracking-widest block">
                SELECT GEOGRAPHY SECTION:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {geoSubjects.map(gs => (
                  <button
                    key={gs}
                    onClick={() => setSelectedGeoSub(gs)}
                    className={`flex items-center justify-between gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold transition border cursor-pointer ${selectedGeoSub === gs
                        ? "bg-blue-50 border-[#1E40AF] text-[#1E40AF]"
                        : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-blue-50 hover:text-[#1E40AF]"
                      }`}
                  >
                    <span>{gs}</span>
                    <ChevronDown className={`h-3 w-3 shrink-0 transition-transform ${selectedGeoSub === gs ? "rotate-180" : ""}`} />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* NOTES GRID */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        {filteredNotes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNotes.map((note) => (
              <div
                key={note.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between p-6 relative group"
              >
                <div className="space-y-3">
                  <span className="text-[9px] font-mono font-black uppercase text-[#1E40AF] bg-blue-50 border border-blue-100 px-2 py-0.5 rounded tracking-widest">
                    {note.subject}
                  </span>
                  <h4 className="font-extrabold text-slate-900 text-sm leading-snug group-hover:text-[#1E40AF] transition">
                    {note.title}
                  </h4>
                </div>

                <div className="border-t border-slate-100 pt-4 mt-4 flex justify-between items-center text-xs">
                  <div className="space-y-0.5">
                    <span className="text-slate-500 block font-semibold">{note.pages}</span>
                    <span className="text-[10px] text-slate-400 font-mono">Updated: {note.updated}</span>
                  </div>
                  <button
                    onClick={() => triggerDownload(note.title)}
                    className="flex items-center gap-1.5 px-3 py-2 bg-slate-50 hover:bg-[#1E40AF] border border-slate-200 hover:border-[#1E40AF] rounded-xl text-slate-700 hover:text-white transition font-bold text-xs cursor-pointer"
                  >
                    <Download className="h-4 w-4 shrink-0" />
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white border border-slate-200 rounded-2xl max-w-sm mx-auto p-6 space-y-4">
            <FolderSync className="h-10 w-10 text-slate-350 mx-auto animate-spin" />
            <h4 className="font-bold text-slate-900">No Notes Found</h4>
            <p className="text-xs text-slate-500">Try selecting another category or clearing the search.</p>
          </div>
        )}
      </section>

    </div>
  );
}
