import React from "react";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Send, 
  Clock, 
  CheckCircle2, 
  ShieldCheck, 
  MessageSquare,
  Sparkles
} from "lucide-react";

export default function PageContact() {

  const [fullName, setFullName] = React.useState("");
  const [mobileNum, setMobileNum] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [examInterest, setExamInterest] = React.useState("RAS Foundation");
  const [queryText, setQueryText] = React.useState("");
  
  const [submitted, setSubmitted] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState("");

  const handleQuerySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!fullName || !mobileNum || !queryText) {
      setErrorMsg("Please provide your Name, Mobile number and detailed query.");
      return;
    }

    // Save contact query simulation in local storage so backoffice/Admin panel can showcase it dynamically!
    const existingQueries = JSON.parse(localStorage.getItem("genius_path_queries") || "[]");
    const newQuery = {
      id: "q-" + Date.now(),
      name: fullName,
      mobile: mobileNum,
      email: email || "Not provided",
      subject: examInterest,
      message: queryText,
      date: new Date().toLocaleDateString(),
      status: "Unread"
    };

    localStorage.setItem("genius_path_queries", JSON.stringify([newQuery, ...existingQueries]));

    setSubmitted(true);
    setFullName("");
    setMobileNum("");
    setEmail("");
    setQueryText("");
  };

  return (
    <div className="bg-[#FAFBFD] min-h-screen pb-20">
      
      {/* HEADER SPECS - Royal Blue Gradient */}
      <section className="bg-gradient-to-r from-blue-850 via-[#1E40AF] to-blue-700 py-16 px-4 md:px-8 text-white text-center relative rounded-b-[2rem] shadow-md border-b-0">
        <div className="absolute top-0 right-10 w-90 h-90 bg-white/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 border border-white/20 rounded text-xs text-white font-mono tracking-widest uppercase font-bold">
            <MessageSquare className="h-4 w-4 text-amber-300 animate-bounce" /> Academic Counselor Desk
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight text-white">
            Connect With Our <span className="text-[#F59E0B]">Jaipur Head Office</span>
          </h1>
          <p className="text-blue-100 text-xs sm:text-sm md:text-base max-w-2xl mx-auto font-medium">
            Relocate doubts immediately. Submit your state preparation queries or schedule a physical classroom visit with our chief counselors.
          </p>
        </div>
      </section>

      {/* DUAL COLS FORM & INFOS */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12 -mt-8 relative z-20">
        
        {/* LEFT COLUMN: QUERY FORM */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-xl p-6 sm:p-8 space-y-6">
          <h3 className="font-extrabold text-slate-900 text-lg sm:text-xl font-sans">
            Submit Counsel Request Inquiry
          </h3>
          <p className="text-slate-500 text-xs sm:text-sm font-medium">
            Provide details below. Standard callback timeframe from Jaipur office is within 4 working hours.
          </p>

          {submitted ? (
            <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-slate-900 text-center space-y-4 animate-fadeIn">
              <CheckCircle2 className="h-10 w-10 text-emerald-650 text-emerald-600 mx-auto" strokeWidth={2.5} />
              <div className="space-y-1">
                <h4 className="font-bold text-emerald-950 font-sans text-sm">Query Saved Successfully!</h4>
                <p className="text-xs text-slate-650 leading-relaxed font-semibold">
                  We have cataloged your credentials. An academic counselor will reach out via mobile call or WhatsApp promptly.
                </p>
              </div>
              <button 
                onClick={() => setSubmitted(false)}
                className="px-4 py-2 bg-[#1E40AF] hover:bg-blue-800 text-white rounded-xl text-xs font-bold font-sans cursor-pointer"
              >
                Submit another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleQuerySubmit} className="space-y-4 text-xs font-sans">
              {errorMsg && (
                <div className="p-3 bg-rose-50 text-rose-800 border border-rose-200 rounded-lg font-bold">
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-slate-450 uppercase text-slate-400 tracking-wider font-bold">Aspirant Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-200 focus:border-[#1E40AF] focus:bg-white focus:outline-hidden rounded-xl leading-normal placeholder-slate-450 font-medium text-xs sm:text-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-slate-450 uppercase text-slate-400 tracking-wider font-bold">Mobile Number *</label>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    placeholder="e.g. 9876543210"
                    value={mobileNum}
                    onChange={(e) => setMobileNum(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-200 focus:border-[#1E40AF] focus:bg-white focus:outline-hidden rounded-xl leading-normal placeholder-slate-455 placeholder-slate-400 font-medium text-xs sm:text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-slate-450 uppercase text-slate-400 tracking-wider font-bold">Email (Optional)</label>
                  <input
                    type="email"
                    placeholder="e.g. rahul@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-200 focus:border-[#1E40AF] focus:bg-white focus:outline-hidden rounded-xl leading-normal placeholder-slate-455 placeholder-slate-400 font-medium text-xs sm:text-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-slate-450 uppercase text-slate-400 tracking-wider font-bold">Course Interest *</label>
                  <select
                    value={examInterest}
                    onChange={(e) => setExamInterest(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-200 focus:border-[#1E40AF] focus:bg-white focus:outline-hidden rounded-xl leading-normal text-slate-800 font-bold"
                  >
                    <option value="RAS Complete Foundation">RAS Complete Foundation (Pre + Mains)</option>
                    <option value="RPSC 1st Grade Teacher">RPSC 1st Grade Teacher (Paper I & II)</option>
                    <option value="RSMSSB CET Shield">RSMSSB CET Shield Block</option>
                    <option value="Patwari Blueprint">Patwari Blueprint Victory Course</option>
                    <option value="Assistant Professor Spec">Assistant Professor Special Paper III</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-slate-455 uppercase text-slate-400 tracking-wider font-bold">Describe Your Query *</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Ask about discount modules, syllabus packages, physical books courier times, or hostel coordination services..."
                  value={queryText}
                  onChange={(e) => setQueryText(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 focus:border-[#1E40AF] focus:bg-white focus:outline-hidden rounded-xl leading-relaxed placeholder-slate-455 placeholder-slate-400 font-medium text-xs sm:text-sm"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-3.5 bg-[#F59E0B] hover:bg-amber-500 text-slate-950 font-black rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer shadow-sm border-none w-full sm:w-auto"
              >
                <span>Send counsel request</span>
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          )}
        </div>

        {/* RIGHT COLUMN: DIRECTORY INFOS & STATIC MAP */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white text-slate-800 p-6 rounded-2xl border border-slate-200 shadow-xl space-y-5">
            <h4 className="font-extrabold text-sm uppercase tracking-tight flex items-center gap-2 text-slate-900 font-sans">
              <Sparkles className="h-5 w-5 text-[#1E40AF]" /> Jaipur Center Directory
            </h4>

            <div className="space-y-4 text-xs font-sans text-slate-650">
              <div className="flex gap-3 items-start">
                <MapPin className="h-5 w-5 text-[#1E40AF] shrink-0 mt-0.5" />
                <p className="leading-relaxed text-slate-600 font-medium">
                  <strong className="text-slate-950">Corporate Campus:</strong> <br />
                  Sovereign Tower 3rd Floor, Near Tonk Road, Gopalpura Bypass Crossing, Jaipur, Rajasthan PIN-302018.
                </p>
              </div>

              <div className="flex gap-3 items-start border-t border-slate-100 pt-4">
                <Phone className="h-5 w-5 text-[#1E40AF] shrink-0 mt-0.5" />
                <p className="leading-relaxed text-slate-600 font-medium">
                  <strong className="text-slate-950">Mentor Callback Line:</strong> <br />
                  +91 94140 XXXXX / +91 141 292 XXXX
                </p>
              </div>

              <div className="flex gap-3 items-start border-t border-slate-100 pt-4">
                <Mail className="h-5 w-5 text-[#1E40AF] shrink-0 mt-0.5" />
                <p className="leading-relaxed text-slate-600 font-medium">
                  <strong className="text-slate-950">Academic Office Mail:</strong> <br />
                  counsel@geniuspath.in / support@geniuspath.in
                </p>
              </div>

              <div className="flex gap-3 items-start border-t border-slate-100 pt-4">
                <Clock className="h-5 w-5 text-[#1E40AF] shrink-0 mt-0.5" />
                <p className="leading-relaxed text-slate-600 font-medium">
                  <strong className="text-slate-950">Aspirant Desk Timings:</strong> <br />
                  Monday - Saturday: 08:30 AM - 07:30 PM <br />
                  Sunday Counseling: 10:00 AM - 02:00 PM
                </p>
              </div>
            </div>
          </div>

          {/* Map box simulation */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 text-center space-y-3 shadow-sm">
            <div className="h-44 rounded-xl bg-slate-50 flex items-center justify-center relative overflow-hidden border border-slate-150">
              {/* Fake grid aesthetics representing Jaipur bypass */}
              <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-amber-500 rounded-full animate-ping z-0" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-slate-900 border-2 border-amber-400 rounded-full z-10" />
              <div className="absolute bottom-2 left-2 bg-[#1E40AF] text-[10px] text-white py-0.5 px-2 rounded border border-blue-600 font-mono font-bold tracking-wide">
                Gopalpura Bypass crossing
              </div>
              
              {/* Fake road vectors */}
              <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-200" />
              <div className="absolute top-0 left-1/2 w-0.5 h-full bg-slate-200" />
            </div>
            
            <span className="text-[10px] font-mono font-black text-slate-400 block uppercase">
              📍 METERS FROM METRO LINE STATION PILLAR #84
            </span>
          </div>
        </div>

      </section>

    </div>
  );
}
