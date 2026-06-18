import React from "react";
import {
  BookOpen,
  Search,
  Sparkles,
  Clock3,
  ArrowLeft,
  ChevronDown,
  Globe,
  Map,
  Landmark,
  BookMarked,
  PenLine,
  Calculator
} from "lucide-react";

interface PageStudyMaterialProps {
  onNavigate: (path: string) => void;
}

export default function PageStudyMaterial({ onNavigate }: PageStudyMaterialProps) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState("All");
  const [selectedGeoSub, setSelectedGeoSub] = React.useState("All Geography");

  const mainCategories = [
    { key: "All", label: "All Subjects", icon: BookOpen },
    { key: "Rajasthan Polity", label: "Rajasthan Polity", icon: Landmark },
    { key: "Geography", label: "Geography", icon: Globe },
    { key: "Raj Art & Culture", label: "Raj Art & Culture", icon: BookMarked },
    { key: "Indian History", label: "Indian History", icon: Map },
    { key: "Hindi & English", label: "Hindi & English", icon: PenLine },
    { key: "Maths & Reasoning", label: "Maths & Reasoning", icon: Calculator },
  ];

  const geoSubjects = ["All Geography", "Rajasthan Geography", "India Geography", "World Geography", "Geography Foundation"];

  return (
    <div className="bg-[#FAFBFD] min-h-screen pb-20">
      <section className="bg-gradient-to-r from-blue-855 via-[#1E40AF] to-blue-700 py-16 px-4 md:px-8 text-white text-center relative rounded-b-[2rem] shadow-md">
        <div className="absolute top-0 left-12 w-80 h-80 bg-white/5 rounded-full blur-[110px] pointer-events-none" />
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 border border-white/20 rounded text-xs text-white font-mono tracking-widest uppercase font-bold">
            <Sparkles className="h-4 w-4 text-amber-300 animate-pulse" /> Study Material
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight text-white">
            Notes <span className="text-[#F59E0B]">Coming Soon</span>
          </h1>
          <p className="text-blue-100 text-xs sm:text-sm md:text-base max-w-2xl mx-auto font-medium">
            We are still preparing the notes library. This section will open when the first study packs are ready.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-8 py-8 -mt-8 relative z-20 space-y-4">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-4 space-y-4">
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

          <div className="space-y-4">
            <label className="text-[10px] font-mono font-black text-slate-400 uppercase tracking-widest block">SUBJECT CATEGORY:</label>
            <div className="flex flex-wrap gap-2">
              {mainCategories.map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(key);
                    if (key !== "Geography") setSelectedGeoSub("All Geography");
                  }}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition border cursor-pointer ${
                    selectedCategory === key
                      ? "bg-[#1E40AF] border-[#1E40AF] text-white shadow-sm"
                      : "bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  {label}
                </button>
              ))}
            </div>

            {selectedCategory === "Geography" && (
              <div className="pt-3 border-t border-slate-100 space-y-2">
                <label className="text-[10px] font-mono font-black text-[#1E40AF] uppercase tracking-widest block">
                  SELECT GEOGRAPHY SECTION:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {geoSubjects.map((gs) => (
                    <button
                      key={gs}
                      type="button"
                      onClick={() => setSelectedGeoSub(gs)}
                      className={`flex items-center justify-between gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold transition border cursor-pointer ${
                        selectedGeoSub === gs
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
        </div>

        <div className="bg-white border border-slate-200 rounded-3xl shadow-lg p-8 sm:p-10 text-center space-y-6 max-w-3xl mx-auto">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center">
            <BookOpen className="h-8 w-8 text-[#1E40AF]" />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">Notes are not available yet</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              The study material area stays empty for now, but the search and category controls are ready for when notes are published.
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
