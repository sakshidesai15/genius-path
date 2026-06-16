import React from "react";
import {
  FileText,
  Download,
  CheckCircle,
  X,
  HelpCircle,
  Calendar,
  ChevronRight,
  Star,
  Globe,
  Compass,
  FileCheck,
  BookMarked
} from "lucide-react";
import { CurrentAffairsItem, MCQ } from "../types";

interface PageCurrentAffairsProps {
  currentAffairs: CurrentAffairsItem[];
  mcqs: MCQ[];
}

export default function PageCurrentAffairs({
  currentAffairs,
  mcqs
}: PageCurrentAffairsProps) {

  const [selectedCategory, setSelectedCategory] = React.useState<string>("All");
  const [answeredMcqs, setAnsweredMcqs] = React.useState<Record<string, number>>({});
  const [downloadingPdf, setDownloadingPdf] = React.useState<string | null>(null);

  const categories = ["All", "Rajasthan", "National", "International", "PIB"];

  const filteredAffairs = currentAffairs.filter((item) => {
    if (selectedCategory === "All") return true;
    return item.category.toLowerCase() === selectedCategory.toLowerCase();
  });

  const handleSelectOption = (mcqId: string, optionIndex: number) => {
    if (answeredMcqs[mcqId] !== undefined) return; // Prevent re-answering
    setAnsweredMcqs(prev => ({
      ...prev,
      [mcqId]: optionIndex
    }));
  };

  const triggerDownloadAction = (pdfTitle: string) => {
    setDownloadingPdf(pdfTitle);
    setTimeout(() => {
      setDownloadingPdf(null);
      // Create a dummy download trigger
      const alertDiv = document.createElement("div");
      alertDiv.className = "fixed bottom-5 right-5 bg-blue-900 border-l-4 border-[#F59E0B] text-white p-4 rounded-lg shadow-xl shrink-0 z-50 text-xs font-mono animate-fadeIn";
      alertDiv.innerHTML = `🏆 File ready: <strong>${pdfTitle.replace(/\s+/g, "_")}.pdf</strong> has been compiled from Genius Path research database successfully. Check your browser downloads!`;
      document.body.appendChild(alertDiv);
      setTimeout(() => alertDiv.remove(), 4000);
    }, 1500);
  };

  return (
    <div className="bg-[#FAFBFD] min-h-screen pb-20">

      {/* HEADER SPECS - Royal Blue Gradient */}
      <section className="bg-gradient-to-r from-blue-850 via-[#1E40AF] to-blue-700 py-16 px-4 md:px-8 text-white text-center relative rounded-b-[2rem] shadow-md">
        <div className="absolute top-0 left-10 w-96 h-96 bg-white/5 rounded-full blur-[90px] pointer-events-none" />

        <div className="max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/15 border border-white/20 rounded text-xs text-white font-mono tracking-widest uppercase font-bold">
            <Globe className="h-4 w-4 text-amber-300 animate-pulse" /> Live Affairs Spectrum
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
            Rajasthan & National <span className="text-[#F59E0B]">Affairs Bulletin</span>
          </h1>
          <p className="text-blue-100 text-xs sm:text-sm md:text-base max-w-2xl mx-auto font-medium">
            Stay aligned with state administrative updates, economic reviews, and central directives drafted daily for RPSC prelims & descriptive paper sets.
          </p>
        </div>
      </section>

      {/* FEATURED PDF DOWNLOAD BANNER */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pt-8 -mt-8 relative z-20">
        <div className="bg-gradient-to-r from-[#1E40AF] to-blue-700 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg border border-blue-600/30">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0 border border-white/20">
              <FileText className="h-6 w-6 text-[#F59E0B]" />
            </div>
            <div>
              <div className="text-[10px] font-mono font-black uppercase tracking-widest text-blue-200 mb-0.5">
                FREE DOWNLOAD · June 2026 · Info + Q&amp;A
              </div>
              <h3 className="text-white font-extrabold text-sm sm:text-base leading-tight">
                Current Affairs June 2026 — Key Info &amp; Practice Q&amp;A
              </h3>
              <p className="text-blue-200 text-xs font-medium mt-0.5">
                Topic-wise current affairs with explanatory notes and exam-ready Q&amp;A — free for all aspirants
              </p>
            </div>
          </div>
          <a
            href="/current-affairs-june-2026.pdf"
            download="Current_Affairs_June_2026_GeniusPath.pdf"
            className="shrink-0 flex items-center gap-2 px-5 py-3 bg-[#F59E0B] hover:bg-amber-400 text-slate-950 font-extrabold text-xs rounded-xl transition hover:scale-[1.03] active:scale-95 shadow-md cursor-pointer"
          >
            <Download className="h-4 w-4" />
            Download Free PDF
          </a>
        </div>
      </section>

      {/* TABS ROW */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-8 -mt-8 relative z-20">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-4 flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold tracking-wide transition border cursor-pointer ${selectedCategory === cat
                  ? "bg-[#1E40AF] border-[#1E40AF] text-white shadow-sm"
                  : "bg-slate-50 border-slate-150 text-slate-600 hover:text-slate-900 hover:bg-slate-155"
                  }`}
              >
                {cat} News
              </button>
            ))}
          </div>

          <button
            onClick={() => triggerDownloadAction(`${selectedCategory === "All" ? "Monthly" : selectedCategory}_Complete_Affairs_${new Date().getFullYear()}`)}
            className="px-4 py-2.5 bg-[#F59E0B] hover:bg-amber-500 text-slate-950 font-extrabold text-xs rounded-xl hover:scale-[1.02] transition active:scale-95 flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            <Download className="h-4 w-4" />
            Download Complete Compilation
          </button>
        </div>
      </section>

      {/* DOUBLE COLUMN PANELS */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">

        {/* LEFT COLUMN: AFFAIRS DIARY NEWS */}
        <div className="lg:col-span-7 space-y-8">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h2 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
              <Compass className="h-5 w-5 text-[#1E40AF]" /> Daily News Analysis Digests
            </h2>
            <span className="text-[10px] font-mono text-slate-400 uppercase font-black tracking-wider">
              {filteredAffairs.length} Bulletins available
            </span>
          </div>

          {filteredAffairs.length > 0 ? (
            <div className="space-y-6">
              {filteredAffairs.map((item) => (
                <div
                  key={item.id}
                  className="p-6 rounded-2xl bg-white border border-slate-200 hover:shadow-md transition duration-200 space-y-4 relative group overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-1.5 bg-[#1E40AF] h-full" />

                  <div className="flex justify-between items-center text-xs">
                    <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-widest text-[#1E40AF] bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded">
                      {item.category}
                    </span>
                    <span className="text-slate-500 font-mono flex items-center gap-1 text-[10px] font-semibold">
                      <Calendar className="h-3.5 w-3.5 text-slate-400" /> {item.date}
                    </span>
                  </div>

                  <h3 className="text-slate-900 font-extrabold text-sm sm:text-base leading-snug group-hover:text-[#1E40AF] transition">
                    {item.title}
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed">
                    {item.content}
                  </p>

                  {/* Summary Bullets */}
                  <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/60 space-y-2">
                    <div className="text-[10px] font-mono font-black text-slate-400 uppercase tracking-widest">
                      RPSC & RSMSSB Exams WRITING SYNOPSE:
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-700 font-sans font-medium">
                      {item.summaryPoints.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 leading-relaxed">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#1E40AF] shrink-0 mt-2" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* PDF download buttons */}
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-[9px] font-mono text-slate-400">Genius Path Reference #CA-{item.id}</span>
                    <button
                      onClick={() => triggerDownloadAction(`Bullet_Syllabus_Affair_${item.id}`)}
                      disabled={downloadingPdf !== null}
                      className="px-3.5 py-2 border border-slate-200 hover:border-[#1E40AF] hover:text-[#1E40AF] text-slate-600 font-bold font-sans text-xs rounded-lg transition-all inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      <FileCheck className="h-3.5 w-3.5" />
                      {downloadingPdf === `Bullet_Syllabus_Affair_${item.id}` ? "Generating PDF..." : "Export Syllabus PDF"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center bg-white border border-slate-200 rounded-2xl max-w-sm mx-auto space-y-4">
              <HelpCircle className="h-10 w-10 text-slate-350 mx-auto" />
              <h4 className="font-bold text-slate-800">No Articles Active</h4>
              <p className="text-xs text-slate-500 leading-normal">
                Try sorting other divisions or clear active filter tabs.
              </p>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: MCQ BOARD PRACTICE */}
        <div className="lg:col-span-5 space-y-8">
          <div className="border-b border-slate-200 pb-3">
            <h2 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
              <BookMarked className="h-5 w-5 text-[#1E40AF]" /> Daily MCQ Practice Portal
            </h2>
            <p className="text-[10px] text-slate-500 mt-1 font-sans font-medium">
              Daily practice high-yield RPSC & RSMSSB Exams problems with real-time feedback.
            </p>
          </div>

          <div className="space-y-6">
            {mcqs.map((mcq, idx) => {
              const selectedOption = answeredMcqs[mcq.id];
              const isAnswered = selectedOption !== undefined;
              const isCorrect = isAnswered && selectedOption === mcq.correctOptionIndex;

              return (
                <div key={mcq.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                  <div className="flex justify-between items-center text-[10px] font-mono">
                    <span className="text-[#1E40AF] font-bold uppercase tracking-wider">QUESTION {idx + 1}</span>
                    <span className="bg-blue-50 border border-blue-105 border-blue-100 text-[#1E40AF] px-2 py-0.5 rounded uppercase font-bold text-[9px]">{mcq.category}</span>
                  </div>

                  <p className="text-xs sm:text-sm font-extrabold text-[#0F172A] leading-relaxed">
                    {mcq.question}
                  </p>

                  {/* Options Stack */}
                  <div className="space-y-2">
                    {mcq.options.map((option, oIdx) => {
                      let optionStyle = "border-slate-200 hover:bg-slate-50 bg-white text-slate-700";

                      if (isAnswered) {
                        if (oIdx === mcq.correctOptionIndex) {
                          optionStyle = "bg-emerald-50 border-emerald-300 text-emerald-800 font-bold";
                        } else if (selectedOption === oIdx) {
                          optionStyle = "bg-rose-55 bg-rose-50 border-rose-300 text-rose-800 font-bold";
                        } else {
                          optionStyle = "opacity-60 border-slate-100 bg-slate-50 text-slate-400";
                        }
                      }

                      return (
                        <button
                          key={oIdx}
                          disabled={isAnswered}
                          onClick={() => handleSelectOption(mcq.id, oIdx)}
                          className={`w-full text-left p-3 border rounded-xl text-xs sm:text-sm font-sans font-semibold tracking-wide transition relative flex items-center ${optionStyle} ${!isAnswered ? "cursor-pointer" : ""}`}
                        >
                          <span className="w-5 h-5 rounded-full bg-slate-100 border border-slate-200 text-[10px] flex items-center justify-center font-bold text-slate-600 shrink-0 mr-3">
                            {String.fromCharCode(65 + oIdx)}
                          </span>
                          <span className="flex-1">{option}</span>

                          {isAnswered && oIdx === mcq.correctOptionIndex && (
                            <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0 ml-2" />
                          )}
                          {isAnswered && selectedOption === oIdx && oIdx !== mcq.correctOptionIndex && (
                            <X className="h-4 w-4 text-rose-600 shrink-0 ml-2" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* MCQ Explanations */}
                  {isAnswered && (
                    <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-2 animate-fadeIn text-xs">
                      <div className="font-bold text-slate-900 flex items-center gap-1.5">
                        <CheckCircle className="h-4 w-4 text-emerald-505 text-emerald-600 shrink-0" />
                        Explanation:
                      </div>
                      <p className="text-slate-600 leading-relaxed font-sans font-medium">
                        {mcq.explanation}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </section>

    </div>
  );
}
