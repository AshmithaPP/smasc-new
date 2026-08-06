"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { facultyData } from "@/data/faculty";

export default function FacultyPageTemplate({ type, title, subtitle }) {
  const staffList = facultyData[type] || [];
  
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedDept, setExpandedDept] = useState(null);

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

  // Auto-expand first department if user searches and list changes
  useEffect(() => {
    if (departmentKeys.length > 0 && (expandedDept === null || !departmentKeys.includes(expandedDept))) {
      setExpandedDept(departmentKeys[0]);
    }
  }, [searchQuery, departmentKeys, expandedDept]);

  const toggleDept = (dept) => {
    setExpandedDept(expandedDept === dept ? null : dept);
  };

  return (
    <main className="text-slate-800 bg-white min-h-screen">
      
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
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          
          {/* Title Area */}
          <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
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
                className="w-full pl-10 pr-10 py-3 border border-slate-200 rounded-[20px] text-sm focus:outline-none focus:border-[#001c45] focus:ring-1 focus:ring-[#001c45]/20 shadow-[0_4px_15px_rgba(0,28,69,0.01)] transition-all duration-300"
              />
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
                🔍
              </span>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 font-extrabold text-[10px] flex items-center justify-center transition-colors"
                  title="Clear search"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* ══ RESPONSIVE DISPLAY ══ */}
          {filteredStaff.length === 0 ? (
            <div className="text-center py-20 border border-slate-100 rounded-3xl bg-slate-50/50">
              <p className="text-slate-400 font-semibold">No records match your search criteria.</p>
            </div>
          ) : (
            <>
              {/* 1. Desktop Table View */}
              <div className="hidden md:block overflow-hidden bg-white border border-slate-200/60 rounded-[24px] shadow-[0_15px_30px_rgba(0,28,69,0.02)]">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#001c45] text-[#f6d12e] border-b-4 border-[#f6d12e]" style={{ fontFamily: "var(--font-ui)" }}>
                      <th className="py-5 px-6 font-extrabold text-xs uppercase tracking-wider rounded-tl-[24px] w-[8%] text-center">S.No</th>
                      <th className="py-5 px-6 font-extrabold text-xs uppercase tracking-wider w-[27%]">Staff Name</th>
                      <th className="py-5 px-6 font-extrabold text-xs uppercase tracking-wider w-[25%]">Designation</th>
                      <th className="py-5 px-6 font-extrabold text-xs uppercase tracking-wider w-[23%]">Qualification</th>
                      <th className="py-5 px-6 font-extrabold text-xs uppercase tracking-wider rounded-tr-[24px] w-[17%]">Department / Section</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {filteredStaff.map((staff, idx) => (
                      <tr 
                        key={idx} 
                        className="odd:bg-[#001c45]/[0.05] even:bg-[#f6d12e]/[0.12] hover:bg-[#001c45]/10 hover:even:bg-[#f6d12e]/20 transition-all duration-200 group"
                      >
                        <td className="py-5 px-6 font-bold text-[#001c45]/60 text-center border-l-4 border-l-transparent group-hover:border-l-[#f6d12e] transition-all duration-200">{idx + 1}</td>
                        <td className="py-5 px-6 font-bold text-[#001c45] group-hover:text-[#001c45]/90">{staff.name}</td>
                        <td className="py-5 px-6 text-slate-600 font-medium">{staff.designation}</td>
                        <td className="py-5 px-6">
                          <span className="inline-block font-mono text-[11px] font-semibold text-[#001c45] bg-[#001c45]/5 px-2.5 py-1 rounded-md border border-[#001c45]/10 whitespace-normal break-words max-w-[260px]">
                            {staff.qualification}
                          </span>
                        </td>
                        <td className="py-5 px-6 text-[#001c45]/85 font-semibold">{staff.department || "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* 2. Mobile Grouped Accordion View (Saves scroll height for 60+ records) */}
              <div className="md:hidden space-y-4">
                {departmentKeys.map((dept, groupIdx) => {
                  const deptStaff = departmentsGrouped[dept] || [];
                  const isOpen = expandedDept === dept;

                  return (
                    <div 
                      key={groupIdx} 
                      className="border border-slate-150 rounded-2xl overflow-hidden bg-white shadow-[0_4px_12px_rgba(0,28,69,0.01)]"
                    >
                      {/* Accordion Header Trigger */}
                      <button
                        onClick={() => toggleDept(dept)}
                        className="w-full flex items-center justify-between p-5 text-left bg-slate-50 border-b border-slate-100 focus:outline-none transition-colors duration-200"
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#f6d12e] border border-[#001c45]/20 shrink-0" />
                          <h3 className="font-extrabold text-[#001c45] text-sm uppercase tracking-wider" style={{ fontFamily: "var(--font-ui)" }}>
                            {dept}
                          </h3>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-extrabold text-slate-400 bg-slate-200/50 px-2 py-0.5 rounded-md">
                            {deptStaff.length} Staff
                          </span>
                          <span className={`text-[#001c45] font-extrabold text-[10px] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
                            ▼
                          </span>
                        </div>
                      </button>

                      {/* Accordion Expandable Content */}
                      <div 
                        className={`transition-all duration-300 ease-in-out ${
                          isOpen ? "max-h-[2000px] opacity-100 p-5" : "max-h-0 opacity-0 overflow-hidden"
                        }`}
                      >
                        <div className="space-y-5">
                          {deptStaff.map((staff, staffIdx) => (
                            <div 
                              key={staffIdx} 
                              className="pb-4 border-b border-slate-100 last:border-0 last:pb-0"
                            >
                              <div className="flex flex-col gap-2">
                                <div>
                                  <h4 className="text-[#001c45] text-[15px] font-bold leading-tight" style={{ fontFamily: "var(--font-collegiate)" }}>
                                    {staff.name}
                                  </h4>
                                  <p className="text-slate-500 font-semibold text-xs mt-0.5">
                                    {staff.designation}
                                  </p>
                                </div>
                                
                                <div>
                                  <span className="block text-[8px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                                    Qualification
                                  </span>
                                  <span className="inline-block font-mono text-[11px] font-semibold text-[#001c45] bg-[#001c45]/5 px-2 py-0.5 rounded border border-[#001c45]/10 whitespace-normal break-words">
                                    {staff.qualification}
                                  </span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

        </div>
      </section>

    </main>
  );
}
