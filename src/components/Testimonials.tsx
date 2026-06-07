import React from "react";
import { testimonialsList } from "../data";
import { Star, MessageSquareQuote, ChevronLeft, ChevronRight, GraduationCap } from "lucide-react";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = React.useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonialsList.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === testimonialsList.length - 1 ? 0 : prev + 1));
  };

  const activeTestimonial = testimonialsList[currentIndex];

  return (
    <section id="testimonials" className="relative py-20 bg-white border-b border-slate-200/60 overflow-hidden">
      {/* Background radial effects */}
      <div className="absolute top-[40%] right-0 w-80 h-80 bg-amber-500/5 rounded-full filter blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header content */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25">
            <Star className="h-4 w-4 text-[#F59E0B] fill-[#F59E0B]" />
            <span className="text-xs font-mono font-bold tracking-wider text-[#0F172A] uppercase">
              HALL OF FAME SELECTIONS
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight text-[#0F172A] mb-2">
            Real Stories From Real Toppers
          </h2>
          <p className="text-sm sm:text-base text-slate-650 font-light">
            Every year, thousands of students from small towns across Rajasthan crack elite administrative positions using our accessible pedagogical framework. Hear their stories.
          </p>
        </div>

        {/* Carousel block container */}
        <div className="relative max-w-4xl mx-auto bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-lg">
          
          {/* Quote icon offset background decoration */}
          <div className="absolute right-6 top-6 text-slate-200/80 select-none pointer-events-none">
            <MessageSquareQuote className="h-24 w-24 stroke-[1]" />
          </div>

          <div id="carousel-viewport" className="space-y-6 relative z-10">
            {/* Rating Stars */}
            <div className="flex gap-1 justify-start">
              {[...Array(activeTestimonial?.rating || 5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-[#F59E0B] stroke-[#F59E0B]" />
              ))}
            </div>

            {/* Quote content text */}
            <blockquote className="text-base sm:text-xl lg:text-2xl font-sans italic text-slate-700 leading-relaxed font-light">
              &ldquo;{activeTestimonial?.text}&rdquo;
            </blockquote>

            {/* Student Bios details section */}
            <div className="flex items-center space-x-4 pt-6 border-t border-slate-200">
              <div className="relative shrink-0">
                <img
                  src={activeTestimonial?.image}
                  alt={activeTestimonial?.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-[#F59E0B] shadow-md"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#F59E0B] flex items-center justify-center">
                  <GraduationCap className="h-3 w-3 text-[#0F172A]" />
                </div>
              </div>

              <div>
                <h4 className="text-base font-display font-bold text-[#0F172A] leading-tight">
                  {activeTestimonial?.name}
                </h4>
                <p className="text-xs font-mono text-[#F59E0B] font-semibold mt-0.5">
                  {activeTestimonial?.examCleared} &bull; Cleared in {activeTestimonial?.year}
                </p>
                <p className="text-xs text-emerald-600 font-bold font-mono mt-0.5">
                  🏆 {activeTestimonial?.rank}
                </p>
              </div>
            </div>
          </div>

          {/* Carousel Arrows / Action controls */}
          <div className="flex justify-between items-center mt-8 pt-4 border-t border-slate-200">
            {/* Inline bullets */}
            <div className="flex gap-1.5">
              {testimonialsList.map((_, idx) => (
                <button
                  key={idx}
                  id={`btn-carousel-bullet-${idx}`}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    currentIndex === idx ? "bg-[#F59E0B] w-6" : "bg-slate-200 hover:bg-slate-350"
                  }`}
                  title={`Go to slide ${idx + 1}`}
                ></button>
              ))}
            </div>

            {/* Prev & Next arrows buttons */}
            <div className="flex gap-2">
              <button
                id="btn-carousel-prev"
                onClick={prevSlide}
                className="p-3 bg-white hover:bg-[#0F172A] border border-slate-200 text-[#0F172A] hover:text-[#F59E0B] rounded-xl transition cursor-pointer"
                aria-label="Previous Student Testimonial"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                id="btn-carousel-next"
                onClick={nextSlide}
                className="p-3 bg-white hover:bg-[#0F172A] border border-slate-200 text-[#0F172A] hover:text-[#F59E0B] rounded-xl transition cursor-pointer"
                aria-label="Next Student Testimonial"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
