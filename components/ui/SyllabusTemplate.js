import Image from "next/image";
import Link from "next/link";
import { FaChevronRight, FaFileAlt, FaBookOpen } from "react-icons/fa";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

const departmentsList = [
  { name: "Department of English", href: "/ba-english-syllabus" },
  { name: "Department of Physics", href: "/b-sc-physics-syllabus" },
  { name: "Department of Mathematics", href: "/b-sc-mathematics-syllabus" },
  { name: "Department of Computer Science", href: "/b-sc-computer-science-syllabus" },
  { name: "Department of BCA", href: "/bca-syllabus" },
  { name: "Department of Commerce (UG)", href: "/b-com-general-syllabus" },
  { name: "Department of Accounting and Finance", href: "/b-com-accounting-finance-syllabus" },
  { name: "Department of BBA", href: "/bba-syllabus" },
  { name: "Department of Commerce (PG)", href: "/m-com-syllabus" },
  { name: "Department of Tamil", href: "/ba-tamil-literature-syllabus" },
  { name: "Department of Bank Management", href: "/b-com-bank-management-syllabus" },
  { name: "Department of Corporate Secretaryship", href: "/b-com-corporate-secretaryship-syllabus" },
  { name: "Department of Computer Application", href: "/b-com-computer-applications-syllabus" },
];

export default function SyllabusTemplate({
  title,
  subtitle,
  activeDept,
  syllabusContent,
  duration = "3 Years Program"
}) {
  return (
    <main className="text-slate-800 bg-slate-50/50 min-h-screen">
      
      {/* ══ HERO SECTION ══ matches standard h-[85vh] on other pages */}
      <section className="relative h-[85vh] min-h-[500px] max-h-[750px] flex items-stretch overflow-hidden">
        <Image
          src="/images/campus/library.jpg"
          alt="SMASC Library and Syllabus Resources"
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "center 40%" }}
        />
        {/* Dark gradient overlay for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#000e23]/95 via-[#000e23]/60 to-[#000e23]/25 z-10" />

        <div className="max-w-[1240px] mx-auto px-6 w-full relative z-20 py-10 flex flex-col justify-between h-full box-border">
          {/* Breadcrumbs Top-Aligned */}
          <div className="flex justify-start w-full mb-7">
            <Breadcrumbs items={[
              { label: "Home", href: "/" },
              { label: "Department", href: "/department/courses-offered" },
              { label: "Syllabus", href: "/department/syllabus" },
              { label: title }
            ]} />
          </div>

          {/* Hero Content Bottom-Aligned */}
          <div className="w-full pb-16">
            <p className="text-[#f6d12e] text-xs font-extrabold tracking-widest uppercase mb-4 block" style={{ fontFamily: "var(--font-ui)" }}>
              Academic Resources
            </p>
            <h1 className="text-white text-5xl md:text-7xl font-bold mb-5 tracking-tight uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              {title}
            </h1>
            <p className="text-white/70 text-base md:text-lg max-w-[550px] leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              {subtitle} Syllabus Structure and Academic Resources.
            </p>
          </div>
        </div>
      </section>

      {/* ══ MAIN BODY TWO-COLUMN GRID ══ */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12 items-stretch">
            
            {/* ── LEFT COLUMN: SIDEBAR DEPARTMENTS ── */}
            <aside className="w-full lg:w-[350px] shrink-0">
              <div className="bg-white rounded-[32px] overflow-hidden shadow-[0_15px_45px_rgba(0,28,69,0.04)] border border-slate-200/80 sticky top-28">
                {/* Header now styled in brand blue */}
                <div className="p-7 bg-[#001c45] border-b border-[#f6d12e]/20 text-center">
                  <h2 className="text-[#f6d12e] text-2xl font-extrabold uppercase tracking-wider" style={{ fontFamily: "var(--font-collegiate)" }}>
                    Department
                  </h2>
                </div>
                
                <nav className="divide-y divide-slate-100 py-2">
                  {departmentsList.map((dept, index) => {
                    const isActive = dept.name === activeDept;
                    return (
                      <Link
                        key={index}
                        href={dept.href}
                        className={`flex items-center justify-between py-3.5 px-7 transition-all duration-300 text-[13px] font-bold tracking-wide group ${
                          isActive
                            ? "bg-[#001c45] text-[#f6d12e] shadow-sm rounded-lg mx-2 my-0.5"
                            : "text-slate-700 hover:text-[#001c45] hover:bg-slate-50 hover:pl-9"
                        }`}
                        style={{ fontFamily: "var(--font-ui)" }}
                      >
                        <span>{dept.name}</span>
                        <FaChevronRight className={`text-xs transition-transform duration-300 group-hover:translate-x-1 ${isActive ? "text-[#f6d12e]" : "text-slate-400"}`} />
                      </Link>
                    );
                  })}
                </nav>
              </div>
            </aside>

            {/* ── RIGHT COLUMN: SYLLABUS SEMESTER TABLES ── */}
            <article className="flex-grow space-y-12">
              
              {/* Header Info Panel */}
              <div className="bg-white rounded-[32px] p-8 md:p-10 shadow-[0_4px_30px_rgba(0,28,69,0.02)] border border-slate-200/80 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div>
                  <span className="inline-block text-[#001c45] text-[10px] font-extrabold tracking-widest uppercase bg-[#001c45]/5 px-3.5 py-1.5 rounded-full mb-3" style={{ fontFamily: "var(--font-ui)" }}>
                    Course Details
                  </span>
                  <h2 className="text-3xl md:text-4xl font-extrabold text-[#001c45] tracking-tight uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
                    {title}
                  </h2>
                  <p className="text-slate-500 text-sm mt-1.5" style={{ fontFamily: "var(--font-sans)" }}>
                    {subtitle}
                  </p>
                </div>
                <div className="flex items-center gap-3 bg-[#f6d12e]/10 border border-[#f6d12e]/30 px-5 py-3 rounded-2xl w-max">
                  <FaBookOpen className="text-[#e0bc20] text-lg" />
                  <span className="text-[#001c45] text-xs font-extrabold tracking-wider uppercase" style={{ fontFamily: "var(--font-ui)" }}>
                    {duration}
                  </span>
                </div>
              </div>

              {/* Semesters Cards Container */}
              <div className="space-y-10">
                {syllabusContent.map((sem, semIdx) => (
                  <div 
                    key={semIdx}
                    className="border border-slate-200/80 rounded-[28px] overflow-hidden hover:border-[#001c45]/20 shadow-[0_8px_30px_rgba(0,28,69,0.02)] hover:shadow-[0_15px_40px_rgba(0,28,69,0.04)] transition-all duration-350 bg-white"
                  >
                    {/* Semester Header Badge Banner */}
                    <div className="bg-gradient-to-r from-[#001C45] to-[#002d6e] px-8 py-5 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-[#f6d12e]">
                          <FaFileAlt className="text-sm" />
                        </div>
                        <h3 className="text-white text-sm font-extrabold tracking-widest uppercase" style={{ fontFamily: "var(--font-ui)" }}>
                          {sem.semester}
                        </h3>
                      </div>
                      <span className="text-white/60 text-[10px] font-bold tracking-widest uppercase" style={{ fontFamily: "var(--font-ui)" }}>
                        Syllabus Structure
                      </span>
                    </div>

                    {/* Semester Table */}
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-50 border-b border-slate-200/60">
                            <th className="px-8 py-5 text-[#001c45] text-[11px] font-extrabold tracking-widest uppercase" style={{ fontFamily: "var(--font-ui)" }}>
                              Subject Name
                            </th>
                            <th className="px-8 py-5 text-[#001c45] text-[11px] font-extrabold tracking-widest uppercase w-[180px] text-right" style={{ fontFamily: "var(--font-ui)" }}>
                              Subject Code
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {sem.subjects.map((sub, subIdx) => (
                            <tr 
                              key={subIdx} 
                              className="hover:bg-slate-50/60 transition-colors duration-200"
                            >
                              <td 
                                className="px-8 py-6 text-slate-900 text-sm font-bold uppercase leading-relaxed"
                                style={{ fontFamily: "var(--font-sans)" }}
                              >
                                {sub.name}
                              </td>
                              <td className="px-8 py-6 text-right">
                                <span className="bg-blue-50 border border-blue-100 text-[#001c45] font-black px-4 py-2 rounded-full text-xs tracking-wider text-center inline-block shadow-sm">
                                  {sub.code}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                  </div>
                ))}
              </div>

            </article>

          </div>
        </div>
      </section>

    </main>
  );
}
