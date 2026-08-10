import Image from "next/image";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { FaUserCheck, FaChalkboardTeacher, FaBookOpen } from "react-icons/fa";

export const metadata = {
  title: "Career Guidance | Sri Muthukumaran Arts and Science College",
  description:
    "Learn about our comprehensive Career Guidance Programme helping students plan higher studies and explore professional pathways at Sri Muthukumaran Arts and Science College (SMASC).",
};

export default function CareerGuidancePage() {
  const guidanceFeatures = [
    {
      title: "Counseling Sessions",
      desc: "One-on-one personal guidance counseling sessions with professional mentors to map academic credentials to matching career pathways.",
      icon: FaUserCheck,
      color: "from-blue-50 to-indigo-50/20 text-blue-700 border-blue-100/50 group-hover:bg-[#001c45] group-hover:text-[#f6d12e] group-hover:border-transparent",
    },
    {
      title: "Academic Workshops",
      desc: "Regular workshops, seminars, and training modules focusing on soft skills development, public speaking, and aptitude test drills.",
      icon: FaChalkboardTeacher,
      color: "from-amber-50 to-orange-50/20 text-amber-700 border-amber-100/50 group-hover:bg-[#001c45] group-hover:text-[#f6d12e] group-hover:border-transparent",
    },
    {
      title: "Informational Resources",
      desc: "Access to university study guides, professional exam catalogs, scholarship directories, and entrepreneurship development logs.",
      icon: FaBookOpen,
      color: "from-emerald-50 to-teal-50/20 text-emerald-700 border-emerald-100/50 group-hover:bg-[#001c45] group-hover:text-[#f6d12e] group-hover:border-transparent",
    },
  ];

  return (
    <main className="text-slate-800 bg-slate-50/50 min-h-screen">
      
      {/* ══ HERO SECTION ══ h-[85vh] matched to other pages */}
      <section className="relative h-[85vh] min-h-[500px] max-h-[750px] flex items-stretch overflow-hidden">
        <Image
          src="/images/careers/c1.jpg"
          alt="SMASC Career Guidance Programme"
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "center 30%" }}
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#000e23]/95 via-[#000e23]/60 to-[#000e23]/25 z-10" />

        <div className="max-w-[1200px] mx-auto px-6 w-full relative z-20 py-10 flex flex-col justify-between h-full box-border">
          {/* Breadcrumbs Top-Aligned */}
          <div className="flex justify-start w-full mb-7">
            <Breadcrumbs items={[
              { label: "Home", href: "/" },
              { label: "Careers", href: "/career/placement" },
              { label: "Career Guidance" }
            ]} />
          </div>

          {/* Hero Content Bottom-Aligned */}
          <div className="w-full pb-10">
            <p className="text-[#f6d12e] text-xs font-extrabold tracking-widest uppercase mb-4 block" style={{ fontFamily: "var(--font-ui)" }}>
              Student Roadmap Support
            </p>
            <h1 className="text-white text-4xl md:text-6xl font-bold mb-4 tracking-tight uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              Career Guidance
            </h1>
            <p className="text-white/70 text-sm md:text-base max-w-[550px] leading-relaxed">
              Guiding students through personal counseling sessions, informative workshops, and resources to prepare them for higher studies and global career scopes.
            </p>
          </div>
        </div>
      </section>

      {/* ══ TOP SECTION: SPOTLIGHT ROW (with c2.png) ══ */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
            
            {/* Left Side: Program Content */}
            <div className="flex-1 space-y-6">
              <span className="inline-block text-[#001c45] text-[10px] font-extrabold tracking-widest uppercase bg-[#001c45]/5 px-3.5 py-1.5 rounded-full" style={{ fontFamily: "var(--font-ui)" }}>
                Guidance Program
              </span>
              <h2 
                className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-[#001c45] uppercase tracking-wide leading-tight"
                style={{ fontFamily: "var(--font-collegiate)" }}
              >
                Comprehensive Career Guidance Programme
              </h2>
              
              {/* Premium Quote-style main text container */}
              <div className="bg-slate-50 border-l-4 border-[#f6d12e] p-6 rounded-r-[24px] shadow-[0_4px_25px_rgba(0,28,69,0.01)]">
                <p className="text-slate-700 text-sm md:text-base leading-relaxed font-semibold italic">
                  The college offers a comprehensive Career Guidance Programme to assist students in planning their higher studies and exploring various career opportunities. This program includes counseling sessions, workshops, and informational resources to help students make informed decisions about their academic and professional futures.
                </p>
              </div>

              <p className="text-slate-500 text-sm leading-relaxed">
                By integrating regular guest lectures, university directory access, and entrepreneurship counseling pathways, SMASC helps graduates configure clear academic roadmaps.
              </p>
            </div>

            {/* Right Side: Showcase Photo Card (using c2.png) */}
            <div className="w-full lg:w-[46%] shrink-0">
              <div className="relative w-full aspect-[4/3] rounded-[36px] overflow-hidden border border-[#001c45]/15 shadow-[0_15px_45px_rgba(0,28,69,0.08)] group cursor-pointer bg-white p-3">
                <div className="relative w-full h-full rounded-[28px] overflow-hidden">
                  <Image
                    src="/images/careers/c2.png"
                    alt="SMASC Career Guidance Resources"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover group-hover:scale-103 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#000e23]/30 to-transparent z-10" />
                  {/* Gold inner border frame */}
                  <div className="absolute inset-4 border border-[#f6d12e]/20 rounded-2xl pointer-events-none z-20 group-hover:border-[#f6d12e]/40 transition-colors duration-300" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ══ LOWER SECTION: 3-COLUMN FEATURES GRID ══ */}
      <section className="py-16 md:py-24 bg-slate-50/50 border-t border-slate-200/60">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="inline-block text-[#001c45] text-[10px] font-extrabold tracking-widest uppercase bg-[#001c45]/5 px-3.5 py-1.5 rounded-full mb-3" style={{ fontFamily: "var(--font-ui)" }}>
              Core Features
            </span>
            <h2 className="text-3xl font-extrabold text-[#001c45] tracking-tight uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              How We Guide You
            </h2>
            <p className="text-slate-500 text-sm md:text-base leading-relaxed mt-2">
              Our career counseling cell works closely with students to configure clear plans for higher studies and corporate entries.
            </p>
          </div>

          {/* 3-Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {guidanceFeatures.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={idx}
                  className="bg-white border border-slate-200/80 rounded-[32px] p-8 shadow-[0_4px_25px_rgba(0,28,69,0.01)] hover:shadow-[0_15px_35px_rgba(0,28,69,0.07)] hover:border-[#001c45]/20 hover:-translate-y-1.5 transition-all duration-350 flex flex-col gap-5 group"
                >
                  {/* Icon container */}
                  <div className={`w-max p-4.5 rounded-2xl border transition-all duration-300 ${feat.color} shadow-sm`}>
                    <Icon className="text-2xl" />
                  </div>

                  {/* Text details */}
                  <div className="space-y-2">
                    <h3 
                      className="text-lg md:text-xl font-extrabold text-[#001c45] uppercase tracking-wide group-hover:text-[#f6d12e] transition-colors duration-300"
                      style={{ fontFamily: "var(--font-collegiate)" }}
                    >
                      {feat.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </main>
  );
}
