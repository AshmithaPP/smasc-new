import Image from "next/image";
import { 
  FaBullseye, 
  FaHandshake, 
  FaGraduationCap, 
  FaUserGraduate, 
  FaBuilding, 
  FaUsers, 
  FaLaptopCode, 
  FaUserTie, 
  FaCompass, 
  FaCalendarAlt, 
  FaBriefcase, 
  FaChalkboardTeacher, 
  FaFileAlt 
} from "react-icons/fa";

import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata = {
  title: "Training & Placement Cell | Sri Muthukumaran Arts and Science College (SMASC) Chennai",
  description: "Explore career opportunities, internship drives, technical skill programs, mock interviews, and alumni networks at the SMASC Training & Placement Cell.",
};

export default function PlacementPage() {
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Placement", href: "/placement" }
  ];

  const objectives = [
    {
      icon: FaBullseye,
      title: "Equip Students",
      desc: "Provide the necessary technical skills, cognitive tools, and domain knowledge to confidently match job market expectations."
    },
    {
      icon: FaHandshake,
      title: "Industry Synergy",
      desc: "Facilitate meaningful interactions, seminars, and networking sessions between students and active industry corporate partners."
    },
    {
      icon: FaGraduationCap,
      title: "Comprehensive Prep",
      desc: "Ensure student readiness for successful corporate careers through continuous soft skills training and mock assessments."
    }
  ];

  const functionsList = [
    {
      icon: FaBuilding,
      title: "Industry Collaboration",
      desc: "We establish strong long-term relationships with a wide range of industries and enterprises. The cell regularly updates its database of potential employers to dynamically match students' skills with appropriate job opportunities."
    },
    {
      icon: FaLaptopCode,
      title: "Technical Skills Enhancement",
      desc: "Conducts regular training sessions on the latest industry-specific programming languages, tools, and technical practices to keep students ahead of the technological curve."
    },
    {
      icon: FaUsers,
      title: "Soft Skills Workshops",
      desc: "Organizes interactive workshops focusing on critical interpersonal traits including professional communication, team dynamics, leadership, problem-solving, and workplace etiquette."
    },
    {
      icon: FaUserTie,
      title: "Mock Interviews & Group Discussions",
      desc: "Prepares students for real-world HR and technical interview scenarios through simulator rounds, group discussions, and feedback sessions to build self-confidence."
    },
    {
      icon: FaCompass,
      title: "Personalized Career Counseling",
      desc: "Offers one-on-one mentorship to assist students in identifying their primary strengths, areas of interest, potential career growth routes, and postgraduate higher education opportunities."
    },
    {
      icon: FaFileAlt,
      title: "Resume & Portfolio Building",
      desc: "Assists students in crafting professional resumes, portfolios, and cover letters that effectively highlight their skills, academic projects, and internship achievements."
    },
    {
      icon: FaCalendarAlt,
      title: "Recruitment drives",
      desc: "Organizes large-scale on-campus recruitment drives, inviting top recruiters from major IT, management, science, and media sectors. We also facilitate participation in off-campus pools."
    },
    {
      icon: FaBriefcase,
      title: "Internship Programs",
      desc: "Helps students secure critical internships to gain practical exposure, explore corporate environments, and potentially convert opportunities into pre-placement offers."
    },
    {
      icon: FaChalkboardTeacher,
      title: "Workshops & Expert Seminars",
      desc: "Invites senior executives and academic leaders to deliver webinars, guest lectures, and workshops outlining current industry trends, operational shifts, and future career domains."
    },
    {
      icon: FaUserGraduate,
      title: "Alumni Network & Referrals",
      desc: "Leverages our successful global alumni network to provide direct mentorship, professional guidance, industrial insights, and corporate job referral opportunities."
    }
  ];

  return (
    <main className="w-full bg-white relative overflow-hidden" style={{ fontFamily: "var(--font-sans)" }}>
      {/* ══ HERO BANNER ══ matches standard h-[60vh] for utility subpages */}
      <section className="relative h-[60vh] min-h-[400px] max-h-[600px] flex items-stretch overflow-hidden">
        <Image
          src="/images/courses/college.jpg"
          alt="Placement Banner"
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
            <h1 className="text-white text-3xl md:text-5xl lg:text-6xl font-black uppercase leading-tight tracking-tight" style={{ fontFamily: "var(--font-collegiate)" }}>
              Training & Placement
            </h1>
            <p className="text-slate-200 text-xs md:text-sm font-semibold max-w-2xl leading-relaxed">
              Empowering students to bridge the gap between academic education and global industry standards through structured recruitment drives, soft skills training, and internships.
            </p>
          </div>
        </div>
      </section>

      {/* ══ SECTION 1: OVERVIEW ══ */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Text Content */}
          <div className="lg:col-span-7 space-y-6">
            <ScrollReveal className="space-y-4">
              <span className="text-gold text-xs font-black uppercase tracking-widest block" style={{ fontFamily: "var(--font-ui)" }}>
                Overview
              </span>
              <h2 className="text-primary text-2xl md:text-4xl font-extrabold uppercase leading-tight" style={{ fontFamily: "var(--font-collegiate)" }}>
                Shaping Successful Career Trajectories
              </h2>
              <div className="h-1 w-20 bg-gold rounded-full" />
            </ScrollReveal>

            <ScrollReveal delay={150} className="space-y-4 text-slate-650 text-xs md:text-sm leading-relaxed">
              <p>
                The Training and Placement Cell at Sri Muthukumaran Arts and Science College plays a pivotal role in shaping the career trajectories of its students. Committed to providing excellent placement opportunities, the cell bridges the gap between academic knowledge and industry requirements.
              </p>
              <p>
                Through a blend of rigorous training, industry interaction, and personalized guidance, the cell strives to empower students to achieve their professional goals and contribute meaningfully to their chosen fields.
              </p>
            </ScrollReveal>
          </div>

          {/* Right Column: Image Display */}
          <div className="lg:col-span-5 relative">
            <ScrollReveal delay={200} className="relative w-full aspect-[4/3] rounded-[32px] overflow-hidden shadow-lg border border-slate-100 group">
              <Image
                src="/images/training-placementcells/training&placement.png"
                alt="Training & Placement Drive at SMASC"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ══ SECTION 2: OBJECTIVES ══ */}
      <section className="py-20 bg-primary relative overflow-hidden">
        {/* Subtle decorative background glow to make it rich */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-[120px] -mr-48 -mt-48 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-[120px] -ml-48 -mb-48 pointer-events-none" />

        <div className="max-w-[1200px] mx-auto px-6 space-y-12 relative z-10">
          <div className="text-center space-y-3">
            <ScrollReveal className="space-y-3">
              <span className="text-gold text-xs font-black uppercase tracking-widest block" style={{ fontFamily: "var(--font-ui)" }}>
                Key Focus
              </span>
              <h2 className="text-white text-2xl md:text-3xl font-extrabold uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
                Our Placement Objectives
              </h2>
              <div className="h-1 w-20 bg-gold rounded-full mx-auto" />
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {objectives.map((obj, idx) => {
              const Icon = obj.icon;
              return (
                <ScrollReveal 
                  key={idx} 
                  delay={idx * 100 + 100}
                  className="bg-white border border-slate-100/80 rounded-[28px] p-8 shadow-[0_8px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(0,28,69,0.06)] hover:border-slate-200 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="space-y-6">
                    <div className="w-12 h-12 bg-primary/5 group-hover:bg-gold text-primary group-hover:text-primary rounded-2xl flex items-center justify-center text-lg transition-all duration-300 shrink-0">
                      <Icon />
                    </div>
                    <div className="space-y-3">
                      <h3 className="text-slate-800 font-extrabold text-sm md:text-base leading-tight" style={{ fontFamily: "var(--font-ui)" }}>
                        {obj.title}
                      </h3>
                      <p className="text-slate-550 text-xs md:text-sm leading-relaxed">
                        {obj.desc}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ SECTION 3: FUNCTIONS AND ACTIVITIES ══ */}
      <section className="py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 space-y-16">
          <div className="text-center space-y-3">
            <ScrollReveal className="space-y-3">
              <span className="text-gold text-xs font-black uppercase tracking-widest block" style={{ fontFamily: "var(--font-ui)" }}>
                Structured Programs
              </span>
              <h2 className="text-primary text-2xl md:text-3xl font-extrabold uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
                Functions & Placement Activities
              </h2>
              <div className="h-1 w-20 bg-gold rounded-full mx-auto" />
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {functionsList.map((item, idx) => {
              const Icon = item.icon;
              return (
                <ScrollReveal 
                  key={idx} 
                  delay={100}
                  className="w-full"
                >
                  <div className="bg-white border border-slate-100 rounded-[28px] p-6 md:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.02)] hover:shadow-[0_16px_36px_rgba(0,28,69,0.05)] hover:border-slate-200 transition-all duration-300 flex flex-col sm:flex-row gap-6 items-start group h-full">
                    <div className="w-12 h-12 bg-primary/5 group-hover:bg-gold text-primary group-hover:text-primary rounded-2xl flex items-center justify-center text-lg transition-all duration-300 shrink-0">
                      <Icon />
                    </div>
                    <div className="space-y-3">
                      <h3 className="text-slate-800 font-extrabold text-sm md:text-base leading-tight group-hover:text-primary transition-colors duration-250" style={{ fontFamily: "var(--font-ui)" }}>
                        {item.title}
                      </h3>
                      <p className="text-slate-550 text-xs md:text-sm leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ SECTION 4: OUR RECRUITERS ══ */}
      <section className="py-20 bg-slate-50 border-t border-slate-100">
        <div className="max-w-[1200px] mx-auto px-6 space-y-12">
          <div className="text-center space-y-3">
            <ScrollReveal className="space-y-3">
              <span className="text-gold text-xs font-black uppercase tracking-widest block" style={{ fontFamily: "var(--font-ui)" }}>
                Partnerships
              </span>
              <h2 className="text-primary text-2xl md:text-3xl font-extrabold uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
                Our Recruiters & Corporate Partners
              </h2>
              <div className="h-1 w-20 bg-gold rounded-full mx-auto" />
            </ScrollReveal>
          </div>

          {/* Recruiters Collage Display */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center max-w-5xl mx-auto">
            <ScrollReveal delay={100} className="relative w-full aspect-[16/9] rounded-[24px] overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.03)] bg-white border border-slate-100 p-4">
              <div className="relative w-full h-full">
                <Image
                  src="/images/training-placementcells/R1.png"
                  alt="Recruiters List collage Part 1"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-contain"
                />
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200} className="relative w-full aspect-[16/9] rounded-[24px] overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.03)] bg-white border border-slate-100 p-4">
              <div className="relative w-full h-full">
                <Image
                  src="/images/training-placementcells/R2.png"
                  alt="Recruiters List collage Part 2"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-contain"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </main>
  );
}
