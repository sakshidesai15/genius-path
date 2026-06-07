import React from "react";
import { X, GraduationCap, ArrowRight, ShieldAlert, Sparkles } from "lucide-react";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (name: string, exam: string) => void;
}

export default function LoginModal({ isOpen, onClose, onLoginSuccess }: LoginModalProps) {
  const [name, setName] = React.useState("");
  const [selectedExam, setSelectedExam] = React.useState("ras");
  const [errorMsg, setErrorMsg] = React.useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg("Please enter your name to personalize your study folder.");
      return;
    }
    
    // Success simulation
    onLoginSuccess(name.trim(), selectedExam);
    onClose();
  };

  const handleSimulateTopper = () => {
    setName("Ramesh Yadav");
    setSelectedExam("ras");
    // Directly submit
    onLoginSuccess("Ramesh Yadav", "ras");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      {/* Container Card */}
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        
        {/* Close Button Button */}
        <button
          id="btn-login-close"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-slate-950 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800"
          aria-label="Close credentials popup"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Modal headers */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto border border-amber-500/20">
            <GraduationCap className="h-6 w-6 stroke-[2]" />
          </div>
          <h3 className="text-xl sm:text-2xl font-display font-black text-white">
            Access Student Space
          </h3>
          <p className="text-xs text-slate-400 max-w-[300px] mx-auto font-sans leading-normal">
            No password required! Simply enter your name to simulate a full custom topper analytical dashboard.
          </p>
        </div>

        {/* Form controls */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* User's Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400 font-mono" htmlFor="student-name-input">
              ENTER YOUR FULL NAME
            </label>
            <input
              type="text"
              id="student-name-input"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setErrorMsg("");
              }}
              className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500/50 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none placeholder-slate-650"
              placeholder="e.g. Priyesh Sen"
              autoFocus
            />
          </div>

          {/* Exam choice selection */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400 font-mono">
              TARGET EXAMINATION FIELD
            </label>
            <select
              value={selectedExam}
              onChange={(e) => setSelectedExam(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500/50 rounded-xl px-4 py-3.5 text-sm text-slate-300 focus:outline-none"
            >
              <option value="ras">RPSC RAS Prelims &amp; Mains Integrated</option>
              <option value="rpsc-1st">RPSC School Lecturer (Paper I)</option>
              <option value="rpsc-2nd">RPSC 2nd Grade Master General</option>
              <option value="cet-grad">RSMSSB CET (Graduation Levels)</option>
              <option value="patwari">RSMSSB Patwari Blueprint Scheme</option>
            </select>
          </div>

          {/* Alert messages error banner */}
          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/20 text-rose-450 text-xs font-mono flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* CTAs */}
          <div className="space-y-2 pt-2">
            <button
              type="submit"
              id="btn-login-submit"
              className="w-full py-4 rounded-xl text-slate-950 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-500 hover:to-amber-700 font-display font-bold text-sm tracking-wider cursor-pointer shadow-lg shadow-amber-500/10 flex items-center justify-center space-x-2 active:scale-98"
            >
              <span>Unlock Active Topper Dashboard</span>
              <ArrowRight className="h-4.5 w-4.5 stroke-[2.5]" />
            </button>

            {/* Quick automation shortcut template button */}
            <button
              type="button"
              id="btn-login-shortcut"
              onClick={handleSimulateTopper}
              className="w-full py-3 rounded-xl bg-slate-950 hover:bg-slate-930 text-xs font-mono font-bold text-slate-400 hover:text-amber-500 border border-slate-850 flex items-center justify-center gap-1 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>OR bypass direct with Rank #1 Prep Profile</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
