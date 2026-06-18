import React from "react";
import { Trophy, Sparkles, Clock3, ArrowLeft } from "lucide-react";

interface PageResultsProps {
  onNavigate: (path: string) => void;
}

export default function PageResults({ onNavigate }: PageResultsProps) {
  return (
    <div className="bg-[#FAFBFD] min-h-screen pb-20">
      <section className="bg-gradient-to-r from-blue-805 via-[#1E40AF] to-blue-700 py-16 px-4 md:px-8 text-white text-center relative rounded-b-[2rem] shadow-md border-b-0">
        <div className="absolute top-0 right-10 w-90 h-90 bg-white/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 border border-white/20 rounded text-xs text-white font-mono tracking-widest uppercase font-bold">
            <Trophy className="h-4 w-4 text-amber-300 animate-pulse" /> Results Archive
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight text-white">
            Coming <span className="text-[#F59E0B]">Soon</span>
          </h1>
          <p className="text-blue-100 text-xs sm:text-sm md:text-base max-w-2xl mx-auto font-medium">
            We are preparing the results section. For now, this page is intentionally empty and will be updated when the rank directory is ready.
          </p>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 md:px-8 pt-10">
        <div className="bg-white border border-slate-200 rounded-3xl shadow-lg p-8 sm:p-10 text-center space-y-6">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center">
            <Sparkles className="h-8 w-8 text-[#1E40AF]" />
          </div>

          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">No results published yet</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              This area is reserved for future results, rank lists, and student stories. We’ll open it once the content is ready.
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
