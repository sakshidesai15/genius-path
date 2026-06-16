import React from "react";
import { User, Phone, Mail, Lock, ShieldCheck, ArrowRight } from "lucide-react";
import BrandMark from "./BrandMark";

interface PageRegisterProps {
  onRegisterSuccess: (studentName: string) => void;
  onNavigate: (path: string) => void;
}

export default function PageRegister({ 
  onRegisterSuccess, 
  onNavigate 
}: PageRegisterProps) {

  const [fullName, setFullName] = React.useState("");
  const [mobileNum, setMobileNum] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [termAccepted, setTermAccepted] = React.useState(true);
  
  const [errorText, setErrorText] = React.useState("");

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText("");

    if (!fullName || !mobileNum || !email || !password || !confirmPassword) {
      setErrorText("All fields are strictly mandatory. Please fill in coordinates.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorText("Passwords mismatch. Confirm password coordinates again.");
      return;
    }

    if (password.length < 5) {
      setErrorText("Passwords must be at least 5 character indices for strength.");
      return;
    }

    if (!termAccepted) {
      setErrorText("You must agree to standard coaching terms and class schedules.");
      return;
    }

    // Success dispatch
    onRegisterSuccess(fullName);
    onNavigate("/dashboard");
  };

  return (
    <div className="bg-[#090D1A] min-h-screen flex items-center justify-center p-4 py-12 relative overflow-hidden text-white font-sans">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-505 bg-amber-500/5 rounded-full blur-[100px]" />

      <div className="w-full max-w-md bg-slate-950/80 rounded-2xl border border-slate-900 shadow-2xl p-6 sm:p-8 space-y-6 relative z-10 my-8">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 to-[#D4AF37]" />
        
        {/* BRAND */}
        <div className="text-center space-y-2">
          <div 
            onClick={() => onNavigate("/")}
            className="inline-flex items-center gap-2 px-3 py-1 bg-slate-900 border border-slate-800 rounded-full text-[10px] font-mono text-amber-400 font-bold uppercase cursor-pointer"
          >
            <BrandMark size="sm" className="h-5 w-5 rounded-full ring-0 shadow-none" /> GENIUS PATH ACADEMY
          </div>
          <h2 className="text-2xl font-black text-white">Draft Your Officer Journey</h2>
          <p className="text-xs text-slate-400 max-w-sm mx-auto font-medium">
            Register your high-res credentials to lock free demo worksheets, daily bulletins, & mock tests.
          </p>
        </div>

        {errorText && (
          <div className="p-3 bg-rose-500/10 border border-rose-550 border-rose-500/20 text-rose-350 text-xs rounded-lg font-bold">
            {errorText}
          </div>
        )}

        {/* INPUT FORM FIELDS */}
        <form onSubmit={handleRegisterSubmit} className="space-y-4 text-xs font-sans">
          
          <div className="space-y-1.5 align-middle">
            <label className="text-[10px] font-mono text-slate-405 text-slate-400 uppercase tracking-widest block">Full Student Name *</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 h-4 w-4" />
              <input
                type="text"
                required
                placeholder="e.g. Priytam Singh"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-slate-800 focus:border-amber-500 focus:outline-hidden rounded-xl text-white placeholder-slate-550 leading-normal font-semibold"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">WhatsApp Mobile Number *</label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-505 text-slate-500 h-4 w-4" />
              <input
                type="tel"
                required
                maxLength={10}
                placeholder="e.g. 98765 43210"
                value={mobileNum}
                onChange={(e) => setMobileNum(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-slate-801 border-slate-800 focus:border-amber-500 focus:outline-hidden rounded-xl text-white placeholder-slate-500 leading-normal font-semibold"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">Email Address *</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 h-4 w-4" />
              <input
                type="email"
                required
                placeholder="e.g. priytam@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-slate-800 focus:border-amber-550 focus:border-amber-500 focus:outline-hidden rounded-xl text-white placeholder-slate-500 leading-normal font-semibold"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-mono text-slate-405 text-slate-400 uppercase tracking-widest block">Choose Password *</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 h-4 w-4" />
              <input
                type="password"
                required
                placeholder="Minimum 5 indices"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-slate-800 focus:border-amber-500 focus:outline-hidden rounded-xl text-white placeholder-slate-500 leading-normal font-semibold"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">Confirm Password *</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-505 text-slate-500 h-4 w-4" />
              <input
                type="password"
                required
                placeholder="Match choosing password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-slate-800 focus:border-amber-500 focus:outline-hidden rounded-xl text-white placeholder-slate-550 leading-normal font-semibold"
              />
            </div>
          </div>

          {/* Guidelines disclaimer check */}
          <div className="py-1">
            <label className="flex items-center gap-2 cursor-pointer font-sans select-none text-slate-400">
              <input
                type="checkbox"
                required
                checked={termAccepted}
                onChange={(e) => setTermAccepted(e.target.checked)}
                className="rounded border-slate-800 text-[#D4AF37] focus:ring-0 h-4 w-4 bg-slate-900"
              />
              <span>I agree to standard digital academy syllabus protocols.</span>
            </label>
          </div>

          <button
            type="submit"
            className="w-full mt-4 py-3 bg-gradient-to-r from-amber-500 via-[#D4AF37] to-amber-400 text-slate-950 font-black rounded-xl text-xs hover:shadow-lg hover:shadow-amber-500/10 active:scale-95 transition flex items-center justify-center gap-1 cursor-pointer"
          >
            <span>Register & Initialize Dashboard</span>
            <ArrowRight className="h-4 w-4 stroke-[2.5]" />
          </button>

        </form>

        {/* RE-LOGIN REDIRECT LINK */}
        <div className="border-t border-slate-900 pt-5 text-center text-slate-400 text-xs font-sans">
          <p>
            Already have an active account?{" "}
            <button
              onClick={() => onNavigate("/login")}
              className="text-[#D4AF37] hover:underline font-bold"
            >
              Sign In to Dashboard &rarr;
            </button>
          </p>

          <span className="text-[10px] text-slate-500 mt-4 flex items-center justify-center gap-1 font-mono">
            <ShieldCheck className="h-4 w-4" /> SECURE REGISTRATION REGISTER
          </span>
        </div>

      </div>
    </div>
  );
}
