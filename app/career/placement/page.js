import Image from "next/image";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { FaBuilding, FaUserGraduate, FaCompass, FaCheckCircle } from "react-icons/fa";

export const metadata = {
  title: "Career Placement | Sri Muthukumaran Arts and Science College",
  description:
    "Explore campus recruitment drives, placement training programs, and career guidance cell services at Sri Muthukumaran Arts and Science College (SMASC).",
};

export default function CareerPlacementPage() {
  const placementPillars = [
    {
      title: "Campus Recruitment Drives",
      description:
        "We host annual campus recruitment drives inviting top-tier corporates, software organizations, banking institutions, and core enterprises to recruit our talented students directly from the campus.",
      image: "/images/placement/14.png",
      icon: FaBuilding,
      color: "bg-primary/5 text-primary border-primary/10 group-hover:bg-primary group-hover:text-gold group-hover:border-transparent",
      bullets: [
        "Annual job fairs & mock drives",
        "Multinational corporate recruiters",
        "On-campus & off-campus selections",
      ],
    },
    {
      title: "Placement Training Cell",
      description:
        "Our specialized placement training preparation program provides intensive coaching in aptitude tests, technical coding skills, group discussions, resume building, and professional business communication.",
      image: "/images/placement/15.png",
      icon: FaUserGraduate,
      color: "bg-primary/5 text-primary border-primary/10 group-hover:bg-primary group-hover:text-gold group-hover:border-transparent",
      bullets: [
        "Aptitude & logical reasoning drills",
        "Professional resume review workshops",
        "Mock HR and technical interviews",
      ],
    },
    {
      title: "Comprehensive Career Guidance",
      description:
        "The cell offers personalized guidance counseling programs mapping students' core competencies to future career paths, supporting higher education choices, and hosting entrepreneurship seminars.",
      image: "/images/placement/16.png",
      icon: FaCompass,
      color: "bg-primary/5 text-primary border-primary/10 group-hover:bg-primary group-hover:text-gold group-hover:border-transparent",
      bullets: [
        "Individual career roadmap sessions",
        "Webinars by industry expert alumni",
        "Entrepreneurship cell mentorship",
      ],
    },
  ];

  return (
    <main className="text-slate-800 bg-slate-50/50 min-h-screen">
      
      {/* ══ HERO SECTION ══ h-[85vh] matched to other pages */}
      <section className="relative h-[85vh] min-h-[500px] max-h-[750px] flex items-stretch overflow-hidden">
        <Image
          src="/images/careers/c1.jpg"
          alt="SMASC Career Placement Cell"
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
              { label: "Careers" },
              { label: "Career Placement" }
            ]} />
          </div>

          {/* Hero Content Bottom-Aligned */}
          <div className="w-full pb-10">
            <p className="text-gold text-xs font-extrabold tracking-widest uppercase mb-4 block" style={{ fontFamily: "var(--font-ui)" }}>
              Training & Placements
            </p>
            <h1 className="text-white text-4xl md:text-6xl font-bold mb-4 tracking-tight uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              Career Placement
            </h1>
            <p className="text-white/70 text-sm md:text-base max-w-[550px] leading-relaxed">
              Equipping our students with standard industry skills, mock training drills, and recruiting pathways to secure outstanding corporate job placements.
            </p>
          </div>
        </div>
      </section>

      {/* ══ TOP SECTION: 3-COLUMN PILLARS GRID ══ */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block text-primary text-[10px] font-extrabold tracking-widest uppercase bg-primary/5 px-3.5 py-1.5 rounded-full mb-3" style={{ fontFamily: "var(--font-ui)" }}>
              Core Pillars
            </span>
            <h2 className="text-3xl font-extrabold text-primary tracking-tight uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              Placement Success Framework
            </h2>
            <p className="text-slate-500 text-sm md:text-base leading-relaxed mt-2">
              Sri Muthukumaran Arts and Science College focuses on a structured career developmental model through dedicated drives, counseling, and mock preparations.
            </p>
          </div>

          {/* Premium 3-Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {placementPillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={index}
                  className="bg-slate-50/50 border border-slate-200/80 rounded-[32px] p-6 shadow-[0_4px_25px_rgba(0,28,69,0.01)] hover:shadow-[0_15px_35px_rgba(0,28,69,0.07)] hover:border-primary/20 hover:-translate-y-2 transition-all duration-350 flex flex-col justify-between group"
                >
                  <div className="space-y-5">
                    {/* Image Header */}
                    <div className="relative w-full h-48 rounded-[20px] overflow-hidden border border-slate-100 shadow-sm bg-slate-100">
                      <Image
                        src={pillar.image}
                        alt={pillar.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 30vw"
                        className="object-cover group-hover:scale-103 transition-transform duration-500"
                      />
                    </div>

                    {/* Icon container */}
                    <div className={`w-max p-4.5 rounded-2xl border transition-all duration-300 ${pillar.color} shadow-sm`}>
                      <Icon className="text-2xl" />
                    </div>

                    {/* Content */}
                    <div className="space-y-3">
                      <h3 
                        className="text-lg md:text-xl font-extrabold text-primary uppercase tracking-wide group-hover:text-gold transition-colors duration-300"
                        style={{ fontFamily: "var(--font-collegiate)" }}
                      >
                        {pillar.title}
                      </h3>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                  
                  {/* Bullets */}
                  <ul className="space-y-2.5 pt-6 mt-6 border-t border-slate-200/60">
                    {pillar.bullets.map((bullet, bulletIdx) => (
                      <li key={bulletIdx} className="flex items-center gap-2.5 text-slate-500 text-xs font-semibold">
                        <FaCheckCircle className="text-gold text-sm shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ LOWER SECTION: SPOTLIGHT ROW (with c1.jpg) ══ */}
      <section className="py-16 md:py-24 bg-slate-50/50 border-t border-slate-200/60">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
            
            {/* Left Side: Recruitment Description */}
            <div className="flex-1 space-y-6">
              <span className="inline-block text-primary text-[10px] font-extrabold tracking-widest uppercase bg-primary/5 px-3.5 py-1.5 rounded-full" style={{ fontFamily: "var(--font-ui)" }}>
                Recruiter Relations
              </span>
              <h3 
                className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-primary uppercase tracking-wide leading-tight"
                style={{ fontFamily: "var(--font-collegiate)" }}
              >
                Recruitment Readiness & Placement Support
              </h3>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                Our relationship officers closely liaise with corporate HR coordinators to arrange on-site placement opportunities, job fairs, and specialized seminars. We prepare graduates to fulfill technical aptitude and interview guidelines, ensuring complete corporate readiness.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-center gap-3 text-slate-700 text-xs font-extrabold uppercase tracking-wider">
                  <FaCheckCircle className="text-gold text-lg shrink-0" />
                  <span>100% Mock Preparation Support</span>
                </div>
                <div className="flex items-center gap-3 text-slate-700 text-xs font-extrabold uppercase tracking-wider">
                  <FaCheckCircle className="text-gold text-lg shrink-0" />
                  <span>Top Corporate Hiring Partners</span>
                </div>
              </div>
            </div>

            {/* Right Side: Showcase Photo Card (using c1.jpg) */}
            <div className="w-full lg:w-[46%] shrink-0">
              <div className="relative w-full aspect-[4/3] rounded-[36px] overflow-hidden border border-primary/15 shadow-[0_15px_45px_rgba(0,28,69,0.08)] group cursor-pointer bg-white p-3">
                <div className="relative w-full h-full rounded-[28px] overflow-hidden">
                  <Image
                    src="/images/careers/c1.jpg"
                    alt="SMASC Training and Recruiter Relations"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover group-hover:scale-103 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#000e23]/30 to-transparent z-10" />
                  {/* Gold inner border frame */}
                  <div className="absolute inset-4 border border-gold/20 rounded-2xl pointer-events-none z-20 group-hover:border-gold/40 transition-colors duration-300" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}
