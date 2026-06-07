import React from "react";
import { 
  Trophy, 
  Clock, 
  HelpCircle, 
  Sparkles, 
  Play, 
  CheckCircle,
  FileText, 
  BarChart, 
  TrendingUp, 
  Award,
  ChevronRight,
  BookOpen
} from "lucide-react";
import { MockTest } from "../types";

interface PageTestSeriesProps {
  mockTests: MockTest[];
  onNavigate: (path: string) => void;
}

export default function PageTestSeries({ 
  mockTests, 
  onNavigate 
}: PageTestSeriesProps) {

  const [activeTab, setActiveTab] = React.useState<"mocks" | "pyqs">("mocks");
  const [runningTest, setRunningTest] = React.useState<MockTest | null>(null);
  const [timeLeft, setTimeLeft] = React.useState<number>(0);
  const [testResult, setTestResult] = React.useState<string | null>(null);

  React.useEffect(() => {
    let intervalId: any;
    if (runningTest && timeLeft > 0) {
      intervalId = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (runningTest && timeLeft === 0) {
      handleCompleteSimulation();
    }
    return () => clearInterval(intervalId);
  }, [runningTest, timeLeft]);

  // Simulate starting test countdown
  const handleStartSimulatedTest = (test: MockTest) => {
    setRunningTest(test);
    setTimeLeft(10); // 10 seconds simulation instead of 180 minutes to feel active!
    setTestResult(null);
  };

  const handleCompleteSimulation = () => {
    setRunningTest(null);
    setTestResult(`Congratulations! Your simulated submission score is: ${(85 + Math.random() * 25).toFixed(1)} / 200. Check exact descriptive key mappings in My Prep Desk!`);
  };

  // Static PYQ index list
  const pyqPapers = [
    { year: "2024", name: "RAS Prelims Paper General Studies GS-I", size: "2.4 MB", questions: 150 },
    { year: "2023", name: "RPSC School Lecturer General Paper-I Core GK", size: "1.8 MB", questions: 75 },
    { year: "2023", name: "RSMSSB Patwari Complete Single Session PYQ Booklet", size: "3.1 MB", questions: 150 },
    { year: "2022", name: "RAS Mains General Studies Descriptive Questions GS-I to IV", size: "8.6 MB", questions: 80 }
  ];

  return (
    <div className="bg-[#FAFBFD] min-h-screen pb-20">
      
      {/* HEADER SPECS - Royal Blue Gradient */}
      <section className="bg-gradient-to-r from-blue-850 via-[#1E40AF] to-blue-700 py-16 px-4 md:px-8 text-white relative rounded-b-[2rem] shadow-md border-b-0">
        <div className="absolute top-0 right-10 w-90 h-90 bg-white/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8 space-y-4 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 border border-white/20 rounded text-xs text-white font-mono tracking-widest uppercase font-bold">
              <Trophy className="h-4 w-4 text-[#F59E0B] animate-bounce" /> Verified RPSC Formats
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight text-white">
              Sovereign <span className="text-[#F59E0B]">Test Series Arena</span>
            </h1>
            
            <p className="text-blue-100 text-xs sm:text-sm md:text-base max-w-2xl font-medium">
              Validate conceptual strength alongside Rajasthan's brightest aspirants. Master precise state answer boundaries, negative elimination metrics, and time checklists.
            </p>
          </div>

          <div className="md:col-span-4 bg-white p-6 rounded-2xl border border-slate-200 text-center space-y-3 shrink-0 shadow-lg text-slate-800">
            <BarChart className="h-8 w-8 text-[#1E40AF] mx-auto" />
            <h4 className="font-mono text-xs text-[#1E40AF] font-bold uppercase tracking-widest">Active Cohort Metrics:</h4>
            <div className="text-2xl font-black text-[#1E40AF]">42,840+ Mocks Taken</div>
            <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Natively synced in physical and online classrooms daily.</p>
          </div>
        </div>
      </section>

      {/* TABS ROW */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-8 -mt-8 relative z-20">
        <div className="bg-white rounded-2xl border border-slate-205 border-slate-200 shadow-md p-3 flex gap-2">
          <button
            onClick={() => setActiveTab("mocks")}
            className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold tracking-wide transition cursor-pointer ${
              activeTab === "mocks"
                ? "bg-[#1E40AF] text-white shadow-xs"
                : "text-slate-650 hover:bg-slate-100"
            }`}
          >
            Live Target Mock Tests
          </button>
          
          <button
            onClick={() => setActiveTab("pyqs")}
            className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold tracking-wide transition cursor-pointer ${
              activeTab === "pyqs"
                ? "bg-[#1E40AF] text-white shadow-xs"
                : "text-slate-655 text-slate-600 hover:bg-slate-100"
            }`}
          >
            Previous Year Papers (PYQs)
          </button>
        </div>
      </section>

      {/* ACTIVE TEST SIMULATOR BULLETIN IF SELECTED */}
      {runningTest && (
        <section className="max-w-7xl mx-auto px-4 md:px-8 mb-8">
          <div className="bg-amber-50 text-slate-900 p-6 rounded-2xl border-2 border-[#F59E0B]/30 shadow-md space-y-4 flex flex-col sm:flex-row justify-between items-center">
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-[#D97706] font-bold uppercase tracking-wider block">TEST IN PROGRESS</span>
              <h4 className="font-extrabold text-sm sm:text-base text-slate-950">{runningTest.title}</h4>
              <p className="text-xs text-slate-600 font-medium">Auto compiling results block when timer reaches zero.</p>
            </div>
            
            <div className="p-4 bg-white rounded-xl border border-amber-200 text-center shrink-0 min-w-[120px] shadow-xs">
              <div className="text-2xl font-black text-[#D97706] font-mono">00:0{timeLeft}</div>
              <span className="text-[9px] font-mono uppercase text-slate-500 font-bold">Simulated Time</span>
            </div>
          </div>
        </section>
      )}

      {/* SUCCESS POPUP REPORT */}
      {testResult && (
        <section className="max-w-7xl mx-auto px-4 md:px-8 mb-8">
          <div className="bg-emerald-50 border-l-4 border-emerald-500 p-6 rounded-r-2xl shadow-sm text-slate-900 flex justify-between items-start gap-4">
            <div className="space-y-2">
              <h4 className="font-mono text-xs font-black text-emerald-800 uppercase tracking-widest">SUBMISSION SUCCESS</h4>
              <p className="text-xs sm:text-sm font-semibold leading-relaxed font-sans">{testResult}</p>
            </div>
            <button 
              onClick={() => setTestResult(null)}
              className="text-xs font-bold text-slate-505 text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        </section>
      )}

      {/* DOUBLE GRIDS AND CONTENT */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* MAIN MODULE CONTENT */}
        <div className="lg:col-span-8">
          {activeTab === "mocks" ? (
            <div className="space-y-6">
              <div className="border-b border-slate-200 pb-3">
                <h3 className="font-extrabold text-slate-900 text-base">Active Target Mock Practice Suites</h3>
              </div>

              <div className="space-y-4">
                {mockTests.map((test) => (
                  <div 
                    key={test.id} 
                    className="p-5 rounded-2xl bg-white border border-slate-200 hover:shadow-md transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs"
                  >
                    <div className="space-y-2 max-w-lg">
                      <div className="flex gap-2 items-center flex-wrap">
                        <span className="text-[9px] font-mono font-bold bg-blue-50 text-[#1E40AF] px-2.5 py-0.5 rounded border border-blue-100">
                          {test.examCategory} Core
                        </span>
                        <span className="text-[9px] font-mono text-slate-450 text-slate-400 font-semibold">Avg state Score: {test.avgScore}</span>
                      </div>
                      
                      <h4 className="font-extrabold text-slate-900 text-sm sm:text-base leading-tight">
                        {test.title}
                      </h4>

                      <div className="flex gap-4 text-xs text-slate-500 font-sans font-medium">
                        <span className="flex items-center gap-1">
                          <CheckCircle className="h-3.5 w-3.5 text-slate-400" /> {test.questionsCount} Multiple Choices
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-slate-400" /> {test.timeMinutes} Minutes
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleStartSimulatedTest(test)}
                      disabled={runningTest !== null}
                      className="px-5 py-3 bg-[#1E40AF] hover:bg-blue-800 text-white font-extrabold rounded-xl text-xs font-mono transition inline-flex items-center gap-1 shrink-0 self-start sm:self-auto cursor-pointer disabled:opacity-50 shadow-sm"
                    >
                      <Play className="h-3.5 w-3.5 fill-current text-white" /> START WORKSPACE TEST
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="border-b border-slate-200 pb-3">
                <h3 className="font-extrabold text-slate-900 text-base">RPSC Solved Historical Catalogs</h3>
              </div>

              <div className="space-y-4">
                {pyqPapers.map((paper, i) => (
                  <div 
                    key={i} 
                    className="p-5 rounded-2xl bg-white border border-slate-200 hover:shadow-md transition duration-150 flex flex-col sm:flex-row justify-between sm:items-center gap-4 shadow-xs"
                  >
                    <div className="space-y-1.5 flex-1">
                      <div className="inline-flex px-2 py-0.5 font-mono text-[9px] bg-blue-50 text-[#1E40AF] font-bold rounded border border-blue-100">
                        RECRUITMENT YEAR {paper.year}
                      </div>
                      <h4 className="font-extrabold text-slate-900 text-sm leading-tight">
                        {paper.name}
                      </h4>
                      <p className="text-xs text-slate-650 text-slate-500 font-sans font-medium">Includes complete verified examiner descriptive benchmarks • Total questions: {paper.questions}</p>
                    </div>

                    <button
                      onClick={() => {
                        // Dummy trigger
                        const alertDiv = document.createElement("div");
                        alertDiv.className = "fixed bottom-5 right-5 bg-blue-900 border-l-4 border-[#F59E0B] text-white p-4 rounded-lg shadow-xl shrink-0 z-50 text-xs font-mono animate-fadeIn";
                        alertDiv.innerHTML = `🏆 PYQ Download successful: <strong>${paper.name.replace(/\s+/g, "_")}.pdf</strong> (Size: ${paper.size}) compiled. Check local downloads!`;
                        document.body.appendChild(alertDiv);
                        setTimeout(() => alertDiv.remove(), 4000);
                      }}
                      className="p-3 border border-slate-200 uppercase font-mono font-bold tracking-wide hover:border-[#1E40AF] hover:text-[#1E40AF] hover:bg-blue-50/50 text-slate-800 text-xs rounded-xl transition shrink-0 self-start sm:self-auto cursor-pointer font-sans"
                    >
                      DOWNLOAD {paper.size} &rarr;
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* SIDE BAR PERFORMANCE REPORTS - White Clean Card */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white text-slate-800 p-6 rounded-2xl border border-slate-200 shadow-md space-y-4">
            <div className="flex gap-2 items-center">
              <TrendingUp className="h-5 w-5 text-[#1E40AF]" />
              <h4 className="font-extrabold text-sm uppercase tracking-tight text-slate-900 font-sans">Performance Analytics</h4>
            </div>
            
            <p className="text-xs text-slate-600 leading-relaxed font-semibold">
              Subscriber performance stats sync organically. Enroll in target batches to unlock complete grading dashboards, state division ranking indices, and weak subject analysis maps.
            </p>

            <div className="border-t border-slate-100 pt-4 space-y-3 font-mono text-xs text-slate-700">
              <div className="flex justify-between items-center">
                <span>Active Core Aspirants:</span>
                <span className="text-slate-950 font-black">12,480+ Members</span>
              </div>
              <div className="flex justify-between items-center text-slate-750">
                <span>Average Session Score:</span>
                <span className="text-[#1E40AF] font-bold">84.2%</span>
              </div>
            </div>
            
            <button
              onClick={() => onNavigate("/courses")}
              className="w-full py-3 bg-[#1E40AF] hover:bg-blue-800 text-white font-sans text-xs font-extrabold rounded-xl transition cursor-pointer shadow-sm border-none"
            >
              UNLOCK FULL GRADE CHART
            </button>
          </div>
        </div>

      </section>

    </div>
  );
}
