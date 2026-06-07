import React from "react";
import { GraduationCap, LogOut, LayoutDashboard, Menu, X, BellRing, Image } from "lucide-react";

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  isLoggedIn: boolean;
  onLogout: () => void;
  studentName: string;
}

export default function Header({
  currentPath,
  onNavigate,
  isLoggedIn,
  onLogout,
  studentName,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/courses", label: "Courses" },
    { path: "/current-affairs", label: "Current Affairs" },
    { path: "/test-series", label: "Test Series" },
    { path: "/study-material", label: "Study Material" },
    { path: "/results", label: "Results" },
    { path: "/faculty", label: "Faculty" },
    { path: "/about-us", label: "About Us" },
    { path: "/contact", label: "Contact" },
  ];

  const handleNavClick = (path: string) => {
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0F172A] border-b border-slate-800 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* LOGO & BRAND */}
          <div 
            onClick={() => handleNavClick("/")}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400 to-[#F59E0B] shadow-lg shadow-amber-500/10 group-hover:scale-105 transition duration-300">
              <GraduationCap className="h-6 w-6 text-slate-950 stroke-[2.5]" />
              <div className="absolute -inset-0.5 bg-[#F59E0B] rounded-xl blur opacity-25 group-hover:opacity-40 transition -z-10 animate-pulse"></div>
            </div>
            <div>
              <span className="text-lg sm:text-xl font-display font-black tracking-wider text-white flex items-center gap-1">
                GENIUS <span className="text-[#F59E0B] font-extrabold">PATH</span>
              </span>
              <p className="text-[9px] font-mono tracking-widest text-[#F59E0B]/80 font-semibold uppercase">
                Your Genius, Our Path
              </p>
            </div>
          </div>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden xl:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = currentPath === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => handleNavClick(item.path)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-sans font-semibold tracking-wide transition duration-205 hover:text-[#F59E0B] cursor-pointer ${
                    isActive
                      ? "text-[#F59E0B] bg-slate-900 border-b-2 border-[#F59E0B] rounded-b-none"
                      : "text-slate-200 hover:text-white hover:bg-slate-900/40"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            {/* Utility Pages Links inside Navbar */}
            <button
              onClick={() => handleNavClick("/announcements")}
              className={`p-2 rounded-lg text-slate-400 hover:text-amber-400 transition cursor-pointer flex items-center gap-1 text-xs font-mono font-bold uppercase tracking-wider ${
                currentPath === "/announcements" ? "text-[#F59E0B]" : ""
              }`}
              title="Batch Notices"
            >
              <BellRing className="h-4 w-4 shrink-0" />
            </button>
            <button
              onClick={() => handleNavClick("/gallery")}
              className={`p-2 rounded-lg text-slate-400 hover:text-amber-400 transition cursor-pointer flex items-center gap-1 text-xs font-mono font-bold uppercase tracking-wider ${
                currentPath === "/gallery" ? "text-[#F59E0B]" : ""
              }`}
              title="Seminar Gallery"
            >
              <Image className="h-4 w-4 shrink-0" />
            </button>
          </nav>

          {/* RIGHT ACTION CONTROLS */}
          <div className="hidden lg:flex items-center space-x-3">
            {isLoggedIn ? (
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleNavClick("/dashboard")}
                  className={`px-4 py-2 rounded-xl text-xs font-display font-bold transition flex items-center gap-1.5 cursor-pointer ${
                    currentPath === "/dashboard"
                      ? "bg-[#F59E0B] text-slate-950"
                      : "bg-slate-900 text-slate-100 hover:bg-slate-800 border border-slate-800"
                  }`}
                >
                  <LayoutDashboard className="h-4 w-4" />
                  <span>My Prep Desk</span>
                </button>
                <button
                  onClick={onLogout}
                  className="p-2 text-rose-450 hover:text-rose-400 bg-rose-500/10 hover:bg-rose-500/15 border border-rose-500/20 rounded-xl cursor-pointer"
                  title="Sign Out"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleNavClick("/login")}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white transition cursor-pointer"
                >
                  Login
                </button>
                <button
                  onClick={() => handleNavClick("/register")}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-[#F59E0B] hover:bg-amber-500 transition-all shadow-md shadow-amber-500/10 active:scale-95 cursor-pointer animate-pulse"
                >
                  Sign Up Free
                </button>
              </div>
            )}
          </div>

          {/* MOBILE TOGGLER */}
          <div className="flex xl:hidden items-center space-x-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-400 hover:text-white bg-slate-900 border border-slate-800 transition cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* MOBILE DRAWER */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#0F172A] border-t border-slate-805 border-slate-805 border-slate-800 px-4 py-4 space-y-2 animate-fadeIn max-h-[calc(100vh-5rem)] overflow-y-auto">
          {navItems.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <button
                key={item.path}
                onClick={() => handleNavClick(item.path)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-sans font-semibold transition cursor-pointer ${
                  isActive
                    ? "text-[#F59E0B] bg-slate-950 border-l-4 border-[#F59E0B]"
                    : "text-slate-300 hover:bg-slate-900"
                }`}
              >
                {item.label}
              </button>
            );
          })}

          {/* Mini mobile shortcuts */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800">
            <button
              onClick={() => handleNavClick("/announcements")}
              className="w-full py-2 bg-slate-900 text-slate-305 text-slate-300 hover:text-white rounded-lg text-xs font-bold font-mono"
            >
              📣 NOTICES
            </button>
            <button
              onClick={() => handleNavClick("/gallery")}
              className="w-full py-2 bg-slate-900 text-slate-300 hover:text-white rounded-lg text-xs font-bold font-mono"
            >
              🖼️ GALLERY
            </button>
          </div>

          <div className="pt-4 border-t border-slate-800 space-y-2">
            {isLoggedIn ? (
              <div className="space-y-2 px-4">
                <p className="text-xs text-slate-400 font-mono">Student: <span className="text-[#F59E0B] font-bold">{studentName}</span></p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => {
                      handleNavClick("/dashboard");
                    }}
                    className="w-full text-center py-2.5 bg-[#F59E0B] text-slate-950 rounded-xl font-bold text-xs cursor-pointer"
                  >
                    My Prep Desk
                  </button>
                  <button
                    onClick={() => {
                      onLogout();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full text-center py-2.5 bg-rose-500/10 text-rose-450 border border-rose-500/20 rounded-xl text-xs font-bold cursor-pointer"
                  >
                    Exit Session
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    handleNavClick("/login");
                  }}
                  className="w-full py-2.5 text-center text-slate-305 text-slate-305 text-slate-300 hover:text-white font-semibold text-xs rounded-xl hover:bg-slate-900 border border-slate-800"
                >
                  Login
                </button>
                <button
                  onClick={() => {
                    handleNavClick("/register");
                  }}
                  className="w-full py-2.5 text-center bg-[#F59E0B] text-slate-950 font-bold text-xs rounded-xl"
                >
                  Sign Up Free
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
