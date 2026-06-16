import React from "react";
import { Mail, ShieldCheck, ArrowLeft, KeyRound, CheckCircle2 } from "lucide-react";
import BrandMark from "./BrandMark";

interface PageForgotPasswordProps {
  onNavigate: (path: string) => void;
}

export default function PageForgotPassword({ onNavigate }: PageForgotPasswordProps) {

  const [contactVal, setContactVal] = React.useState("");
  const [step, setStep] = React.useState<"email" | "otp" | "reset">("email");
  const [otpCode, setOtpCode] = React.useState("");
  
  const [newPassword, setNewPassword] = React.useState("");
  const [confirmNew, setConfirmNew] = React.useState("");
  const [errorText, setErrorText] = React.useState("");
  const [successText, setSuccessText] = React.useState("");

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText("");

    if (!contactVal) {
      setErrorText("Please state your Email or WhatsApp mobile index.");
      return;
    }

    setStep("otp");
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText("");

    if (otpCode !== "1234") {
      setErrorText("Simulated Verification OTP code is: '1234'. Please input correct digits.");
      return;
    }

    setStep("reset");
  };

  const handleResetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText("");

    if (!newPassword || newPassword !== confirmNew) {
      setErrorText("Passwords must match exactly. Please verify coordinates.");
      return;
    }

    setSuccessText("Your password has been reset in local folders successfully! Going to sign-in console");
    setTimeout(() => {
      onNavigate("/login");
    }, 2500);
  };

  return (
    <div className="bg-[#090D1A] min-h-screen flex items-center justify-center p-4 py-16 relative overflow-hidden text-white font-sans">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-md bg-slate-950/80 rounded-2xl border border-slate-900 shadow-2xl p-6 sm:p-8 space-y-6 relative z-10">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 to-[#D4AF37]" />
        
        {/* BRAND TITLE */}
        <div className="text-center space-y-2">
          <div 
            onClick={() => onNavigate("/")}
            className="inline-flex items-center gap-2 px-3 py-1 bg-slate-900 border border-slate-800 rounded-full text-[10px] font-mono text-amber-400 font-bold uppercase cursor-pointer"
          >
            <BrandMark size="sm" className="h-5 w-5 rounded-full ring-0 shadow-none" /> GENIUS PATH SECURITY
          </div>
          <h2 className="text-2xl font-black text-white">Reset Account Key</h2>
          <p className="text-xs text-slate-400 max-w-sm mx-auto font-medium">
            Reset credentials safely through our verified OTP systems.
          </p>
        </div>

        {errorText && (
          <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-350 text-xs rounded-lg font-bold">
            {errorText}
          </div>
        )}

        {successText && (
          <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-350 text-xs rounded-lg text-center font-bold">
            {successText}
          </div>
        )}

        {/* STEP 1: SOLICIT CONTACTS */}
        {step === "email" && (
          <form onSubmit={handleSendOtp} className="space-y-4 text-xs font-sans">
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">Registered Email or Mobile *</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 h-4 w-4" />
                <input
                  type="text"
                  required
                  placeholder="e.g. rahul@gmail.com or 9876543210"
                  value={contactVal}
                  onChange={(e) => setContactVal(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-slate-800 focus:border-amber-550 focus:border-amber-500 focus:outline-hidden rounded-xl text-white placeholder-slate-500 leading-normal font-semibold font-sans"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-4 py-3 bg-gradient-to-r from-amber-500 via-[#D4AF37] to-amber-400 text-slate-950 font-black rounded-xl text-xs hover:shadow-lg hover:shadow-amber-505 transition cursor-pointer"
            >
              Send simulated OTP Key &rarr;
            </button>
          </form>
        )}

        {/* STEP 2: VERIFY OTP CODE */}
        {step === "otp" && (
          <form onSubmit={handleVerifyOtp} className="space-y-4 text-xs font-sans">
            <div className="p-3 bg-slate-900 border border-slate-800 rounded-lg text-slate-300 space-y-1 font-mono text-[11px]">
              <span className="text-[#D4AF37] font-bold uppercase tracking-wider block">DEBUG OTP NOTICE:</span>
              <p>Because there is no physical gateway, we populated code: <strong>1234</strong> instantly.</p>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-slate-404 text-slate-400 uppercase tracking-widest block">Input 4-digit code *</label>
              <div className="relative">
                <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-505 text-slate-550 h-4 w-4" />
                <input
                  type="text"
                  maxLength={4}
                  required
                  placeholder="e.g. 1234"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-slate-800 focus:border-amber-550 focus:border-amber-500 focus:outline-hidden rounded-xl text-white placeholder-slate-500 leading-normal font-sans font-bold tracking-widest text-center"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-4 py-3 bg-gradient-to-r from-amber-500 via-[#D4AF37] to-amber-400 text-slate-950 font-black rounded-xl text-xs hover:shadow-lg transition cursor-pointer"
            >
              Verify OTP Code digits &rarr;
            </button>
          </form>
        )}

        {/* STEP 3: NEW PASSWORD */}
        {step === "reset" && (
          <form onSubmit={handleResetSubmit} className="space-y-4 text-xs font-sans">
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-slate-450 uppercase tracking-widest block">New Password *</label>
              <input
                type="password"
                required
                placeholder="Choose strong digits"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full p-3 bg-slate-900 border border-slate-800 focus:border-amber-550 focus:border-amber-500 focus:outline-hidden rounded-xl text-white placeholder-slate-500 font-semibold"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-slate-450 uppercase tracking-widest block">Confirm New Password *</label>
              <input
                type="password"
                required
                placeholder="Match choosing coordinates"
                value={confirmNew}
                onChange={(e) => setConfirmNew(e.target.value)}
                className="w-full p-3 bg-slate-900 border border-slate-800 focus:border-amber-550 focus:border-amber-550 focus:outline-hidden rounded-xl text-white placeholder-slate-500 font-semibold"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-4 py-3 bg-gradient-to-r from-amber-500 to-[#D4AF37] text-slate-950 font-black rounded-xl text-xs hover:shadow-lg transition cursor-pointer"
            >
              Lock New password &rarr;
            </button>
          </form>
        )}

        {/* BACK TO LOGIN */}
        <div className="border-t border-slate-900 pt-5 text-center text-xs">
          <button 
            onClick={() => onNavigate("/login")}
            className="text-slate-400 hover:text-white inline-flex items-center gap-1.5 font-semibold"
          >
            <ArrowLeft className="h-4 w-4" /> Cancel reset & back to Log In
          </button>
        </div>

      </div>
    </div>
  );
}
