import React from "react";
import { Mail, Lock, ShieldCheck, ArrowRight, Eye, EyeOff, Sparkles } from "lucide-react";
import BrandMark from "./BrandMark";

interface PageLoginProps {
  onLoginSuccess: (studentName: string) => void;
  onNavigate: (path: string) => void;
}

export default function PageLogin({ 
  onLoginSuccess, 
  onNavigate 
}: PageLoginProps) {

  const [inputVal, setInputVal] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [rememberMe, setRememberMe] = React.useState(true);
  const [showPassword, setShowPassword] = React.useState(false);
  const [errorText, setErrorText] = React.useState("");

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText("");

    if (!inputVal || !password) {
      setErrorText("Please provide your Email/Mobile and password credentials.");
      return;
    }

    if (password.length < 4) {
      setErrorText("Password must be at least 4 characters.");
      return;
    }

    // Default regular simulated student
    onLoginSuccess("Guest Aspirant");
    onNavigate("/dashboard");
  };

  return (
    <div className="bg-[#090D1A] min-h-screen flex items-center justify-center p-4 py-16 relative overflow-hidden text-white font-sans">
      {/* Light spotlights blur effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-[100px]" />
      
      <div className="w-full max-w-md bg-slate-950/90 rounded-2xl border border-slate-900 shadow-2xl overflow-hidden p-6 sm:p-8 space-y-6 relative z-10">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 to-[#D4AF37]" />
        
        {/* BRAND */}
        <div className="text-center space-y-2">
          <div 
            onClick={() => onNavigate("/")}
            className="inline-flex items-center gap-2 px-3 py-1 bg-slate-900 border border-slate-800 rounded-full text-[10px] font-mono text-amber-400 font-bold uppercase cursor-pointer"
          >
            <BrandMark size="sm" className="h-5 w-5 rounded-full ring-0 shadow-none" /> GENIUS PATH ACADEMY
          </div>
          <h2 className="text-2xl font-black text-white">Welcome Back, Scholar</h2>
          <p className="text-xs text-slate-400 leading-normal max-w-xs mx-auto">
            Log in to your specialized student desk to resume lectures and answer checks.
          </p>
        </div>

        {errorText && (
          <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-350 text-xs rounded-lg font-bold">
            {errorText}
          </div>
        )}

        {/* FORM */}
        <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs">
          
          <div className="space-y-1.5">
            <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">Email or Mobile Number</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 h-4 w-4" />
              <input
                type="text"
                required
                placeholder="e.g. rahul@gmail.com or 9876543210"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-slate-800 focus:border-amber-450 focus:border-amber-500 focus:outline-hidden rounded-xl text-white placeholder-slate-500 leading-normal font-sans font-semibold"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Security Password</label>
              <button
                type="button"
                onClick={() => onNavigate("/forgot-password")}
                className="text-amber-450 text-amber-405 hover:underline font-semibold"
              >
                Forgot Password?
              </button>
            </div>
            
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 h-4 w-4" />
              <input
                type={showPassword ? "text" : "password"}
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-10 py-3 bg-slate-900 border border-slate-808 border-slate-800 focus:border-amber-500 focus:outline-hidden rounded-xl text-white placeholder-slate-550 leading-normal font-semibold font-sans"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-205 focus:outline-hidden"
              >
                {showPassword ? <EyeOff className="h-4 w-4 shrink-0" /> : <Eye className="h-4 w-4 shrink-0" />}
              </button>
            </div>
          </div>

          {/* Remember me row */}
          <div className="flex items-center justify-between py-1 text-slate-400">
            <label className="flex items-center gap-1.5 cursor-pointer font-sans select-none font-medium">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-slate-800 text-amber-500 focus:ring-0 h-4 w-4 bg-slate-900"
              />
              Remember my session
            </label>

            <span className="text-[10px] text-slate-500 font-mono">
              SSL SECURED
            </span>
          </div>

          <button
            type="submit"
            className="w-full mt-4 py-3 bg-gradient-to-r from-amber-500 via-[#D4AF37] to-amber-400 text-slate-950 font-black rounded-xl text-xs hover:shadow-lg hover:shadow-amber-500/10 active:scale-95 transition flex items-center justify-center gap-1 cursor-pointer"
          >
            <span>Log In Work Space</span>
            <ArrowRight className="h-3.5 w-3.5 stroke-[2.5]" />
          </button>

        </form>

        {/* FOOT REGISTER LINK */}
        <div className="border-t border-slate-900 pt-5 text-center text-xs text-slate-400 space-y-3 font-sans">
          <p>
            New to Genius Path?{" "}
            <button
              onClick={() => onNavigate("/register")}
              className="text-amber-405 text-[#D4AF37] hover:underline font-bold"
            >
              Sign Up Free Account Now &rarr;
            </button>
          </p>

          <span className="text-[11px] text-slate-500 flex items-center gap-1 justify-center">
            <ShieldCheck className="h-3.5 w-3.5" /> Checked under standard RPSC data protocols.
          </span>
        </div>

      </div>
    </div>
  );
}
