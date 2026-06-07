import React from "react";
import { Award, Compass, Camera, HelpCircle, Eye, Sparkles, Trophy, Users, MonitorPlay } from "lucide-react";

export default function PageGallery() {

  const [filter, setFilter] = React.useState("All");

  const categories = ["All", "Topper Felicitations", "Smart Classrooms", "Seminars & events"];

  const items = [
    {
      id: 1,
      category: "Topper Felicitations",
      title: "SDM Rank 12 Sunita Choudhary Honor Ceremony",
      desc: "Our Chief Mentor D.K. Meena presenting the RPSC certified state medal in our Jaipur bypassed seminar hall.",
      image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=600&h=450"
    },
    {
      id: 2,
      category: "Smart Classrooms",
      title: "Jaipur Bypass Studio Live Session recording",
      desc: "Synchronizing digital whiteboard slides with remote student feedback dashboards across Rajasthan division.",
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=600&h=450"
    },
    {
      id: 3,
      category: "Topper Felicitations",
      title: "DYSP Vikram Singh Felicitation Day",
      desc: "Honoring state Rank 29 Vikram Singh along with junior batches during the civil services guidance workshop.",
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=600&h=450"
    },
    {
      id: 4,
      category: "Seminars & events",
      title: "Rajasthan Civil Services Answer Guidance Summit 2025",
      desc: "Over 800+ aspirants converged in Jaipur seminar yard to map scoring techniques and mains writing models.",
      image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=600&h=450"
    },
    {
      id: 5,
      category: "Smart Classrooms",
      title: "Integrated Study Library Corridor",
      desc: "Quiet reading booths equipped with fast secure connections to Genius Path e-lecture materials.",
      image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=600&h=450"
    },
    {
      id: 6,
      category: "Seminars & events",
      title: "Bilingual Syllabus Micro formulation Seminar",
      desc: "Special panel discussing school-lecturer and grade teacher psychology question patterns under ex-members.",
      image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=600&h=450"
    }
  ];

  const filteredItems = items.filter(t => filter === "All" || t.category === filter);

  return (
    <div className="bg-[#FAFBFD] min-h-screen pb-20">
      
      {/* HEADER SPECS - Royal Blue Gradient */}
      <section className="bg-gradient-to-r from-blue-850 via-[#1E40AF] to-blue-700 py-16 px-4 md:px-8 text-white relative rounded-b-[2rem] shadow-md border-b-0">
        <div className="absolute top-0 right-10 w-90 h-90 bg-white/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto space-y-4 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 border border-white/25 rounded text-xs text-white font-mono tracking-widest uppercase font-bold">
            <Camera className="h-4 w-4 text-amber-305 text-amber-350 animate-pulse animate-pulse" /> Visual Chronicles
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight text-white">
            Our Campus & <span className="text-[#F59E0B]">Seminar Gallery</span>
          </h1>
          <p className="text-blue-105 text-blue-100 text-xs sm:text-sm md:text-base max-w-2xl mx-auto font-medium">
            Explore glimpses of our offline topper facilitation awards, physical classrooms, mock halls and physical workspaces in Jaipur.
          </p>
        </div>
      </section>

      {/* TABS ROW */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-8 -mt-8 relative z-20">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-3 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4.5 py-2 rounded-xl text-xs sm:text-sm font-bold tracking-wide transition border cursor-pointer ${
                filter === cat
                  ? "bg-[#1E40AF] border-[#1E40AF] text-white shadow-sm"
                  : "bg-slate-50 border-slate-150 text-slate-655 text-slate-650 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* IMAGES GRID */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div 
              key={item.id} 
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition duration-200 group flex flex-col justify-between"
            >
              {/* Image Frame */}
              <div className="relative aspect-video bg-slate-50 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
                
                <span className="absolute top-3 left-3 bg-[#1E40AF] text-white text-[9px] font-mono tracking-widest py-0.5 px-2 rounded font-bold uppercase">
                  {item.category}
                </span>
              </div>

              {/* Text info layout */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <h4 className="font-extrabold text-slate-900 text-sm sm:text-base leading-snug font-sans truncate-2-lines">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-550 text-slate-500 leading-relaxed font-sans font-medium">
                    {item.desc}
                  </p>
                </div>

                <div className="border-t border-slate-100 pt-3 flex items-center justify-between">
                  <span className="text-[10px] text-slate-400 font-mono font-bold uppercase">Jaipur Campus Archives</span>
                  <span className="text-[#1E40AF] text-xs font-mono font-bold flex items-center gap-1 uppercase tracking-wider">
                    <Sparkles className="h-3.5 w-3.5 text-[#F59E0B]" /> High Quality
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
