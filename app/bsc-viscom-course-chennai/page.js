import Image from "next/image";
import Link from "next/link";
import { 
  FaCheckCircle, 
  FaBookOpen, 
  FaLaptopCode, 
  FaFilm, 
  FaCamera, 
  FaPalette, 
  FaTv, 
  FaPhoneAlt 
} from "react-icons/fa";

import Breadcrumbs from "@/components/ui/Breadcrumbs";
import FAQAccordion from "@/components/ui/FAQAccordion";
import EnrollmentShortForm from "@/components/ui/EnrollmentShortForm";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

export const metadata = {
  title: "B.Sc Visual Communication (Viscom) Course in Chennai | SMASC",
  description: "Enroll in the top B.Sc Visual Communication (Viscom) course in Chennai at SMASC. Learn advertising, filmmaking, digital media, photography, and graphic design.",
};

export default function BScVisualCommunicationCoursePage() {
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "B.Sc Visual Communication", href: "/bsc-viscom-course-chennai" }
  ];

  const stats = [
    { value: 1500, suffix: "+", label: "Students" },
    { value: 25, suffix: "+", label: "Years of Experience" },
    { value: 100, suffix: "+", label: "Faculty Members" },
    { value: 14, suffix: "+", label: "Programs Offered" }
  ];

  const curriculum = [
    {
      icon: FaPalette,
      title: "First Semester",
      bullets: [
        "PART I – Language Paper I",
        "PART II – Communicative English I",
        "PART III – Introduction to Viscom",
        "PART III – Drawing (Practical)",
        "PART III – Graphic Design I (Practical)"
      ]
    },
    {
      icon: FaPalette,
      title: "Second Semester",
      bullets: [
        "PART I – Language Paper II",
        "PART II – Communicative English II",
        "PART III – Communication Skills",
        "PART III – Drawing – II (Practical)",
        "PART III – Graphic Design – II"
      ]
    },
    {
      icon: FaLaptopCode,
      title: "Third Semester",
      bullets: [
        "PART I – Language Paper III",
        "PART II – Language Through Literature I",
        "PART III – Advertising & Publication Design",
        "PART III – Communication Aesthetics",
        "PART III – Computer Graphics (Practical)"
      ]
    },
    {
      icon: FaCamera,
      title: "Fourth Semester",
      bullets: [
        "PART I – Language Paper IV",
        "PART II – Language Through Literature II",
        "PART III – Film Studies",
        "PART III – Basic Photography",
        "PART III – Practical Photography"
      ]
    },
    {
      icon: FaTv,
      title: "Fifth Semester",
      bullets: [
        "PART III – Commu. Culture and Society",
        "PART III – Television Production",
        "PART III – Web Publishing (Practical)",
        "PART III – Audio and Video Editing",
        "PART III – Advertising Photography"
      ]
    },
    {
      icon: FaFilm,
      title: "Sixth Semester",
      bullets: [
        "PART III – Visual Culture of India & TN",
        "PART III – TV Production Practice",
        "PART III – 3D Animation (Practical)",
        "PART III – Project (Media Internship)",
        "PART V – Extension Activities"
      ]
    }
  ];

  const careers = [
    {
      title: "Creative Design & Media",
      roles: ["Graphic Designer", "Video Editor", "Animator"]
    },
    {
      title: "Photography & Filmmaking",
      roles: ["Photographer", "Film Director", "Media Planner"]
    },
    {
      title: "Media & Journalism",
      roles: ["Media Planner", "Content Creator", "Copywriter"]
    },
    {
      title: "Photography & Video",
      roles: ["Photographer", "Videographer", "Photojournalist"]
    }
  ];

  const faqs = [
    {
      question: "Which is the best Viscom college in Chennai?",
      answer: "Sri Muthukumaran Arts and Science College is widely recognized as one of the best Viscom colleges in Chennai due to its academic excellence and industry-focused curriculum."
    },
    {
      question: "What is the duration of the BSc Visual Communication course?",
      answer: "The BSc Visual Communication course is a 3-year undergraduate program divided into six semesters."
    },
    {
      question: "What are the key career opportunities after Viscom?",
      answer: "Graduates can explore a wide range of career paths including Graphic Designer, Video Editor, Animator, Photographer, Film Director, Media Planner, or join leading advertising agencies and media houses."
    },
    {
      question: "How does the college provide practical training for Viscom?",
      answer: "The college emphasizes hands-on experience through photography labs, film production setups, animation suites, graphic design workshops, and industrial internships."
    },
    {
      question: "How can I apply for the BSc Visual Communication course?",
      answer: "You can apply online via the admission form link on our portal, or visit the Sri Muthukumaran Arts and Science College campus to submit your application directly."
    }
  ];

  return (
    <main className="w-full bg-white relative overflow-hidden" style={{ fontFamily: "var(--font-sans)" }}>
      {/* ══ HERO BANNER ══ matches standard h-[85vh] on other pages */}
      <section className="relative h-[85vh] min-h-[500px] max-h-[750px] flex items-stretch overflow-hidden">
        <Image
          src="/images/courses/college.jpg"
          alt="B.Sc Visual Communication Banner"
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
              B.Sc Visual Communication
            </h1>
            <p className="text-slate-200 text-xs md:text-sm font-semibold max-w-2xl leading-relaxed">
              Unlock your creative potential. Learn storytelling through photography, digital design, animation, filmmaking, and mass communication media.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link 
                href="/admission/form" 
                className="px-8 py-3.5 bg-gold hover:bg-white text-primary text-xs font-black uppercase tracking-wider rounded-xl transition-all duration-300 shadow-md"
                style={{ fontFamily: "var(--font-ui)" }}
              >
                Apply for Admission
              </Link>
              <a 
                href="#details" 
                className="px-8 py-3.5 border border-white/20 hover:border-white text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all duration-300"
                style={{ fontFamily: "var(--font-ui)" }}
              >
                Explore Course details
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ══ SECTION 1: OVERVIEW ══ */}
      <section id="details" className="py-20 md:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 space-y-6">
            <h2 className="text-primary text-2xl md:text-3xl font-extrabold uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              Viscom Course in Chennai at Sri Muthukumaran Arts and Science College
            </h2>
            <div className="h-1 w-20 bg-gold rounded-full" />
            <p className="text-slate-600 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              Choosing the right Viscom course in Chennai is the first step toward building a successful career in media, design, and communication. Sri Muthukumaran Arts and Science College stands out as one of the best Viscom colleges in Chennai, offering a comprehensive BSc Visual Communication program designed to meet industry standards.
            </p>
            <p className="text-slate-600 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              With a strong academic foundation, experienced faculty, and modern infrastructure, the college provides an ideal environment for students who aspire to excel in creative fields such as advertising, filmmaking, digital media, and graphic design.
            </p>
            <div className="pt-2">
              <Link 
                href="/admission/form" 
                className="inline-flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider hover:text-gold transition-colors duration-250 border-b-2 border-gold pb-1"
                style={{ fontFamily: "var(--font-ui)" }}
              >
                Apply Now for the Viscom Course Admission →
              </Link>
            </div>
          </div>

          {/* Key Quick Facts Sidebar */}
          <div className="lg:col-span-4 bg-slate-50 border border-slate-100 rounded-[36px] p-8 space-y-6">
            <h3 className="text-primary text-lg font-black uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              Program Overview
            </h3>
            <div className="h-0.5 bg-slate-200/60 w-full" />
            <div className="space-y-4">
              <div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider" style={{ fontFamily: "var(--font-ui)" }}>Degree Level</div>
                <div className="text-xs md:text-sm text-slate-800 font-bold">Undergraduate (UG)</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider" style={{ fontFamily: "var(--font-ui)" }}>Duration</div>
                <div className="text-xs md:text-sm text-slate-800 font-bold">3 Years (6 Semesters)</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider" style={{ fontFamily: "var(--font-ui)" }}>Available Shifts</div>
                <div className="text-xs md:text-sm text-slate-800 font-bold">Shift I (Regular)</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider" style={{ fontFamily: "var(--font-ui)" }}>Affiliation</div>
                <div className="text-xs md:text-sm text-slate-800 font-bold">University of Madras</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ SECTION 2: WHY CHOOSE ══ */}
      <section className="py-20 md:py-24 bg-slate-50/50 border-y border-slate-150/70">
        <div className="max-w-[1200px] mx-auto px-6 space-y-12">
          <div className="max-w-3xl space-y-4">
            <h2 className="text-primary text-2xl md:text-3xl font-extrabold uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              Why Choose Viscom Course in Chennai?
            </h2>
            <p className="text-slate-550 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              The demand for skilled professionals in visual storytelling is rapidly increasing. A Viscom course in Chennai opens doors to careers in media houses, advertising agencies, film production, and digital marketing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-100 rounded-[24px] p-8 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(0,28,69,0.06)] hover:border-slate-200/80 transition-all duration-300 space-y-3">
              <h4 className="text-primary text-base font-extrabold uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
                Growing Demand for Visual Communication Professionals
              </h4>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                A Viscom course in Chennai is the gateway to the creative industry, where professionals are needed for storytelling across various platforms.
              </p>
            </div>
            <div className="bg-white border border-slate-100 rounded-[24px] p-8 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(0,28,69,0.06)] hover:border-slate-200/80 transition-all duration-300 space-y-3">
              <h4 className="text-primary text-base font-extrabold uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
                Chennai as a Creative Hub
              </h4>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                Chennai is home to leading media companies, film studios, and creative agencies, making it the perfect city to pursue a BSc Visual Communication course.
              </p>
            </div>
          </div>

          <div className="pt-4 text-center">
            <Link 
              href="/admission/form" 
              className="px-8 py-3.5 bg-primary hover:bg-gold text-white hover:text-primary text-xs font-black uppercase tracking-wider rounded-xl transition-all duration-300 inline-flex items-center justify-center gap-2"
              style={{ fontFamily: "var(--font-ui)" }}
            >
              <FaPhoneAlt className="text-xs shrink-0" />
              <span>Contact our admission office today</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ══ SECTION 3: CURRICULUM GRID ══ */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="text-primary text-2xl md:text-3xl font-extrabold uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              BSc Visual Communication Course Details
            </h2>
            <div className="h-1 w-20 bg-gold rounded-full mx-auto" />
            <p className="text-slate-500 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              The BSc Visual Communication course focuses on developing creative and technical skills. Learn visual aesthetics, digital media, photography, and design.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {curriculum.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="bg-white border border-slate-100 rounded-[32px] p-8 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(0,28,69,0.07)] hover:border-slate-200/80 transition-all duration-300 group space-y-4">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-primary/5 group-hover:bg-gold text-primary group-hover:text-primary rounded-2xl flex items-center justify-center text-lg transition-all duration-300 shrink-0">
                      <Icon />
                    </div>
                    <h4 className="text-slate-800 font-bold text-sm md:text-base group-hover:text-primary transition-colors duration-250" style={{ fontFamily: "var(--font-ui)" }}>{item.title}</h4>
                  </div>
                  <ul className="space-y-2 pl-2">
                    {item.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="text-slate-550 text-xs md:text-sm flex items-start gap-2" style={{ fontFamily: "var(--font-sans)" }}>
                        <span className="text-gold mt-1.5 shrink-0 block w-1.5 h-1.5 rounded-full bg-gold" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Double Column Block for Practical Work and Internships */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-8">
            <div className="bg-slate-50 border border-slate-150/60 rounded-[36px] p-8 md:p-10 space-y-4">
              <h3 className="text-primary text-lg md:text-xl font-black uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
                Comprehensive Learning Experience
              </h3>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                The BSc Visual Communication course in Chennai at Sri Muthukumaran College focuses on developing creative and technical skills. Students gain expertise in visual aesthetics, digital media, and communication laws.
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-150/60 rounded-[36px] p-8 md:p-10 space-y-4">
              <h3 className="text-primary text-lg md:text-xl font-black uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
                Practical Training and Workshops
              </h3>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                As one of the leading Viscom colleges in Chennai, the institution emphasizes real-world exposure through photography workshops, filmmaking courses, animations labs, and live media projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══ SECTION 4: CAREERS GRID ══ */}
      <section className="py-20 md:py-24 bg-slate-50/50 border-y border-slate-150/70">
        <div className="max-w-[1200px] mx-auto px-6 space-y-12">
          <div className="max-w-3xl space-y-4">
            <h2 className="text-primary text-2xl md:text-3xl font-extrabold uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              Career Opportunities After Viscom Course
            </h2>
            <div className="h-1 w-20 bg-gold rounded-full" />
            <p className="text-slate-500 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              Graduates from top BSc Visual Communication colleges in Chennai can explore a wide range of career paths in media, advertising, film, and graphic design industries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {careers.map((career, idx) => (
              <div key={idx} className="bg-white border border-slate-100 rounded-[24px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(0,28,69,0.06)] hover:border-slate-200/80 transition-all duration-300 space-y-4">
                <h3 className="text-primary text-sm md:text-base font-black uppercase border-b border-slate-100 pb-3" style={{ fontFamily: "var(--font-collegiate)" }}>
                  {career.title}
                </h3>
                <div className="flex flex-col gap-2">
                  {career.roles.map((role, rIdx) => (
                    <div key={rIdx} className="text-slate-700 text-xs font-semibold" style={{ fontFamily: "var(--font-ui)" }}>
                      • {role}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white border border-slate-200/80 rounded-[36px] p-8 md:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
            <div className="space-y-2 text-center sm:text-left">
              <h4 className="text-primary font-bold text-base md:text-lg">Strong Placement Support</h4>
              <p className="text-slate-500 text-xs md:text-sm leading-relaxed">
                Sri Muthukumaran Arts and Science College provides strong placement support, helping students secure positions in top media companies, advertising agencies, and production houses.
              </p>
            </div>
            <Link 
              href="/admission/form" 
              className="px-8 py-3.5 bg-gold hover:bg-primary text-primary hover:text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all duration-300 shrink-0"
              style={{ fontFamily: "var(--font-ui)" }}
            >
              Apply for Viscom Now
            </Link>
          </div>
        </div>
      </section>

      {/* ══ SECTION 5: ABOUT TRUST / INSTITUTION ══ */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-primary text-2xl md:text-3xl font-extrabold uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              About Sri Muthukumaran Arts and Science College
            </h2>
            <div className="h-1 w-20 bg-gold rounded-full" />
            <p className="text-slate-650 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              Sri Muthukumaran Arts and Science College is widely recognized among the best Viscom colleges in Chennai for its academic excellence and career-focused programs. The college offers a well-structured curriculum that blends theory with practical learning, making it one of the top BSc Visual Communication colleges in Chennai.
            </p>
            <p className="text-slate-650 text-xs md:text-sm leading-relaxed animate-fade-in" style={{ fontFamily: "var(--font-sans)" }}>
              The institution provides a modern infrastructure and experienced faculty to support students in their creative journey. Students gain hands-on experience in photography, film production, animation, graphic design, and media communication.
            </p>
          </div>

          <div className="lg:col-span-5 bg-primary text-white rounded-[40px] p-8 md:p-10 space-y-8 shadow-[0_20px_50px_rgba(0,28,69,0.15)] relative overflow-hidden select-none">
            <div className="space-y-2">
              <span className="text-gold text-xs font-black uppercase tracking-widest block" style={{ fontFamily: "var(--font-ui)" }}>
                Institution
              </span>
              <h3 className="text-white text-xl md:text-2xl font-black uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
                Reimagining Education for Everyone
              </h3>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="text-gold text-2xl md:text-3xl font-black flex items-baseline">
                    <AnimatedCounter end={stat.value} duration={1.5} />
                    <span>{stat.suffix}</span>
                  </div>
                  <div className="text-white/80 text-[10px] md:text-xs font-bold uppercase tracking-wider" style={{ fontFamily: "var(--font-ui)" }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-white/60 text-[10px] leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              30+ Departments – the college provides modern infrastructure and a supportive learning environment for students pursuing the Viscom course in Chennai.
            </p>
          </div>
        </div>
      </section>

      {/* ══ SECTION 6: ADMISSION OPEN ══ */}
      <section className="py-20 md:py-24 bg-slate-50/50 border-y border-slate-150/70">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="bg-white border border-slate-200/80 rounded-[36px] p-8 md:p-12 shadow-sm flex flex-col lg:flex-row items-stretch gap-10">
            <div className="w-full lg:w-[60%] space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <h3 className="text-primary text-2xl md:text-3xl font-extrabold uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
                  BSc Visual Communication Admission Open in Chennai
                </h3>
                <p className="text-slate-550 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                  Apply now for the Viscom course in Chennai at Sri Muthukumaran Arts and Science College and build a successful career in media and communication.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-gold text-base shrink-0" />
                  <span className="text-slate-700 text-xs md:text-sm font-semibold" style={{ fontFamily: "var(--font-ui)" }}>Modern studio facilities</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-gold text-base shrink-0" />
                  <span className="text-slate-700 text-xs md:text-sm font-semibold" style={{ fontFamily: "var(--font-ui)" }}>Experienced faculty members</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-gold text-base shrink-0" />
                  <span className="text-slate-700 text-xs md:text-sm font-semibold" style={{ fontFamily: "var(--font-ui)" }}>Industry-oriented curriculum</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-gold text-base shrink-0" />
                  <span className="text-slate-700 text-xs md:text-sm font-semibold" style={{ fontFamily: "var(--font-ui)" }}>Internship and placement support</span>
                </div>
              </div>
            </div>
            
            <div className="w-full lg:w-[40%] flex flex-col justify-center items-center lg:items-stretch gap-4 shrink-0 lg:border-l lg:border-slate-100 lg:pl-10">
              <Link 
                href="/admission/form" 
                className="w-full px-8 py-4 bg-primary hover:bg-gold text-white hover:text-primary text-xs font-black uppercase tracking-wider rounded-xl transition-all duration-300 shadow-md text-center"
                style={{ fontFamily: "var(--font-ui)" }}
              >
                Apply Now for Viscom Admission
              </Link>
              <Link 
                href="/admission/form" 
                className="w-full px-8 py-4 bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-primary text-xs font-black uppercase tracking-wider rounded-xl transition-all duration-300 text-center flex items-center justify-center gap-2"
                style={{ fontFamily: "var(--font-ui)" }}
              >
                <FaPhoneAlt className="text-xs shrink-0" />
                <span>Contact admission office today</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══ COMBINED FAQ & ENROLLMENT SECTION (Mockup Replica) ══ */}
      <section className="py-10 md:py-14 px-6 bg-white border-t border-slate-100">
        <div className="max-w-[1200px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Short Form */}
          <div className="lg:col-span-5 w-full flex justify-center">
            <EnrollmentShortForm />
          </div>

          {/* Right Column: Sleek Light FAQs */}
          <div className="lg:col-span-7 w-full space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-gold">
                <FaBookOpen className="text-xs" />
                <span className="text-[10px] md:text-xs font-extrabold tracking-widest uppercase" style={{ fontFamily: "var(--font-ui)" }}>
                  OUR FAQS
                </span>
              </div>
              <h2 className="text-primary text-3xl md:text-5xl font-black uppercase tracking-tight leading-tight" style={{ fontFamily: "var(--font-collegiate)" }}>
                Explore Your <span className="text-gold">Creativity</span> And Talent With Us
              </h2>
              <p className="text-slate-550 text-xs md:text-sm leading-relaxed max-w-xl font-medium" style={{ fontFamily: "var(--font-sans)" }}>
                Got questions about our B.Sc Visual Communication program? Here are the key details to help you start your creative journey.
              </p>
            </div>
            <FAQAccordion faqs={faqs} theme="light" />
          </div>
        </div>
      </section>
    </main>
  );
}
