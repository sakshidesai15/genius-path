import React from "react";
import { 
  Mail, Phone, MapPin, Facebook, Twitter, 
  Youtube, GraduationCap, Clock, CheckCircle2, Send 
} from "lucide-react";

export default function ContactFooter() {
  const [newsletterEmail, setNewsletterEmail] = React.useState("");
  const [subscribed, setSubscribed] = React.useState(false);

  // Quick feedback form details
  const [feedbackMsg, setFeedbackMsg] = React.useState({ name: "", email: "", msg: "" });
  const [feedbackSent, setFeedbackSent] = React.useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail("");
    setTimeout(() => setSubscribed(false), 5000);
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackMsg.name || !feedbackMsg.msg) return;
    setFeedbackSent(true);
    setFeedbackMsg({ name: "", email: "", msg: "" });
    setTimeout(() => setFeedbackSent(false), 5000);
  };

  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "Our Edge", href: "#why-choose" },
    { label: "Exams List", href: "#exams" },
    { label: "News & Bulletins", href: "#current-affairs" },
    { label: "Classroom Mock", href: "#dashboard" },
    { label: "Learning Path", href: "#timeline" },
    { label: "Topper Hall", href: "#testimonials" }
  ];

  const socialLinks = [
    { icon: Facebook, label: "Facebook", href: "https://facebook.com/geniuspath" },
    { icon: Twitter, label: "Twitter", href: "https://twitter.com/genius_path" },
    { icon: Youtube, label: "Official YouTube Channel", href: "https://youtube.com/genius_path_rpsc" }
  ];

  return (
    <footer id="contact" className="bg-[#0F172A] border-t-2 border-[#F59E0B]/25 pt-20 pb-12 overflow-hidden text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Upper Column: Map/Jaipur address details + Quick query feedback form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Logo & Jaipur Contact details */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-[#F59E0B] flex items-center justify-center shadow-lg shadow-amber-500/10">
                <GraduationCap className="h-6 w-6 text-slate-950 stroke-[2.5]" />
              </div>
              <span className="text-xl font-display font-bold tracking-wider text-white">
                GENIUS <span className="text-[#F59E0B] font-extrabold">PATH</span>
              </span>
            </div>

            <p className="text-sm font-sans leading-relaxed text-slate-300 font-light">
              We are Rajasthan's premium digital education ecosystem, empowering rural and urban aspirants to dominate civil and subordinate examinations with scientific pedagogy.
            </p>

            {/* Micro Details list card */}
            <div className="p-5 rounded-2xl bg-slate-950/40 border border-slate-800 space-y-4">
              <p className="text-xs font-mono font-bold uppercase text-[#F59E0B]">📍 HEADQUARTERS &amp; SUPPORT</p>
              
              <div className="space-y-3 text-xs sm:text-sm text-slate-300">
                <div className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <span>3rd Floor, Topper Tower, Lal Kothi Petrol Pump, Tonk Road, Jaipur, Rajasthan - 302015</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>+91 94140 XXXXX / 0141-274XXXX</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-sky-450 shrink-0" />
                  <span>support@geniuspath.com</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 text-teal-400 shrink-0" />
                  <span>Office Hours: 9:00 AM - 7:00 PM (Daily)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick interactive feed query form */}
          <div className="lg:col-span-5 bg-slate-950/20 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4">
            <h4 className="text-base sm:text-lg font-display font-extrabold text-white">
              Instant Question? Leave a Message
            </h4>
            <p className="text-xs text-slate-300">
              Need counsel on RAS subject options or Patwari age eligibility? Type below and our Jaipur team will respond via phone call.
            </p>

            {feedbackSent && (
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono rounded-xl flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>Message received! Simulated advisor callback initiated within 24 hours.</span>
              </div>
            )}

            <form onSubmit={handleFeedbackSubmit} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  value={feedbackMsg.name}
                  onChange={(e) => setFeedbackMsg({ ...feedbackMsg, name: e.target.value })}
                  className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#F59E0B]/40"
                />
                <input
                  type="email"
                  placeholder="Contact Email"
                  required
                  value={feedbackMsg.email}
                  onChange={(e) => setFeedbackMsg({ ...feedbackMsg, email: e.target.value })}
                  className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#F59E0B]/40"
                />
              </div>
              <textarea
                placeholder="Describe your query or target syllabus doubt..."
                rows={3}
                required
                value={feedbackMsg.msg}
                onChange={(e) => setFeedbackMsg({ ...feedbackMsg, msg: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500/40 resize-none"
              ></textarea>
              <button
                type="submit"
                id="btn-footer-feedback"
                className="w-full py-3 rounded-xl bg-slate-950 text-[#F59E0B] hover:bg-[#F59E0B] hover:text-slate-950 font-display font-semibold text-xs border border-amber-500/25 transition cursor-pointer"
              >
                Send Request to Jaipur Team
              </button>
            </form>
          </div>

          {/* Newsletter and Quick navigation Column */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="text-base sm:text-lg font-display font-extrabold text-white">
              Newsletter &amp; PDFs
            </h4>
            <p className="text-xs text-slate-350">
              Subscribe to get immediate notification on Rajasthan Sujas weekly models &amp; daily PIB summaries.
            </p>

            {subscribed && (
              <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/25 rounded-lg text-emerald-400 text-xs font-mono">
                Subscribed successfully!
              </div>
            )}

            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <input
                type="email"
                placeholder="genius@gmail.com"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#F59E0B]/40"
              />
              <button
                type="submit"
                id="btn-newsletter-subscribe"
                className="px-3 rounded-xl bg-[#F59E0B] hover:bg-amber-600 text-slate-950 flex items-center justify-center cursor-pointer shrink-0"
                title="Subscribe Email"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>

            <div className="pt-4 border-t border-slate-900 space-y-2">
              <p className="text-xs font-mono font-bold text-slate-500 uppercase">QUICK NAVIGATION</p>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {quickLinks.map((ql, i) => (
                  <a
                    key={i}
                    href={ql.href}
                    className="text-slate-450 hover:text-amber-400 transition"
                  >
                    &bull; {ql.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Lower Column: Social media + Copyright labels */}
        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs font-mono text-slate-550 text-center md:text-left">
            &copy; 1999 - 2026 Genius Path Education Pvt. Ltd. All rights reserved. <br />
            Curated by leading administrative experts in Rajasthan.
          </p>

          {/* Social icons */}
          <div className="flex gap-4">
            {socialLinks.map((sl, idx) => {
              const Icon = sl.icon;
              return (
                <a
                  key={idx}
                  href={sl.href}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-full hover:text-amber-500 transition"
                  title={sl.label}
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
