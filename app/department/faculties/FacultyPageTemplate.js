"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { facultyData } from "@/data/faculty";
import { FaSearch, FaTimes, FaChevronDown } from "react-icons/fa";

// Helper to generate initials from faculty names (stripping titles)
const getInitials = (name) => {
  const cleanName = name.replace(/^(Dr\.|Mr\.|Mrs\.|Ms\.)\s*/i, "");
  const parts = cleanName.trim().split(/\s+/);
  if (parts.length === 0 || !parts[0]) return "FC";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

export default function FacultyPageTemplate({ type, title, subtitle }) {
  const staffList = facultyData[type] || [];
  
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedDepts, setExpandedDepts] = useState({});

  // Filter staff list based on search query
  const filteredStaff = staffList.filter((staff) => {
    const query = searchQuery.toLowerCase();
    return (
      staff.name.toLowerCase().includes(query) ||
      (staff.department || "").toLowerCase().includes(query) ||
      staff.designation.toLowerCase().includes(query) ||
      staff.qualification.toLowerCase().includes(query)
    );
  });

  // Group staff members by department
  const departmentsGrouped = filteredStaff.reduce((acc, staff) => {
    const dept = staff.department || "General / Administration";
    if (!acc[dept]) {
      acc[dept] = [];
    }
    acc[dept].push(staff);
    return acc;
  }, {});

  const departmentKeys = Object.keys(departmentsGrouped);

  // Auto-expand first department when keys load
  useEffect(() => {
    if (departmentKeys.length > 0 && Object.keys(expandedDepts).length === 0) {
      setExpandedDepts({ [departmentKeys[0]]: true });
    }
  }, [departmentKeys, expandedDepts]);

  const toggleDept = (dept) => {
    setExpandedDepts((prev) => ({
      ...prev,
      [dept]: !prev[dept],
    }));
  };

  return (
    <main className="text-slate-800 bg-slate-50/50 min-h-screen">
      
      {/* ══ HERO SECTION ══ */}
      <section className="relative h-[65vh] min-h-[400px] max-h-[600px] flex items-stretch overflow-hidden">
        <Image
          src="/images/campus/smart-classes.jpg"
          alt={`${title} - Sri Muthukumaran Arts and Science College`}
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center 30%" }}
        />
        {/* Dark gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#000e23]/95 via-[#000e23]/60 to-[#000e23]/25 z-10" />

        <div className="max-w-[1200px] mx-auto px-6 w-full relative z-20 py-10 flex flex-col justify-between h-full box-border">
          {/* Breadcrumbs Top-Aligned */}
          <div className="flex justify-start w-full mb-7">
            <Breadcrumbs items={[
              { label: "Home", href: "/" },
              { label: "Department" },
              { label: "Faculties" },
              { label: title }
            ]} />
          </div>

          {/* Hero Content Bottom-Aligned */}
          <div className="w-full pb-10">
            <p className="text-[#f6d12e] text-xs font-extrabold tracking-widest uppercase mb-4 block" style={{ fontFamily: "var(--font-ui)" }}>
              {subtitle}
            </p>
            <h1 className="text-white text-4xl md:text-6xl font-bold mb-4 tracking-tight" style={{ fontFamily: "var(--font-collegiate)" }}>
              {title}
            </h1>
            <p className="text-white/70 text-sm md:text-base max-w-[550px] leading-relaxed">
              Dedicated and highly qualified professionals contributing to the academic and operational excellence of Sri Muthukumaran Arts and Science College.
            </p>
          </div>
        </div>
      </section>

      {/* ══ STAFF DIRECTORY SECTION ══ */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          
          {/* Title Area */}
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="inline-block text-[#001c45] text-[10px] font-extrabold tracking-widest uppercase bg-[#001c45]/5 px-3.5 py-1.5 rounded-full mb-3" style={{ fontFamily: "var(--font-ui)" }}>
                Directory
              </span>
              <h2 className="text-3xl font-extrabold text-[#001c45] tracking-tight mb-3" style={{ fontFamily: "var(--font-collegiate)" }}>
                Staff List
              </h2>
              <p className="text-slate-500 text-sm md:text-base">
                A comprehensive directory of our {title.toLowerCase()} members, including qualifications and designations.
              </p>
            </div>

            {/* Search Input Box */}
            <div className="relative w-full md:max-w-md shrink-0">
              <input
                type="text"
                placeholder="Search staff by name, qualification, department..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-10 py-3 border border-slate-200 rounded-[20px] text-sm focus:outline-none focus:border-[#001c45] focus:ring-1 focus:ring-[#001c45]/20 shadow-[0_4px_15px_rgba(0,28,69,0.01)] transition-all duration-300"
              />
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
              
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors"
                  title="Clear search"
                >
                  <FaTimes className="text-[9px]" />
                </button>
              )}
            </div>
          </div>

          {/* ══ RESPONSIVE DISPLAY (Grouped dropdowns / accordions mixing blue and yellow) ══ */}
          {filteredStaff.length === 0 ? (
            <div className="text-center py-20 border border-slate-150 rounded-3xl bg-white shadow-sm">
              <p className="text-slate-400 font-semibold">No records match your search criteria.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {departmentKeys.map((dept, groupIdx) => {
                const deptStaff = departmentsGrouped[dept] || [];
                const isOpen = !!expandedDepts[dept];
                return (
                  <div 
                    key={groupIdx} 
                    className="border border-slate-200 rounded-[24px] overflow-hidden bg-white shadow-[0_4px_25px_rgba(0,28,69,0.02)] transition-all duration-350"
                  >
                    {/* Collapsible Accordion Header Trigger - Mixed Blue & Yellow matching mockup */}
                    <button
                      onClick={() => toggleDept(dept)}
                      className={`w-full flex items-center justify-between p-5 md:p-6 text-left transition-all duration-300 bg-[#001c45] text-white shadow-md ${
                        isOpen ? "border-b border-[#001c45]/20" : ""
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full shrink-0 bg-[#f6d12e]" />
                        <h3 
                          className="font-extrabold text-sm uppercase tracking-wider text-white" 
                          style={{ fontFamily: "var(--font-ui)" }}
                        >
                          {dept}
                        </h3>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-[#f6d12e]/15 text-[#f6d12e] border border-[#f6d12e]/25">
                          {deptStaff.length} Staff
                        </span>
                        <FaChevronDown className={`text-xs text-[#f6d12e] transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`} />
                      </div>
                    </button>

                    {/* Collapsible Content - Smooth height transitions */}
                    <div 
                      className={`transition-all duration-350 ease-in-out ${
                        isOpen ? "max-h-[3000px] opacity-100 p-6 md:p-8" : "max-h-0 opacity-0 overflow-hidden"
                      }`}
                    >
                      {/* Staff List Rows (NOT cards, clean divider style) */}
                      <div className="divide-y divide-slate-100">
                        {deptStaff.map((staff, staffIdx) => (
                          <div 
                            key={staffIdx} 
                            className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-5 hover:bg-[#001c45]/[0.015] px-4 -mx-4 rounded-2xl transition-all duration-200"
                          >
                            {/* Left: Initials + details */}
                            <div className="flex items-center gap-4 min-w-0">
                              <div className="w-12 h-12 rounded-full bg-[#001c45] text-[#f6d12e] text-xs font-extrabold flex items-center justify-center shrink-0 border border-[#001c45]/15 shadow-inner">
                                {getInitials(staff.name)}
                              </div>
                              <div className="min-w-0">
                                <h4 
                                  className="text-[#001c45] font-bold text-base md:text-lg leading-snug uppercase" 
                                  style={{ fontFamily: "var(--font-collegiate)" }}
                                >
                                  {staff.name}
                                </h4>
                                <p className="text-slate-500 text-xs md:text-sm font-semibold mt-0.5">
                                  {staff.designation}
                                </p>
                              </div>
                            </div>

                            {/* Right: Qualification in a clean rounded border box */}
                            <div className="flex items-center md:justify-end">
                              <span className="inline-block font-mono text-[11px] font-semibold text-[#001c45] bg-[#f4f7fa] px-4 py-2.5 rounded-xl border border-slate-200/80 whitespace-normal break-words max-w-full md:max-w-[400px] shadow-sm">
                                {staff.qualification}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </div>
      </section>

    </main>
  );
}
