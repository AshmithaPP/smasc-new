import Image from "next/image";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { FaUserCheck, FaFileMedical, FaExclamationTriangle } from "react-icons/fa";

export const metadata = {
  title: "Attendance Rules | Sri Muthukumaran Arts and Science College",
  description:
    "Review the academic attendance requirements, medical leave guidelines, and continuous absence rules at Sri Muthukumaran Arts and Science College (SMASC).",
};

export default function AttendancePage() {
  const rules = [
    {
      title: "Minimum Attendance Requirement",
      desc: "Students must maintain a minimum of 80% attendance in each semester to be eligible to appear for the University examinations.",
      icon: FaUserCheck,
      color: "bg-emerald-50 text-emerald-600 border-emerald-100",
    },
    {
      title: "Medical Leave Certificate",
      desc: "Absence on medical grounds must be supported by a valid medical certificate submitted to the Principal immediately upon return.",
      icon: FaFileMedical,
      color: "bg-blue-50 text-blue-600 border-blue-100",
    },
    {
      title: "Continuous Absence Rule",
      desc: "Continuous absence for 30 days without prior written permission may lead to the removal of the student's name from the college rolls.",
      icon: FaExclamationTriangle,
      color: "bg-amber-50 text-amber-600 border-amber-100",
    },
  ];

  return (
    <main className="text-slate-800 bg-slate-50/50 min-h-screen">
      
      {/* ══ HERO SECTION ══ */}
      <section className="relative h-[85vh] min-h-[500px] max-h-[750px] flex items-stretch overflow-hidden">
        <Image
          src="/images/academics/attendance-img1.jpg"
          alt="SMASC Attendance and Academic Regulations"
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "center 40%" }}
        />
        {/* Dark gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#000e23]/95 via-[#000e23]/60 to-[#000e23]/25 z-10" />

        <div className="max-w-[1200px] mx-auto px-6 w-full relative z-20 py-10 flex flex-col justify-between h-full box-border">
          {/* Breadcrumbs Top-Aligned */}
          <div className="flex justify-start w-full mb-7">
            <Breadcrumbs items={[
              { label: "Home", href: "/" },
              { label: "Academic" },
              { label: "Attendance" }
            ]} />
          </div>

          {/* Hero Content Bottom-Aligned */}
          <div className="w-full pb-10">
            <p className="text-[#f6d12e] text-xs font-extrabold tracking-widest uppercase mb-4 block" style={{ fontFamily: "var(--font-ui)" }}>
              Regulations
            </p>
            <h1 className="text-white text-4xl md:text-6xl font-bold mb-4 tracking-tight" style={{ fontFamily: "var(--font-collegiate)" }}>
              Attendance Page
            </h1>
            <p className="text-white/70 text-sm md:text-base max-w-[550px] leading-relaxed">
              Understand the institutional policies governing regular student attendance, leave procedures, and academic compliance.
            </p>
          </div>
        </div>
      </section>

      {/* ══ CONTENT SECTION ══ */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left: Rules Accordion List */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="inline-block text-[#001c45] text-[10px] font-extrabold tracking-widest uppercase bg-[#001c45]/5 px-3.5 py-1.5 rounded-full mb-3" style={{ fontFamily: "var(--font-ui)" }}>
                  Policy Guidelines
                </span>
                <h2 className="text-3xl font-extrabold text-[#001c45] tracking-tight mb-4" style={{ fontFamily: "var(--font-collegiate)" }}>
                  Attendance Rules & Regulations
                </h2>
                <p className="text-slate-500 text-sm md:text-base leading-relaxed mb-8">
                  Sri Muthukumaran Arts and Science College maintains strict attendance standards to promote discipline and support student success in university evaluation processes.
                </p>
              </div>

              {/* Rules Cards List */}
              <div className="space-y-4">
                {rules.map((rule, idx) => {
                  const Icon = rule.icon;
                  return (
                    <div 
                      key={idx}
                      className="bg-white border border-slate-200 rounded-[24px] p-6 flex gap-5 shadow-[0_4px_25px_rgba(0,28,69,0.01)] hover:shadow-[0_12px_24px_rgba(0,28,69,0.04)] hover:border-[#001c45]/20 transition-all duration-300 items-start"
                    >
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border ${rule.color}`}>
                        {Icon && <Icon style={{ fontSize: "18px" }} />}
                      </div>
                      <div>
                        <h3 
                          className="text-[#001c45] font-bold text-base md:text-lg mb-2"
                          style={{ fontFamily: "var(--font-collegiate)" }}
                        >
                          {rule.title}
                        </h3>
                        <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                          {rule.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Framed Picture of the College Image */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/3] rounded-[32px] overflow-hidden border border-slate-100 shadow-[0_15px_30px_rgba(0,28,69,0.08)]">
                <Image
                  src="/images/academics/attendance-img1.jpg"
                  alt="Students attending classes regularly"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                {/* Clean, subtle gold diagonal overlay highlight */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#f6d12e]/25 to-transparent z-15" />
              </div>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}
