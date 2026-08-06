"use client";

import { useState } from "react";
import Image from "next/image";
import { courses } from "@/data/courses";
import { 
  FaBook, 
  FaAtom, 
  FaBrain, 
  FaVideo, 
  FaLaptop, 
  FaCalculator, 
  FaChartLine, 
  FaGraduationCap, 
  FaLanguage, 
  FaFolder, 
  FaDesktop, 
  FaArrowUp 
} from "react-icons/fa";

// Helper to resolve derived departments for matching filters
function getCourseDepartment(c) {
  if (c.department) return c.department;
  if (c.id.includes("bba")) return "BBA";
  if (c.id.includes("cs-ai")) return "Computer Science";
  if (c.id.includes("cs")) return "Computer Science";
  if (c.id.includes("english")) return "English";
  if (c.id.includes("tamil")) return "Tamil";
  if (c.id.includes("physics")) return "Physics";
  if (c.id.includes("bca")) return "BCA";
  if (c.id.includes("bcom")) return "Commerce (UG)";
  if (c.id.includes("mcom")) return "Commerce (PG)";
  return "General";
}

// Helper to map modern department icons
function getCourseIcon(id) {
  switch (id) {
    case "ba-english":
      return FaBook;
    case "bsc-physics":
      return FaAtom;
    case "bsc-cs-ai":
      return FaBrain;
    case "bsc-visual-comm":
      return FaVideo;
    case "bsc-cs":
      return FaLaptop;
    case "bca":
      return FaDesktop;
    case "bcom-general-1":
    case "bcom-general-2":
      return FaCalculator;
    case "bcom-af":
      return FaCalculator;
    case "bba-1":
    case "bba-2":
      return FaChartLine;
    case "mcom-general-1":
      return FaGraduationCap;
    case "ba-tamil":
      return FaLanguage;
    case "bcom-cs":
      return FaFolder;
    case "bcom-ca":
      return FaDesktop;
    default:
      return FaGraduationCap;
  }
}

export default function CoursesList() {
  const [activeTab, setActiveTab] = useState("Shift I");
  const [selectedDept, setSelectedDept] = useState("All");

  // Reset department filter when active tab changes
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSelectedDept("All");
  };

  // Filter courses for the active shift
  const shiftCourses = courses.filter(
    (c) => c.shift === activeTab || c.shift === "Both"
  );

  // Derive available departments in active shift
  const availableDepts = [
    "All",
    ...new Set(shiftCourses.map((c) => getCourseDepartment(c)).filter(Boolean))
  ];

  // Filter grid courses based on active shift & selected department
  const filteredCourses = shiftCourses.filter((c) => {
    if (selectedDept === "All") return true;
    return getCourseDepartment(c) === selectedDept;
  });

  return (
    <div>
      {/* ══ HEADER TITLE ROW ══ */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
        <div>
          <span className="inline-block text-[#001c45] text-[10px] font-extrabold tracking-widest uppercase bg-[#001c45]/5 px-3.5 py-1.5 rounded-full mb-3" style={{ fontFamily: "var(--font-ui)" }}>
            Programs Offered
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#001c45] tracking-tight mb-4" style={{ fontFamily: "var(--font-collegiate)" }}>
            OUR COURSES
          </h2>
          <p className="text-slate-500 max-w-xl text-sm md:text-base leading-relaxed">
            Undergraduate and postgraduate programs across Shift I and Shift II, designed to build career-ready graduates.
          </p>
        </div>

        {/* Pill selector switch - Yellow container background, Corporate Blue active tab */}
        <div className="bg-[#f6d12e] p-1.5 flex rounded-full w-fit flex-shrink-0 lg:ml-auto">
          {["Shift I", "Shift II"].map((shift) => {
            const isActive = activeTab === shift;
            return (
              <button
                key={shift}
                onClick={() => handleTabChange(shift)}
                className={`px-7 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all duration-300 ${
                  isActive
                    ? "bg-[#001c45] text-white shadow-md scale-105"
                    : "text-[#001c45] hover:opacity-80"
                }`}
                style={{ fontFamily: "var(--font-ui)" }}
              >
                {shift}
              </button>
            );
          })}
        </div>
      </div>

      {/* ══ DEPARTMENTS FILTER BAND (Now placed above the grid for modern UX & improved visibility) ══ */}
      <div className="flex flex-wrap items-center gap-3 mb-10 pb-6 border-b border-slate-100">
        <span 
          className="text-slate-500 text-xs font-extrabold uppercase tracking-wider mr-2"
          style={{ fontFamily: "var(--font-ui)" }}
        >
          Departments:
        </span>
        <div className="flex flex-wrap gap-2.5">
          {availableDepts.map((dept) => {
            const isActive = selectedDept === dept;
            return (
              <button
                key={dept}
                onClick={() => setSelectedDept(dept)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-300 border ${
                  isActive
                    ? "bg-[#001c45] text-white border-[#001c45] shadow-md shadow-[#001c45]/15 scale-105"
                    : "bg-slate-50 text-slate-600 border-slate-200 hover:border-[#001c45]/20 hover:bg-slate-100"
                }`}
              >
                {dept}
              </button>
            );
          })}
        </div>
      </div>

      {/* ══ COURSES GRID ══ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {filteredCourses.map((c) => {
          const Icon = getCourseIcon(c.id);
          return (
            <div
              key={c.id}
              className="group relative aspect-square rounded-[32px] overflow-hidden border border-slate-150 shadow-md bg-[#000e23] hover:shadow-xl hover:border-[#f6d12e]/45 transition-all duration-350 flex flex-col justify-end"
            >
              {/* Glassmorphic Icon Badge (Top-Left) */}
              <div className="absolute top-5 left-5 w-10 h-10 bg-[#f6d12e]/15 backdrop-blur-md text-[#f6d12e] border border-[#f6d12e]/30 rounded-full flex items-center justify-center z-20">
                {Icon && <Icon style={{ fontSize: "16px" }} />}
              </div>

              {/* UG/PG Badge (Top-Right) */}
              <div className="absolute top-5 right-5 w-10 h-10 bg-black/40 text-white border border-white/10 rounded-full flex items-center justify-center text-[10px] font-extrabold tracking-wider z-20 uppercase backdrop-blur-sm">
                {c.level}
              </div>

              {/* Course Background Image */}
              <Image
                src={c.image || "/images/courses/bcom-general.png"}
                alt={c.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 20vw"
                className="group-hover:scale-105 group-hover:opacity-75 transition-all duration-500 ease-out object-cover"
              />

              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#000e23]/95 via-[#000e23]/50 to-transparent z-10" />

              {/* Card Footer Details */}
              <div className="p-6 relative z-20 w-full pr-16">
                <h3 
                  className="text-white text-base md:text-lg font-bold tracking-tight leading-snug group-hover:text-[#f6d12e] transition-colors duration-200"
                  style={{ fontFamily: "var(--font-collegiate)" }}
                >
                  {c.title}
                </h3>
              </div>

              {/* Yellow Corner Action Link */}
              <div className="absolute bottom-5 right-5 w-10 h-10 bg-[#f6d12e] text-[#001c45] rounded-full flex items-center justify-center z-20 shadow-md group-hover:scale-110 group-hover:bg-white transition-all duration-300">
                <FaArrowUp className="transform rotate-45 text-sm font-black" />
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
