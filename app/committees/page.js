import Image from "next/image";
import Link from "next/link";
import { 
  FaShieldAlt, 
  FaUserShield, 
  FaUserGraduate, 
  FaBriefcase, 
  FaHeartbeat, 
  FaComments, 
  FaGavel, 
  FaArrowRight 
} from "react-icons/fa";

import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata = {
  title: "Committees | Sri Muthukumaran Arts and Science College (SMASC) Chennai",
  description: "Explore the official committees and coordinator members at Sri Muthukumaran Arts and Science College (SMASC), including anti-ragging, student welfare, discipline, and placement cells.",
};

export default function CommitteesPage() {
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Committees", href: "/committees" }
  ];

  const committeesList = [
    {
      icon: FaShieldAlt,
      title: "Discipline Committee",
      subtitle: "Shift I Coordinators",
      members: [
        "Dr. V. Shantha",
        "Dr. P. Anbarasi",
        "Dr. K. Girija",
        "Mr. A. Aridoss",
        "Dr. A. Parameshwari",
        "Mr. V. Murugan"
      ]
    },
    {
      icon: FaUserShield,
      title: "Women's Safety Committee",
      subtitle: "Campus Safety & Representation",
      members: [
        "Dr. V. Shantha",
        "Dr. A. Parameswari",
        "Mrs. S. Sudha",
        "Mrs. S. Jamuna",
        "Mrs. A. Akila",
        "Mrs. M. Kala",
        "Ms. Monisha (Student Representative)",
        "Mrs. S. Uma Parvathy (Shift-II)",
        "Ms. C. Sasikala (Shift-II)",
        "Ms. R. Ishwarya (Student Rep - Shift-II)"
      ]
    },
    {
      icon: FaUserGraduate,
      title: "NSS (National Service Scheme)",
      subtitle: "Community Service & Extension",
      members: [
        "Mr. R. Ramesh (UNIT-I Coordinator)",
        "Mrs. B. Mohana (UNIT-II Coordinator)"
      ]
    },
    {
      icon: FaBriefcase,
      title: "Placement Officers",
      subtitle: "Training & Career Placements",
      members: [
        "Dr. N. Indrajith",
        "Mr. R. Ramprasad"
      ]
    },
    {
      icon: FaHeartbeat,
      title: "RRC (Red Ribbon Club)",
      subtitle: "Social Welfare & Health Awareness",
      members: [
        "Mrs. N. Indhumathi"
      ]
    },
    {
      icon: FaShieldAlt,
      title: "Discipline Committee (Shift-II)",
      subtitle: "Shift II Coordinators",
      members: [
        "Dr. V. Shantha",
        "Dr. N. Indrajith",
        "Mr. R. Ramprasad",
        "Dr. R. Padmavathi",
        "Mrs. V. Anitha",
        "Mr. K. Prasanna",
        "Mr. V. Murugan"
      ]
    },
    {
      icon: FaUserGraduate,
      title: "YRC (Youth Red Cross)",
      subtitle: "Youth Services & First Aid Coordination",
      members: [
        "Mrs. J. Kirubalini"
      ]
    },
    {
      icon: FaComments,
      title: "Student Counsellors",
      subtitle: "Mentorship & Academic Guidance",
      members: [
        "Dr. V. Shantha",
        "Mrs. A. Mekala",
        "Mrs. P. Anbarasi",
        "Mrs. C. Monigeetha",
        "Dr. A. Parameshwari",
        "Mr. S. Sankar",
        "Mr. J.K. Kelbet Jaba Singh",
        "Mrs. A. Akila",
        "Dr. R. Padmavathi (Shift-II)"
      ]
    },
    {
      icon: FaGavel,
      title: "Anti-Ragging Committee",
      subtitle: "Zero Tolerance Campus Compliance",
      members: [
        "Dr. V. Shantha",
        "Dr. N. Indrajith",
        "Mr. R. Ramprasad",
        "Mrs. P. Anbarasi",
        "Mrs. M.S. Sasikala",
        "Dr. K. Girija",
        "Dr. R. Rajamoorthi (Shift-II)",
        "Ms. E. Harini (Student Representative)"
      ]
    }
  ];

  return (
    <main className="w-full bg-white relative overflow-hidden" style={{ fontFamily: "var(--font-sans)" }}>
      {/* ══ HERO BANNER ══ matches standard h-[60vh] for utility subpages */}
      <section className="relative h-[60vh] min-h-[400px] max-h-[600px] flex items-stretch overflow-hidden">
        <Image
          src="/images/courses/college.jpg"
          alt="Committees Banner"
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "center 30%" }}
        />
        {/* Navy/Primary overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#000e23]/95 via-[#000e23]/60 to-[#000e23]/25 z-10" />

        {/* Floating breadcrumbs and text content */}
        <div className="max-w-[1200px] mx-auto w-full px-6 flex flex-col justify-between py-12 relative z-20">
          <div>
            <Breadcrumbs items={breadcrumbItems} />
          </div>

          <div className="space-y-6 max-w-4xl">
            <h1 className="text-white text-3xl md:text-5xl lg:text-6xl font-black uppercase leading-tight tracking-tight animate-fade-in" style={{ fontFamily: "var(--font-collegiate)" }}>
              Committees & Cells
            </h1>
            <p className="text-slate-200 text-xs md:text-sm font-semibold max-w-2xl leading-relaxed">
              Meet our active student support committees, statutory cells, service groups, and academic coordinators managing student discipline, campus safety, and welfare at SMASC.
            </p>
          </div>
        </div>
      </section>

      {/* ══ SECTION 1: INTRODUCTION ══ */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 text-center space-y-4">
          <ScrollReveal className="space-y-4">
            <span className="text-gold text-xs font-black uppercase tracking-widest block" style={{ fontFamily: "var(--font-ui)" }}>
              Administration & Safety
            </span>
            <h2 className="text-primary text-2xl md:text-4xl font-extrabold uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              Committees & Coordinator Members
            </h2>
            <div className="h-1 w-20 bg-gold rounded-full mx-auto" />
            <p className="text-slate-550 text-xs md:text-sm leading-relaxed max-w-2xl mx-auto">
              Sri Muthukumaran Arts and Science College maintains various regulatory cells and student forums to ensure academic excellence, safety, and a highly supportive learning environment.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ══ SECTION 2: COMMITTEES DIRECTORY ROWS ══ */}
      <section className="pb-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 space-y-6">
          {committeesList.map((comm, idx) => {
            const Icon = comm.icon;
            return (
              <ScrollReveal 
                key={idx} 
                delay={100}
                className="w-full"
              >
                <div className="bg-white border border-slate-100 rounded-[28px] p-6 md:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_16px_36px_rgba(0,28,69,0.05)] hover:border-slate-200/80 transition-all duration-300 flex flex-col md:flex-row md:items-center gap-6 md:gap-8 group">
                  {/* Left Column: Icon & Committee Details (1/3 width) */}
                  <div className="md:w-1/3 flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/5 group-hover:bg-gold text-primary group-hover:text-primary rounded-2xl flex items-center justify-center text-lg transition-all duration-300 shrink-0">
                      <Icon />
                    </div>
                    <div>
                      <h3 className="text-slate-800 font-extrabold text-sm md:text-base leading-tight">
                        {comm.title}
                      </h3>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1" style={{ fontFamily: "var(--font-ui)" }}>
                        {comm.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Right Column: Members Chips/Pills (2/3 width) */}
                  <div className="md:w-2/3 flex flex-wrap gap-2">
                    {comm.members.map((member, mIdx) => (
                      <span 
                        key={mIdx}
                        className="bg-gold/10 hover:bg-gold/20 text-slate-800 border border-gold rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 select-none cursor-default"
                        style={{ fontFamily: "var(--font-ui)" }}
                      >
                        {member}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>
    </main>
  );
}
