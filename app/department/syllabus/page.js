"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { 
  FaScroll, 
  FaBookOpen, 
  FaChartLine, 
  FaChartBar, 
  FaMoneyBillWave, 
  FaUniversity, 
  FaLaptopCode, 
  FaBriefcase, 
  FaCalculator, 
  FaAtom, 
  FaBrain, 
  FaDesktop, 
  FaGraduationCap,
  FaSearch
} from "react-icons/fa";

const syllabusList = [
  { 
    name: "BA Tamil Literature", 
    link: "/ba-tamil-literature-syllabus", 
    icon: FaScroll, 
    color: "text-purple-600 bg-purple-50 border-purple-100",
    category: "arts",
    level: "U.G."
  },
  { 
    name: "BA English", 
    link: "/ba-english-syllabus", 
    icon: FaBookOpen, 
    color: "text-rose-600 bg-rose-50 border-rose-100",
    category: "arts",
    level: "U.G."
  },
  { 
    name: "BBA", 
    link: "/bba-syllabus", 
    icon: FaChartLine, 
    color: "text-amber-600 bg-amber-50 border-amber-100",
    category: "commerce",
    level: "U.G."
  },
  { 
    name: "B.Com General", 
    link: "/b-com-general-syllabus", 
    icon: FaChartBar, 
    color: "text-blue-600 bg-blue-50 border-blue-100",
    category: "commerce",
    level: "U.G."
  },
  { 
    name: "B.Com Accounting & Finance", 
    link: "/b-com-accounting-finance-syllabus", 
    icon: FaMoneyBillWave, 
    color: "text-emerald-600 bg-emerald-50 border-emerald-100",
    category: "commerce",
    level: "U.G."
  },
  { 
    name: "B.Com Bank Management", 
    link: "/b-com-bank-management-syllabus", 
    icon: FaUniversity, 
    color: "text-indigo-600 bg-indigo-50 border-indigo-100",
    category: "commerce",
    level: "U.G."
  },
  { 
    name: "B.Com Computer Applications", 
    link: "/b-com-computer-applications-syllabus", 
    icon: FaLaptopCode, 
    color: "text-cyan-600 bg-cyan-50 border-cyan-100",
    category: "commerce",
    level: "U.G."
  },
  { 
    name: "B.Com Corporate Secretaryship", 
    link: "/bcom-corporate-secretaryship-college-chennai", 
    icon: FaBriefcase, 
    color: "text-teal-600 bg-teal-50 border-teal-100",
    category: "commerce",
    level: "U.G."
  },
  { 
    name: "B.Sc Mathematics", 
    link: "/b-sc-mathematics-syllabus", 
    icon: FaCalculator, 
    color: "text-pink-600 bg-pink-50 border-pink-100",
    category: "science",
    level: "U.G."
  },
  { 
    name: "B.Sc Physics", 
    link: "/b-sc-physics-syllabus", 
    icon: FaAtom, 
    color: "text-orange-600 bg-orange-50 border-orange-100",
    category: "science",
    level: "U.G."
  },
  { 
    name: "B.Sc Computer Science", 
    link: "/b-sc-computer-science-syllabus", 
    icon: FaBrain, 
    color: "text-violet-600 bg-violet-50 border-violet-100",
    category: "science",
    level: "U.G."
  },
  { 
    name: "BCA", 
    link: "/bca-syllabus", 
    icon: FaDesktop, 
    color: "text-sky-600 bg-sky-50 border-sky-100",
    category: "science",
    level: "U.G."
  },
  { 
    name: "M.Com", 
    link: "/m-com-syllabus", 
    icon: FaGraduationCap, 
    color: "text-yellow-600 bg-yellow-50 border-yellow-100",
    category: "commerce",
    level: "P.G."
  }
];

const categories = [
  { id: "all", label: "All Programmes" },
  { id: "arts", label: "Arts & Humanities" },
  { id: "commerce", label: "Commerce & Management" },
  { id: "science", label: "Science & Tech" }
];

export default function SyllabusPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSyllabus = syllabusList.filter((item) => {
    const matchesCategory = activeTab === "all" || item.category === activeTab;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="text-slate-800 bg-slate-50/50 min-h-screen">
      
      {/* ══ HERO ══ matches standard h-[85vh] on other pages */}
      <section className="relative h-[85vh] min-h-[500px] max-h-[750px] flex items-stretch overflow-hidden">
        <Image
          src="/images/campus/library.jpg"
          alt="SMASC Library and Syllabus Resources"
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center 40%" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#000e23]/95 via-[#000e23]/60 to-[#000e23]/25 z-10" />

        <div className="max-w-[1200px] mx-auto px-6 w-full relative z-20 py-10 flex flex-col justify-between h-full box-border">
          {/* Breadcrumbs Top-Aligned */}
          <div className="flex justify-start w-full mb-7">
            <Breadcrumbs items={[
              { label: "Home", href: "/" },
              { label: "Syllabus" }
            ]} />
          </div>

          {/* Hero Content Bottom-Aligned */}
          <div className="w-full pb-16">
            <p className="text-gold text-xs font-extrabold tracking-widest uppercase mb-4 block" style={{ fontFamily: "var(--font-ui)" }}>
              Academic Resources
            </p>
            <h1 className="text-white text-5xl md:text-7xl font-bold mb-5 tracking-tight uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              Syllabus
            </h1>
            <p className="text-white/70 text-base md:text-lg max-w-[550px] leading-relaxed">
              Access the complete, updated curriculum details for your respective undergraduate or postgraduate program.
            </p>
          </div>
        </div>
      </section>

      {/* ══ SYLLABUS DIRECTORY GRID ══ */}
      <section className="py-20 md:py-28 bg-slate-50/60 border-t border-slate-100">
        <div className="max-w-[1200px] mx-auto px-6">
          
          {/* Title Area */}
          <div className="mb-14">
            <span className="inline-block text-primary text-[10px] font-extrabold tracking-widest uppercase bg-primary/5 px-3.5 py-1.5 rounded-full mb-3" style={{ fontFamily: "var(--font-ui)" }}>
              Curriculum Info
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight mb-4 uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              Department-wise Syllabus
            </h2>
            <p className="text-slate-500 text-sm md:text-base leading-relaxed">
              Browse, search, and download the program-wise syllabus. Select a category below or search by program name.
            </p>
          </div>

          {/* Search & Filter Controls Panel */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 pb-6 border-b border-slate-200/60">
            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {categories.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 ${
                    activeTab === tab.id
                      ? "bg-primary text-white shadow-md shadow-primary/10"
                      : "bg-white hover:bg-slate-50 text-slate-600 border border-slate-200/60"
                  }`}
                  style={{ fontFamily: "var(--font-ui)" }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Search Box */}
            <div className="relative w-full md:max-w-sm">
              <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <FaSearch className="text-slate-400 text-sm" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search programmes (e.g. Physics)..."
                className="w-full pl-11 pr-4 py-2.5 rounded-xl text-xs border border-slate-200 bg-white placeholder-slate-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/5 transition-all"
              />
            </div>
          </div>

          {/* Cards Grid */}
          {filteredSyllabus.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredSyllabus.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div 
                    key={idx}
                    className="group bg-white border border-slate-100 rounded-[20px] p-5 flex flex-col justify-between shadow-[0_8px_25px_rgba(0,28,69,0.04)] hover:shadow-[0_16px_35px_rgba(0,28,69,0.08)] hover:-translate-y-1 transition-all duration-300 relative"
                  >
                    <div>
                      {/* Top Header Row with Icon and Badge */}
                      <div className="flex items-center justify-between mb-4">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.color} shadow-sm border border-slate-100/50 group-hover:scale-105 transition-transform duration-300`}>
                          {Icon && <Icon style={{ fontSize: "16px" }} />}
                        </div>
                        <span className="text-[8px] font-black uppercase tracking-wider bg-primary/5 text-primary px-2 py-0.5 rounded-full" style={{ fontFamily: "var(--font-ui)" }}>
                          {item.level}
                        </span>
                      </div>
                      
                      {/* Program Title */}
                      <h3 
                        className="text-primary text-sm font-bold tracking-tight mb-4 uppercase min-h-[40px] flex items-center"
                        style={{ fontFamily: "var(--font-collegiate)" }}
                      >
                        {item.name}
                      </h3>
                    </div>

                    {/* Explanatory CTA link styled beautifully */}
                    <Link 
                      href={item.link}
                      className="w-full py-2 px-3 bg-slate-50 hover:bg-gold border border-slate-200/60 hover:border-gold text-primary text-[9px] font-black uppercase tracking-widest text-center rounded-lg shadow-sm hover:shadow-md transition-all duration-300 block"
                      style={{ fontFamily: "var(--font-ui)" }}
                    >
                      View Syllabus
                    </Link>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200 shadow-sm">
              <p className="text-slate-400 text-sm">No programmes match your search criteria.</p>
              <button 
                onClick={() => { setSearchQuery(""); setActiveTab("all"); }}
                className="mt-4 text-xs font-bold text-primary underline hover:text-gold"
              >
                Reset Filters
              </button>
            </div>
          )}

        </div>
      </section>

    </main>
  );
}
