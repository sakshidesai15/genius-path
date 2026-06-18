import React from "react";
import Header from "./components/Header";
import ContactFooter from "./components/ContactFooter";
import PageHome from "./components/PageHome";
import PageCourses from "./components/PageCourses";
import PageCourseDetails from "./components/PageCourseDetails";
import PageCurrentAffairs from "./components/PageCurrentAffairs";
import PageTestSeries from "./components/PageTestSeries";
import PageStudyMaterial from "./components/PageStudyMaterial";
import PageResults from "./components/PageResults";
import PageFaculty from "./components/PageFaculty";
import PageAboutUs from "./components/PageAboutUs";
import PageContact from "./components/PageContact";
import PageLogin from "./components/PageLogin";
import PageRegister from "./components/PageRegister";
import PageForgotPassword from "./components/PageForgotPassword";
import PageDashboard from "./components/PageDashboard";
import PageEClassroom from "./components/PageEClassroom";
import PageAnnouncements from "./components/PageAnnouncements";
import PageGallery from "./components/PageGallery";

import { 
  examsList, 
  coursesList, 
  currentAffairsList, 
  mcqsList, 
  testimonialsList, 
  mockTestsList 
} from "./data";

import { Trophy } from "lucide-react";

function getPathState(pathname: string) {
  if (pathname.startsWith("/courses/")) {
    return {
      currentPath: "/courses/[slug]",
      selectedCourseId: pathname.slice("/courses/".length) || "c-ras-pre-mains",
    };
  }

  return {
    currentPath: pathname || "/",
    selectedCourseId: "c-ras-pre-mains",
  };
}

export default function App() {
  const [currentPath, setCurrentPath] = React.useState<string>(() => getPathState(window.location.pathname).currentPath);
  const [selectedCourseId, setSelectedCourseId] = React.useState<string>(() => getPathState(window.location.pathname).selectedCourseId);

  // Auth state
  const [isLoggedIn, setIsLoggedIn] = React.useState<boolean>(false);
  const [studentName, setStudentName] = React.useState<string>("");

  React.useEffect(() => {
    const syncFromLocation = () => {
      const nextState = getPathState(window.location.pathname);
      setCurrentPath(nextState.currentPath);
      setSelectedCourseId(nextState.selectedCourseId);
    };

    window.addEventListener("popstate", syncFromLocation);
    return () => window.removeEventListener("popstate", syncFromLocation);
  }, []);

  // Clean navigation callback that updates path and scrolls to top smoothly
  const handleNavigate = (path: string) => {
    // Parse dynamic routes like /courses/c-ras-pre-mains
    if (path.startsWith("/courses/")) {
      const slug = path.split("/courses/")[1];
      setSelectedCourseId(slug);
      window.history.pushState({}, "", `/courses/${slug}`);
      setCurrentPath("/courses/[slug]");
    } else {
      window.history.pushState({}, "", path);
      setCurrentPath(path);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleEnrollAction = (courseId: string) => {
    // Simulate user enrolling in target module
    const currentEnrolled = JSON.parse(localStorage.getItem("genius_path_enrolled") || "[]");
    if (!currentEnrolled.includes(courseId)) {
      const updated = [...currentEnrolled, courseId];
      localStorage.setItem("genius_path_enrolled", JSON.stringify(updated));
    }

    // Trigger feedback badge/alert
    const toast = document.createElement("div");
    toast.className = "fixed bottom-5 right-5 bg-slate-900 border-l-4 border-amber-500 text-white p-4 rounded-lg shadow-2xl z-50 text-xs font-mono animate-fadeIn";
    toast.innerHTML = `🏆 Enrollment secured! Syncing study material and recorded lectures inside My Prep Desk...`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 4000);

    if (!isLoggedIn) {
      setStudentName("Guest Officer");
      setIsLoggedIn(true);
    }
    handleNavigate("/dashboard");
  };

  const handleLoginSuccess = (name: string) => {
    setStudentName(name);
    setIsLoggedIn(true);
  };

  const handleLogoutSuccess = () => {
    setIsLoggedIn(false);
    setStudentName("");
    handleNavigate("/");
  };

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#1E293B] font-sans antialiased flex flex-col justify-between">
      
      {/* 1. Header Navigation */}
      <div>
        <Header
          currentPath={currentPath}
          onNavigate={handleNavigate}
          isLoggedIn={isLoggedIn}
          onLogout={handleLogoutSuccess}
          studentName={studentName}
        />

        {/* Announcement micro-banner Ribbon */}
        <div className="bg-[#0F172A] border-b border-slate-800 text-white py-2.5 px-4 text-center text-xs font-mono font-bold">
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 flex-wrap">
            <Trophy className="h-4 w-4 shrink-0 text-[#F59E0B] animate-bounce" />
            <span className="text-slate-205 text-slate-200">
              🏆 BATCH NOTICE: Live RPSC Foundation batch commenced 3 June 2026. Claim 75% OFF instantly today!
            </span>
            <button
              onClick={() => handleNavigate("/register")}
              className="text-[#F59E0B] hover:text-amber-300 underline font-extrabold uppercase tracking-wide ml-2 cursor-pointer"
            >
              Claim Seats Now &rarr;
            </button>
          </div>
        </div>

        {/* 2. Page Router Module */}
        <main className="min-h-[70vh]">
          {currentPath === "/" && (
            <PageHome
              courses={coursesList}
              currentAffairs={currentAffairsList}
              testimonials={testimonialsList}
              onNavigate={handleNavigate}
              onEnrollCourse={handleEnrollAction}
            />
          )}

          {currentPath === "/courses" && (
            <PageCourses
              courses={coursesList}
              exams={examsList}
              onNavigate={handleNavigate}
              onEnroll={handleEnrollAction}
            />
          )}

          {currentPath === "/courses/[slug]" && (
            <PageCourseDetails
              courseId={selectedCourseId}
              courses={coursesList}
              onNavigate={handleNavigate}
              onEnroll={handleEnrollAction}
            />
          )}

          {currentPath === "/current-affairs" && (
            <PageCurrentAffairs
              currentAffairs={currentAffairsList}
              mcqs={mcqsList}
            />
          )}

          {currentPath === "/test-series" && (
            <PageTestSeries
              mockTests={mockTestsList}
              onNavigate={handleNavigate}
            />
          )}

          {currentPath === "/study-material" && (
            <PageStudyMaterial
              onNavigate={handleNavigate}
            />
          )}

          {currentPath === "/results" && (
            <PageResults
              testimonials={testimonialsList}
              onNavigate={handleNavigate}
            />
          )}

          {currentPath === "/faculty" && (
            <PageFaculty />
          )}

          {currentPath === "/about-us" && (
            <PageAboutUs />
          )}

          {currentPath === "/contact" && (
            <PageContact />
          )}

          {currentPath === "/login" && (
            <PageLogin
              onLoginSuccess={handleLoginSuccess}
              onNavigate={handleNavigate}
            />
          )}

          {currentPath === "/register" && (
            <PageRegister
              onRegisterSuccess={handleLoginSuccess}
              onNavigate={handleNavigate}
            />
          )}

          {currentPath === "/forgot-password" && (
            <PageForgotPassword
              onNavigate={handleNavigate}
            />
          )}

          {currentPath === "/dashboard" && (
            <PageDashboard
              studentName={studentName || "Guest Officer"}
              courses={coursesList}
              onNavigate={handleNavigate}
              onLogout={handleLogoutSuccess}
            />
          )}

          {currentPath === "/e-classroom" && (
            <PageEClassroom
              onNavigate={handleNavigate}
              studentName={studentName || "Guest Officer"}
            />
          )}

          {currentPath === "/announcements" && (
            <PageAnnouncements />
          )}

          {currentPath === "/gallery" && (
            <PageGallery />
          )}
        </main>
      </div>

      {/* 3. Universal Contact footer */}
      <ContactFooter />

    </div>
  );
}
