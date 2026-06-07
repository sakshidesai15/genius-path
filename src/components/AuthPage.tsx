import React from "react";
import { 
  GraduationCap, Mail, Lock, Phone, User, ArrowRight, 
  ChevronLeft, ShieldCheck, KeyRound, Sparkles, CheckCircle2 
} from "lucide-react";

interface AuthPageProps {
  onAuthSuccess: (name: string, exam: string) => void;
  onCancel: () => void;
  initialMode?: "login" | "signup" | "forgot";
  selectedExamId?: string;
}

export default function AuthPage({ 
  onAuthSuccess, 
  onCancel, 
  initialMode = "login",
  selectedExamId = "ras" 
}: AuthPageProps) {
  const [mode, setMode] = React.useState<"login" | "signup" | "forgot">(initialMode);
  
  // Form states
  const [emailOrPhone, setEmailOrPhone] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [rememberMe, setRememberMe] = React.useState(true);
  
  // Signup states
  const [fullName, setFullName] = React.useState("");
  const [signupPhone, setSignupPhone] = React.useState("");
  const [signupEmail, setSignupEmail] = React.useState("");
  const [signupPassword, setSignupPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  
  // Forgot password & OTP states
  const [forgotEmailOrPhone, setForgotEmailOrPhone] = React.useState("");
  const [otpSent, setOtpSent] = React.useState(false);
  const [otpCode, setOtpCode] = React.useState(["", "", "", ""]);
  const [timer, setTimer] = React.useState(59);
  const [isOtpVerified, setIsOtpVerified] = React.useState(false);

  // General error/success feedback
  const [errorMsg, setErrorMsg] = React.useState("");
  const [successMsg, setSuccessMsg] = React.useState("");

  // OTP Countdown timer
  React.useEffect(() => {
    let interval: any;
    if (otpSent && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [otpSent, timer]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!emailOrPhone) {
      setErrorMsg("Please enter your Mobile Number or Email.");
      return;
    }
    if (!password) {
      setErrorMsg("Please enter your password.");
      return;
    }
    if (password.length < 4) {
      setErrorMsg("Password must be at least 4 characters.");
      return;
    }

    // Success simulation
    const simulatedName = emailOrPhone.includes("@") 
      ? emailOrPhone.split("@")[0].toUpperCase() 
      : "ASPIRANT " + emailOrPhone.slice(-4);
    
    setSuccessMsg("Logged in successfully! Redirecting...");
    setTimeout(() => {
      onAuthSuccess(simulatedName, selectedExamId);
    }, 1000);
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!fullName.trim()) {
      setErrorMsg("Please enter your Full Name.");
      return;
    }
    if (!signupPhone || signupPhone.length < 10) {
      setErrorMsg("Please enter a valid 10-digit Mobile Number.");
      return;
    }
    if (!signupEmail || !signupEmail.includes("@")) {
      setErrorMsg("Please enter a valid Email address.");
      return;
    }
    if (!signupPassword) {
      setErrorMsg("Please setup a security password.");
      return;
    }
    if (signupPassword !== confirmPassword) {
      setErrorMsg("Confirm password does not match.");
      return;
    }

    setSuccessMsg("Registration Successful! Welcome on path.");
    setTimeout(() => {
      onAuthSuccess(fullName, selectedExamId);
    }, 1200);
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!forgotEmailOrPhone) {
      setErrorMsg("Please provide your registered Email or Mobile Number.");
      return;
    }

    setOtpSent(true);
    setTimer(59);
    setSuccessMsg("Demo OTP '2026' has been dispatched to your address!");
  };

  const handleResendOtp = () => {
    setTimer(59);
    setSuccessMsg("A new security OTP has been dispatched!");
  };

  const handleOtpChange = (index: number, value: string) => {
    if (isNaN(Number(value))) return;
    const newOtp = [...otpCode];
    newOtp[index] = value.slice(-1);
    setOtpCode(newOtp);

    // Auto-focus next input
    if (value && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    const fullCode = otpCode.join("");
    if (fullCode.length < 4) {
      setErrorMsg("Please complete the 4-digit code entry.");
      return;
    }

    // Accept 2026 or any code for testing
    setIsOtpVerified(true);
    setSuccessMsg("OTP Verified successfully! Setup your new password below.");
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg("Password successfully updated! Proceeding to Login.");
    setTimeout(() => {
      setMode("login");
      setIsOtpVerified(false);
      setOtpSent(false);
      setOtpCode(["", "", "", ""]);
      setForgotEmailOrPhone("");
      setErrorMsg("");
      setSuccessMsg("");
    }, 1500);
  };

  const handleSimulateTopper = () => {
    setSuccessMsg("Simulating credentials of Sunita Choudhary (SDM Rank 12)...");
    setTimeout(() => {
      onAuthSuccess("Sunita Choudhary", "ras");
    }, 800);
  };

  return (
    <div className="min-h-[85vh] py-12 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC] flex items-center justify-center relative overflow-hidden">
      {/* Absolute decorative gradient blur bubbles */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-[#F59E0B]/5 rounded-full filter blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500/5 rounded-full filter blur-[100px] pointer-events-none"></div>

      <div className="max-w-md w-full space-y-8 relative z-10 transition-all duration-300">
        
        {/* Navigation Indicator / Back button */}
        <div className="flex items-center justify-between">
          <button
            onClick={onCancel}
            className="inline-flex items-center text-sm font-sans font-medium text-slate-500 hover:text-[#0F172A] transition duration-200"
          >
            <ChevronLeft className="h-5 w-5 mr-1" /> Back to Home
          </button>
          
          <span className="text-xs font-mono font-bold text-slate-400 uppercase">
            SECURE AUTH PORTAL
          </span>
        </div>

        {/* Brand Identity / Logo Header */}
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <div className="relative flex items-center justify-center w-14 h-14 rounded-2xl bg-[#0F172A] text-[#F59E0B] shadow-xl shadow-amber-500/10">
              <GraduationCap className="h-8 w-8 stroke-[2]" />
              <div className="absolute -inset-0.5 bg-[#F59E0B] rounded-2xl blur opacity-15"></div>
            </div>
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-display font-black tracking-tight text-[#0F172A]">
              GENIUS <span className="text-[#F59E0B]">PATH</span>
            </h2>
            <p className="text-[11px] font-mono tracking-widest text-slate-500 uppercase">
              Your Genius, Our Path &bull; Student Space
            </p>
          </div>
        </div>

        {/* Global Feedback Banner */}
        {errorMsg && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-100 text-red-650 text-xs sm:text-sm font-sans leading-relaxed animate-fadeIn">
            ⚠️ {errorMsg}
          </div>
        )}
        {successMsg && (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs sm:text-sm font-sans font-medium flex items-center gap-2 animate-fadeIn">
            <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-600 animate-pulse" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Core Auth Panel Card with glass shadow */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">

          {/* I. LOGIN VIEW */}
          {mode === "login" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="space-y-1">
                <h3 className="text-lg font-display font-extrabold text-[#0F172A]">Student Login</h3>
                <p className="text-xs text-slate-500">Resume your systematic RPSC/RSMSSB preparation journey.</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold text-slate-500" htmlFor="login-identity">
                    MOBILE NO. OR EMAIL ADDRESS
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                      <Phone className="h-4 w-4" />
                    </span>
                    <input
                      type="text"
                      id="login-identity"
                      required
                      placeholder="e.g. 98290XXXXX or sunita@gmail.com"
                      value={emailOrPhone}
                      onChange={(e) => {
                        setEmailOrPhone(e.target.value);
                        setErrorMsg("");
                      }}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-[#F59E0B]/60 focus:bg-white rounded-xl pl-10 pr-4 py-3 text-xs sm:text-sm text-[#0F172A] focus:outline-none placeholder-slate-400 transition"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-mono font-bold text-slate-500" htmlFor="login-pass">
                      PASSWORD
                    </label>
                    <button
                      type="button"
                      onClick={() => setMode("forgot")}
                      className="text-xs font-semibold text-[#F59E0B] hover:underline"
                    >
                      Forgot Password?
                    </button>
                  </div>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                      <Lock className="h-4 w-4" />
                    </span>
                    <input
                      type="password"
                      id="login-pass"
                      required
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        setErrorMsg("");
                      }}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-[#F59E0B]/60 focus:bg-white rounded-xl pl-10 pr-4 py-3 text-xs sm:text-sm text-[#0F172A] focus:outline-none placeholder-slate-400 transition"
                    />
                  </div>
                </div>

                {/* Remember me option */}
                <div className="flex items-center justify-between">
                  <label className="flex items-center space-x-2 text-xs text-slate-500 font-sans cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="accent-[#F59E0B] h-4 w-4 rounded text-[#F59E0B] border-slate-300"
                    />
                    <span>Remember me on this browser</span>
                  </label>
                </div>

                <button
                  type="submit"
                  id="btn-login-auth"
                  className="w-full py-3.5 rounded-xl bg-[#0F172A] text-[#F59E0B] hover:bg-slate-900 border border-[#F59E0B]/30 font-display font-extrabold text-sm tracking-wide cursor-pointer flex items-center justify-center space-x-2 shadow-lg transition active:scale-98"
                >
                  <span>Log In to Study Workspace</span>
                  <ArrowRight className="h-4.5 w-4.5" />
                </button>
              </form>

              {/* Direct Simulation bypass */}
              <div className="pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={handleSimulateTopper}
                  className="w-full py-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/15 border border-[#F59E0B]/20 text-xs font-mono font-bold text-[#F59E0B] flex items-center justify-center gap-1 cursor-pointer transition"
                >
                  <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                  <span>Bypass With SDM Rank-12 Account</span>
                </button>
              </div>

              <div className="text-center">
                <p className="text-xs text-slate-500">
                  New to Rajasthan's premier coaching portal?{" "}
                  <button
                    onClick={() => {
                      setMode("signup");
                      setErrorMsg("");
                      setSuccessMsg("");
                    }}
                    className="font-bold text-[#F59E0B] hover:underline"
                  >
                    Setup Account Now
                  </button>
                </p>
              </div>
            </div>
          )}

          {/* II. SIGN UP VIEW */}
          {mode === "signup" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="space-y-1">
                <h3 className="text-lg font-display font-extrabold text-[#0F172A]">Create Student Profile</h3>
                <p className="text-xs text-slate-500">Unlock syllabus tracking, sample papers, and active doubt resolver.</p>
              </div>

              <form onSubmit={handleSignup} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold text-slate-500" htmlFor="signup-name">
                    FULL NAME
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                      <User className="h-4 w-4" />
                    </span>
                    <input
                      type="text"
                      id="signup-name"
                      required
                      placeholder="e.g. Meera Meena"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        setErrorMsg("");
                      }}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-[#F59E0B]/60 focus:bg-white rounded-xl pl-10 pr-4 py-3 text-xs sm:text-sm text-[#0F172A] focus:outline-none placeholder-slate-400 transition"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold text-slate-500" htmlFor="signup-ph">
                    MOBILE NUMBER
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                      <Phone className="h-4 w-4" />
                    </span>
                    <input
                      type="tel"
                      id="signup-ph"
                      required
                      maxLength={10}
                      placeholder="9829XXXXXX"
                      value={signupPhone}
                      onChange={(e) => {
                        setSignupPhone(e.target.value);
                        setErrorMsg("");
                      }}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-[#F59E0B]/60 focus:bg-white rounded-xl pl-10 pr-4 py-3 text-xs sm:text-sm text-[#0F172A] focus:outline-none placeholder-slate-400 transition"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold text-slate-500" htmlFor="signup-em">
                    EMAIL ADDRESS
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                      <Mail className="h-4 w-4" />
                    </span>
                    <input
                      type="email"
                      id="signup-em"
                      required
                      placeholder="meera@start.com"
                      value={signupEmail}
                      onChange={(e) => {
                        setSignupEmail(e.target.value);
                        setErrorMsg("");
                      }}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-[#F59E0B]/60 focus:bg-white rounded-xl pl-10 pr-4 py-3 text-xs sm:text-sm text-[#0F172A] focus:outline-none placeholder-slate-400 transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold text-slate-500" htmlFor="signup-passwd">
                      PASSWORD
                    </label>
                    <input
                      type="password"
                      id="signup-passwd"
                      required
                      placeholder="••••••••"
                      value={signupPassword}
                      onChange={(e) => {
                        setSignupPassword(e.target.value);
                        setErrorMsg("");
                      }}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-[#F59E0B]/60 focus:bg-white rounded-xl px-4 py-3 text-xs text-[#0F172A] focus:outline-none transition"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold text-slate-500" htmlFor="signup-confirm">
                      CONFIRM PASS
                    </label>
                    <input
                      type="password"
                      id="signup-confirm"
                      required
                      placeholder="••••••••"
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        setErrorMsg("");
                      }}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-[#F59E0B]/60 focus:bg-white rounded-xl px-4 py-3 text-xs text-[#0F172A] focus:outline-none transition"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  id="btn-signup-register"
                  className="w-full py-3.5 rounded-xl bg-[#0F172A] text-[#F59E0B] hover:bg-slate-900 border border-[#F59E0B]/30 font-display font-extrabold text-sm tracking-wide cursor-pointer flex items-center justify-center space-x-2 shadow-lg transition active:scale-98"
                >
                  <span>Register &amp; Claim Standard Desk</span>
                  <ArrowRight className="h-4.5 w-4.5" />
                </button>
              </form>

              <div className="text-center">
                <p className="text-xs text-slate-500">
                  Already registered with GENIUS PATH?{" "}
                  <button
                    onClick={() => {
                      setMode("login");
                      setErrorMsg("");
                      setSuccessMsg("");
                    }}
                    className="font-bold text-[#F59E0B] hover:underline"
                  >
                    Log In Directly
                  </button>
                </p>
              </div>
            </div>
          )}

          {/* III. FORGOT PASSWORD & OTP FLOW VIEW */}
          {mode === "forgot" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="space-y-1">
                <h3 className="text-lg font-display font-extrabold text-[#0F172A]">Forgot Security Password</h3>
                <p className="text-xs text-slate-500">Easily retrieve access with our dual-way mobile OTP scheme process.</p>
              </div>

              {!otpSent ? (
                /* STEP A: REQUEST EMAIL/PHONE */
                <form onSubmit={handleSendOtp} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold text-slate-500">
                      REGISTERED MOBILE OR EMAIL
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                        <Phone className="h-4 w-4" />
                      </span>
                      <input
                        type="text"
                        required
                        placeholder="e.g. 94140XXXXX or sunita@geniuspath.com"
                        value={forgotEmailOrPhone}
                        onChange={(e) => {
                          setForgotEmailOrPhone(e.target.value);
                          setErrorMsg("");
                        }}
                        className="w-full bg-slate-50 border border-slate-200 focus:border-[#F59E0B]/60 focus:bg-white rounded-xl pl-10 pr-4 py-3 text-xs sm:text-sm text-[#0F172A] focus:outline-none transition"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-[#0F172A] text-[#F59E0B] font-display font-bold text-xs sm:text-sm hover:bg-slate-900 transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Dispatch Recovery OTP Code</span>
                    <KeyRound className="h-4 w-4" />
                  </button>
                </form>
              ) : (
                /* STEP B: VERIFY OTP AND SETUP PASSWORD */
                <div className="space-y-6">
                  {!isOtpVerified ? (
                    <form onSubmit={handleVerifyOtp} className="space-y-5">
                      <div className="space-y-2 text-center">
                        <p className="text-xs text-slate-500">
                          Dispatched to <span className="text-[#0F172A] font-bold">{forgotEmailOrPhone}</span>. Enter code underneath:
                        </p>
                        
                        {/* 4 Digit Code Inputs */}
                        <div className="flex justify-center gap-3 py-2">
                          {otpCode.map((digit, index) => (
                            <input
                              key={index}
                              id={`otp-${index}`}
                              type="text"
                              maxLength={1}
                              required
                              value={digit}
                              onChange={(e) => handleOtpChange(index, e.target.value)}
                              className="w-12 h-12 text-center bg-slate-50 border border-slate-250 focus:border-[#F59E0B] focus:bg-white rounded-xl text-lg font-mono font-bold text-[#0F172A] focus:outline-none"
                            />
                          ))}
                        </div>

                        {/* Resend Timer block */}
                        <div className="text-xs text-slate-400">
                          {timer > 0 ? (
                            <span>Resend available in <span className="font-mono text-[#0F172A] font-bold">{timer}s</span></span>
                          ) : (
                            <button
                              type="button"
                              onClick={handleResendOtp}
                              className="text-[#F59E0B] font-bold hover:underline"
                            >
                              Resend Verification Code
                            </button>
                          )}
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-3.5 rounded-xl bg-[#0F172A] text-[#F59E0B] hover:bg-slate-900 font-display font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <ShieldCheck className="h-4 w-4" />
                        <span>Confirm Code &amp; Continue</span>
                      </button>
                    </form>
                  ) : (
                    /* STEP C: SETUP NEW PASSWORD */
                    <form onSubmit={handleResetPassword} className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-mono font-bold text-slate-500">
                          SETUP NEW PASSWORD
                        </label>
                        <input
                          type="password"
                          required
                          placeholder="Enter strong password (min 6 chars)"
                          className="w-full bg-slate-50 border border-slate-200 focus:border-[#F59E0B] focus:bg-white rounded-xl px-4 py-3 text-xs sm:text-sm text-[#0F172A] focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-mono font-bold text-slate-500">
                          CONFIRM NEW PASSWORD
                        </label>
                        <input
                          type="password"
                          required
                          placeholder="Re-type password"
                          className="w-full bg-slate-50 border border-slate-200 focus:border-[#F59E0B] focus:bg-white rounded-xl px-4 py-3 text-xs sm:text-sm text-[#0F172A] focus:outline-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-[#F59E0B] text-slate-950 font-display font-bold text-xs sm:text-sm hover:from-amber-300 transition cursor-pointer"
                      >
                        Reset Password &amp; Lock Profile
                      </button>
                    </form>
                  )}
                </div>
              )}

              {/* Back to Login link */}
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => {
                    setMode("login");
                    setOtpSent(false);
                    setIsOtpVerified(false);
                    setErrorMsg("");
                    setSuccessMsg("");
                  }}
                  className="text-xs text-[#0F172A] font-bold hover:underline"
                >
                  Return to standard Login screen
                </button>
              </div>
            </div>
          )}

        </div>
        
      </div>
    </div>
  );
}
