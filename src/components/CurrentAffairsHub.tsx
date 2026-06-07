import React from "react";
import { currentAffairsList, mcqsList } from "../data";
import { Newspaper, Calendar, Globe, Building2, BookCheck, ClipboardList, HelpCircle, CheckCircle2, AlertCircle } from "lucide-react";

export default function CurrentAffairsHub() {
  const [selectedCategory, setSelectedCategory] = React.useState<"Rajasthan" | "National" | "International" | "PIB" | "Newspaper">("Rajasthan");
  
  // MCQ state
  const [activeMcqIdx, setActiveMcqIdx] = React.useState(0);
  const [selectedOption, setSelectedOption] = React.useState<number | null>(null);
  const [submittedAnswer, setSubmittedAnswer] = React.useState(false);

  const filteredNews = currentAffairsList.filter((item) => item.category === selectedCategory || (selectedCategory === "National" && item.category === "International"));

  const tickerItems = [
    "🔥 RPSC Notifications: Tentative Exam dates for RAS Prelims announced; schedule uploaded to SSO portal.",
    "📢 RSMSSB Notice: Revised Patwari eligibility indices clarified. Direct entry starting soon.",
    "🎯 Sujas Special: Rajasthan Government launches upgraded startup seed capital limits via iStart incubators.",
    "💡 PIB Dispatch: Sovereign Gold Bonds eligible reserves set to track 8-year maturity periods."
  ];

  const categories: { id: "Rajasthan" | "National" | "PIB" | "Newspaper"; label: string; icon: any }[] = [
    { id: "Rajasthan", label: "Rajasthan Current Affairs", icon: BookCheck },
    { id: "National", label: "National & International", icon: Globe },
    { id: "PIB", label: "PIB & Budget Updates", icon: Building2 },
    { id: "Newspaper", label: "Daily Newspaper Analysis", icon: Newspaper }
  ];

  const activeMcq = mcqsList[activeMcqIdx];

  const handleMcqOptionSelect = (optionIdx: number) => {
    if (submittedAnswer) return;
    setSelectedOption(optionIdx);
  };

  const handleMcqSubmit = () => {
    if (selectedOption === null) return;
    setSubmittedAnswer(true);
  };

  const handleMcqNext = () => {
    setSelectedOption(null);
    setSubmittedAnswer(false);
    setActiveMcqIdx((prev) => (prev + 1) % mcqsList.length);
  };

  return (
    <section id="current-affairs" className="relative py-20 bg-[#F8FAFC] border-b border-slate-200/60 overflow-hidden">
      
      {/* Animated News Ticker */}
      <div className="w-full bg-[#0F172A] border-y border-indigo-950 py-3 mb-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 flex items-center">
          <span className="shrink-0 bg-[#F59E0B] text-slate-950 text-xs font-mono font-bold px-3 py-1 rounded mr-4 uppercase tracking-wider animate-pulse flex items-center gap-1">
            <ClipboardList className="h-3 w-3" /> Live Updates
          </span>
          <div className="news-ticker-container w-full relative">
            <div className="animate-ticker text-sm text-slate-200 font-mono flex items-center space-x-12">
              {tickerItems.concat(tickerItems).map((ticker, idx) => (
                <span key={idx} className="inline-block shrink-0">
                  {ticker}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25">
            <Calendar className="h-4 w-4 text-[#F59E0B]" />
            <span className="text-xs font-mono font-bold tracking-wider text-[#0F172A] uppercase">
              DAILY REVISION PLATFORM
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight text-[#0F172A]">
            Current Affairs &amp; Newspaper Analysis
          </h2>
          <p className="text-sm sm:text-base text-slate-650 font-light leading-relaxed">
            Stay ahead in state exams with our structured summaries. No need to waste hours reading raw newspapers. We curate the exact syllabus questions for you every single morning.
          </p>
        </div>

        {/* Core Layout Grid: News summaries left, MCQs Practice right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Daily Summaries & Bullet briefs */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Category tabs */}
            <div className="flex flex-wrap gap-2 pb-2">
              {categories.map((cat) => {
                const Icon = cat.icon;
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    id={`btn-ca-cat-${cat.id}`}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-sans font-semibold border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#0F172A] border-[#F59E0B]/50 text-[#F59E0B]"
                        : "bg-white border-slate-200/80 text-slate-600 hover:text-[#0F172A] hover:bg-slate-50"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0 animate-pulse-slow" />
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Summaries view list */}
            <div className="space-y-4">
              {filteredNews.length > 0 ? (
                filteredNews.map((news) => (
                  <div key={news.id} className="p-6 rounded-2xl bg-white border border-slate-200/80 space-y-4 shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono tracking-wider font-bold text-teal-650 px-2 py-0.5 rounded bg-teal-500/10 border border-teal-500/20">
                        {news.category} GK Series
                      </span>
                      <span className="text-xs font-mono text-slate-500">{news.date}</span>
                    </div>

                    <h3 className="text-base sm:text-lg font-display font-bold text-[#0F172A] leading-snug">
                      {news.title}
                    </h3>
                    
                    <p className="text-xs sm:text-sm text-slate-650 font-light leading-relaxed">
                      {news.content}
                    </p>

                    <div className="space-y-2 pt-2 border-t border-slate-100">
                      <p className="text-xs font-mono text-[#F59E0B] font-bold">🎯 Syllabus Takeaways / Exam Target Points:</p>
                      <ul className="space-y-1.5 list-none pl-1">
                        {news.summaryPoints.map((pt, i) => (
                          <li key={i} className="text-xs text-slate-600 flex items-start gap-2">
                            <span className="text-[#F59E0B] font-bold mt-0.5 shrink-0">&bull;</span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-12 text-center rounded-2xl bg-white border border-slate-200/80 space-y-2">
                  <p className="text-slate-600 font-sans text-sm">No recent analytical briefs recorded for this category yet.</p>
                  <p className="text-xs text-slate-400">Checking current state database index...</p>
                  <button 
                    onClick={() => setSelectedCategory("Rajasthan")}
                    className="text-[#F59E0B] text-xs hover:underline mt-4 cursor-pointer"
                  >
                    View Rajasthan Special Affairs &rarr;
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Quiz Arena - MCQ Practice with Explanations */}
          <div className="lg:col-span-5 bg-[#0F172A] border border-indigo-950/80 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl sticky top-24 text-white">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded bg-amber-500/10 text-[#F59E0B] border border-amber-500/20 text-xs font-mono font-bold flex items-center gap-1.5">
                <HelpCircle className="h-3.5 w-3.5 text-[#F59E0B]" /> DAILY MCQ STACK
              </span>
              <span className="text-xs font-mono text-slate-400">
                Question {activeMcqIdx + 1} of {mcqsList.length}
              </span>
            </div>

            {activeMcq && (
              <div className="space-y-5">
                {/* Topic and category label */}
                <div className="flex justify-between items-center text-[11px] font-mono">
                  <span className="text-slate-400">Class Topic:</span>
                  <span className="text-[#F59E0B] font-bold">{activeMcq.category}</span>
                </div>

                {/* Question */}
                <h3 className="text-sm sm:text-base font-display font-medium text-white leading-normal">
                  {activeMcq.question}
                </h3>

                {/* Options list */}
                <div className="space-y-2.5 pt-2">
                  {activeMcq.options.map((opt, oIdx) => {
                    const isSelected = selectedOption === oIdx;
                    const isCorrectOption = activeMcq.correctOptionIndex === oIdx;

                    let optionStyle = "bg-slate-950 border-indigo-950 text-slate-300 hover:border-slate-800";
                    if (isSelected) {
                      optionStyle = "bg-slate-950 border-[#F59E0B]/50 text-[#F59E0B] ring-1 ring-[#F59E0B]/30";
                    }

                    if (submittedAnswer) {
                      if (isCorrectOption) {
                        optionStyle = "bg-emerald-500/10 border-emerald-500/70 text-emerald-450 ring-1 ring-emerald-500/30 font-semibold";
                      } else if (isSelected) {
                        optionStyle = "bg-rose-500/10 border-rose-500/70 text-rose-400 ring-1 ring-rose-500/30";
                      } else {
                        optionStyle = "bg-slate-950/40 border-slate-950 text-slate-500 opacity-80";
                      }
                    }

                    return (
                      <button
                        key={oIdx}
                        id={`mcq-option-${oIdx}`}
                        onClick={() => handleMcqOptionSelect(oIdx)}
                        disabled={submittedAnswer}
                        className={`w-full text-left p-3.5 sm:p-4 rounded-xl text-xs sm:text-sm font-sans transition-all border flex items-center justify-between gap-3 ${optionStyle}`}
                      >
                        <span className="flex items-start gap-4">
                          <span className={`w-5.5 h-5.5 rounded-full border border-slate-700 flex items-center justify-center font-mono text-[10px] shrink-0 ${
                            isSelected ? "border-[#F59E0B] bg-[#F59E0B] text-slate-950 font-bold" : "bg-slate-950"
                          }`}>
                            {String.fromCharCode(65 + oIdx)}
                          </span>
                          <span>{opt}</span>
                        </span>
                        {submittedAnswer && isCorrectOption && (
                          <CheckCircle2 className="h-4.5 w-4.5 text-emerald-400 shrink-0" />
                        )}
                        {submittedAnswer && isSelected && !isCorrectOption && (
                          <AlertCircle className="h-4.5 w-4.5 text-rose-450 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Explanatory Block or Action CTA buttons */}
                <div className="pt-2">
                  {!submittedAnswer ? (
                    <button
                      id="mcq-btn-submit"
                      disabled={selectedOption === null}
                      onClick={handleMcqSubmit}
                      className={`w-full py-3.5 rounded-xl font-display font-bold text-xs sm:text-sm transition duration-300 uppercase tracking-widest cursor-pointer ${
                        selectedOption === null
                          ? "bg-slate-950 text-slate-600 border border-slate-900 cursor-not-allowed"
                          : "bg-gradient-to-r from-amber-400 to-[#F59E0B] text-slate-950 shadow-md hover:from-amber-300"
                      }`}
                    >
                      Verify Selection / Submit
                    </button>
                  ) : (
                    <div className="space-y-4">
                      {/* Explanatory notes */}
                      <div className="p-4 rounded-xl bg-slate-950 border border-indigo-950 text-xs text-slate-300 font-sans space-y-2 animate-fadeIn">
                        <p className="font-mono text-[#F59E0B] font-bold flex items-center gap-1">
                          📖 EXAMINER ANSWER GUIDE:
                        </p>
                        <p className="leading-relaxed text-[11px] sm:text-xs text-slate-200">
                          {activeMcq.explanation}
                        </p>
                      </div>

                      <button
                        id="mcq-btn-next"
                        onClick={handleMcqNext}
                        className="w-full py-3 rounded-xl bg-slate-950 border border-indigo-950 text-white font-display font-semibold hover:border-slate-800 hover:text-[#F59E0B] transition cursor-pointer text-xs sm:text-sm inline-flex items-center justify-center gap-2"
                      >
                        <span>Next Question from stack</span>
                        <span>&rarr;</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
