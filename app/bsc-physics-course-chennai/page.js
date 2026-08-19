import Image from "next/image";
import Link from "next/link";
import { 
  FaCheckCircle, 
  FaBookOpen, 
  FaLaptopCode, 
  FaPhoneAlt,
  FaCog,
  FaBolt,
  FaMicroscope,
  FaThermometerHalf,
  FaLightbulb,
  FaAtom,
  FaCalculator,
  FaFlask,
  FaMicrochip
} from "react-icons/fa";

import Breadcrumbs from "@/components/ui/Breadcrumbs";
import FAQAccordion from "@/components/ui/FAQAccordion";
import EnrollmentShortForm from "@/components/ui/EnrollmentShortForm";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

export const metadata = {
  title: "Best B.Sc Physics College in Chennai | SMASC",
  description: "Enroll in the premier B.Sc Physics course in Chennai at SMASC. Learn classical mechanics, electromagnetism, quantum mechanics, nuclear physics, and electronics.",
};

export default function BScPhysicsCoursePage() {
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "B.Sc Physics", href: "/bsc-physics-course-chennai" }
  ];

  const stats = [
    { value: 1500, suffix: "+", label: "Students" },
    { value: 25, suffix: "+", label: "Years of Experience" },
    { value: 100, suffix: "+", label: "Faculty Members" },
    { value: 14, suffix: "+", label: "Programs Offered" }
  ];

  const curriculum = [
    {
      icon: FaCog,
      title: "Classical Mechanics",
      bullets: [
        "Motion of objects, forces & energy",
        "Newton’s laws of motion",
        "Dynamics of particles & rigid bodies"
      ]
    },
    {
      icon: FaBolt,
      title: "Electromagnetism",
      bullets: [
        "Electricity & electric fields",
        "Magnetism & electromagnetic waves",
        "Maxwell's equations and applications"
      ]
    },
    {
      icon: FaMicroscope,
      title: "Quantum Mechanics",
      bullets: [
        "Wave-particle duality concepts",
        "Quantum states & atomic structure",
        "Schrodinger equation fundamentals"
      ]
    },
    {
      icon: FaThermometerHalf,
      title: "Thermodynamics",
      bullets: [
        "Heat, temperature & laws of thermodynamics",
        "Energy transfer & microscopic behavior",
        "Entropy and statistical mechanics basics"
      ]
    },
    {
      icon: FaLightbulb,
      title: "Optics",
      bullets: [
        "Reflection, refraction & optical instruments",
        "Wave nature of light (Interference, Diffraction)",
        "Lasers and fiber optics fundamentals"
      ]
    },
    {
      icon: FaAtom,
      title: "Nuclear Physics",
      bullets: [
        "Atomic structure & nuclear reactions",
        "Radioactivity and decay processes",
        "Fission, fusion and nuclear detectors"
      ]
    },
    {
      icon: FaCalculator,
      title: "Mathematical Physics",
      bullets: [
        "Differential equations & vector analysis",
        "Mathematical modeling of physical systems",
        "Complex variables and matrix algebra"
      ]
    },
    {
      icon: FaFlask,
      title: "Experimental Physics",
      bullets: [
        "Laboratory experiments & measurement techniques",
        "Scientific data analysis and error modeling",
        "Hands-on practical physics training"
      ]
    },
    {
      icon: FaMicrochip,
      title: "Electronics",
      bullets: [
        "Electronic circuits & semiconductor devices",
        "Basic electronic components & operational amps",
        "Digital electronics and microprocessor basics"
      ]
    }
  ];

  const careers = [
    {
      title: "Research & Development",
      roles: ["Research Scientist", "Laboratory Technician", "Quantitative Analyst"]
    },
    {
      title: "Teaching & Academic",
      roles: ["School Teacher", "College Lecturer", "Science Writer / Entrepreneur"]
    },
    {
      title: "Engineering & Tech",
      roles: ["Engineering Analyst", "Electronics Engineer", "Telecommunications Engineer"]
    },
    {
      title: "Space & Specialized",
      roles: ["Medical Physicist", "Astronomer", "Space / Materials Scientist", "Environmental Scientist"]
    }
  ];

  const faqs = [
    {
      question: "Which is the best B.Sc Physics college in Chennai?",
      answer: "Sri Muthukumaran Arts and Science College is recognized among the best B.Sc Physics colleges in Chennai due to its experienced faculty, modern laboratories, and research-focused curriculum."
    },
    {
      question: "What is the duration of the BSc physics course in Chennai?",
      answer: "The BSc Physics course in Chennai is a 3-year undergraduate program divided into six semesters."
    },
    {
      question: "What subjects are taught in the BSc physics course in Chennai?",
      answer: "The curriculum includes classical mechanics, electromagnetism, quantum mechanics, thermodynamics, optics, nuclear physics, mathematical physics, electronics, and experimental physics."
    },
    {
      question: "What career opportunities are available after BSc physics?",
      answer: "Graduates can choose from various roles including Research Scientist, Lab Technician, Engineering Analyst, Electronics/Telecom Engineer, Space Scientist, Quantitative Analyst, or pursue higher studies like MSc Physics or MSc Nuclear Physics."
    },
    {
      question: "How can I apply for the BSc physics course in Chennai?",
      answer: "You can apply online via the admission portal of the Sri Muthukumaran Arts and Science College website or visit our campus in Chennai directly to submit your application form."
    }
  ];

  return (
    <main className="w-full bg-white relative overflow-hidden" style={{ fontFamily: "var(--font-sans)" }}>
      {/* ══ HERO BANNER ══ matches standard h-[85vh] on other pages */}
      <section className="relative h-[85vh] min-h-[500px] max-h-[750px] flex items-stretch overflow-hidden">
        <Image
          src="/images/courses/college.jpg"
          alt="B.Sc Physics Banner"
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
              B.Sc Physics
            </h1>
            <p className="text-slate-200 text-xs md:text-sm font-semibold max-w-2xl leading-relaxed">
              Understand the laws of nature, scientific principles, and advanced technology. Develop experimental, analytical, and problem-solving skills inside state-of-the-art physics laboratories.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link 
                href="/admission-form" 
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
              Best B.Sc Physics College in Chennai - SMASC
            </h2>
            <div className="h-1 w-20 bg-gold rounded-full" />
            <p className="text-slate-600 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              Choosing the best B.Sc Physics college in Chennai is an important step for students who are passionate about understanding the laws of nature, scientific principles, and technological advancements. The BSc Physics course in Chennai helps students develop strong analytical, mathematical, and research skills that are valuable in science, engineering, and technology fields.
            </p>
            <p className="text-slate-600 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              Sri Muthukumaran Arts and Science College, recognized among the best B.Sc Physics colleges in Chennai, offers a comprehensive undergraduate program designed to provide strong theoretical knowledge and practical laboratory experience. The BSc physics course in Chennai combines classroom learning with experimental training to prepare students for higher studies and professional careers in science and technology.
            </p>
            <div className="pt-2">
              <Link 
                href="/admission-form" 
                className="inline-flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider hover:text-gold transition-colors duration-250 border-b-2 border-gold pb-1"
                style={{ fontFamily: "var(--font-ui)" }}
              >
                Apply Now for BSc Physics Admission →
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
              Why Choose the Best B.Sc Physics College in Chennai?
            </h2>
            <p className="text-slate-555 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              Studying in one of the best B.Sc Physics colleges in Chennai helps students gain deep knowledge of physical sciences and develop strong problem-solving skills. At Sri Muthukumaran Arts and Science College, students benefit from:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Experienced and qualified faculty members",
              "Modern physics laboratories and equipment",
              "Research-oriented curriculum",
              "Practical experiments and projects",
              "Preparation for higher studies and scientific careers",
              "Strong foundation in theoretical concepts",
              "Analytical & problem-solving development"
            ].map((benefit, idx) => (
              <div key={idx} className="bg-white border border-slate-100 rounded-[24px] p-6 flex items-start gap-4 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(0,28,69,0.06)] hover:border-slate-200/80 transition-all duration-300">
                <FaCheckCircle className="text-gold text-lg shrink-0 mt-1" />
                <span className="text-slate-700 text-xs md:text-sm font-semibold leading-relaxed" style={{ fontFamily: "var(--font-ui)" }}>
                  {benefit}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-4 text-center">
            <Link 
              href="/admission-form" 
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
              Curriculum Offered by the Best B.Sc Physics College in Chennai
            </h2>
            <div className="h-1 w-20 bg-gold rounded-full mx-auto" />
            <p className="text-slate-500 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              The BSc physics course in Chennai includes fundamental and advanced topics in physics that help students understand the principles governing the universe.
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
                Internship and Project Work
              </h3>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                Many best B.Sc Physics colleges in Chennai include practical learning through research projects, laboratory experiments, and internship opportunities. These activities help students gain hands-on experience in scientific research.
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-150/60 rounded-[36px] p-8 md:p-10 space-y-4">
              <h3 className="text-primary text-lg md:text-xl font-black uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
                Practical Learning Approach
              </h3>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                Regular lab sessions, experimental projects, and data analysis tasks ensure students gain proficiency in experimental techniques and scientific inquiry.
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
              Career Opportunities After BSc Physics Course
            </h2>
            <div className="h-1 w-20 bg-gold rounded-full" />
            <p className="text-slate-500 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              Graduating from the best B.Sc Physics college in Chennai opens many career opportunities across science, technology, research, and education sectors.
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
              <h4 className="text-primary font-bold text-base md:text-lg">Want to explore higher studies?</h4>
              <p className="text-slate-550 text-xs md:text-sm leading-relaxed">
                Students can also pursue higher studies such as MSc Physics, MSc Astrophysics, MSc Nuclear Physics, or PhD for advanced research careers.
              </p>
            </div>
            <Link 
              href="/admission-form" 
              className="px-8 py-3.5 bg-gold hover:bg-primary text-primary hover:text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all duration-300 shrink-0"
              style={{ fontFamily: "var(--font-ui)" }}
            >
              Apply for BSc Physics Now
            </Link>
          </div>
        </div>
      </section>

      {/* ══ SECTION 5: ABOUT TRUST / INSTITUTION ══ */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-primary text-2xl md:text-3xl font-extrabold uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              About SMASC - Best B.Sc Physics College in Chennai
            </h2>
            <div className="h-1 w-20 bg-gold rounded-full" />
            <p className="text-slate-650 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              Sri Muthukumaran Arts and Science College was established in 2001 by the Sri Muthukumaran Educational Trust under the leadership of Thiru. A. N. Radha Krishnan. Affiliated with the University of Madras, the college is recognized as one of the best B.Sc Physics colleges in Chennai, offering quality undergraduate and postgraduate programs in Arts, Science, Commerce, and Management. The institution focuses on academic excellence, research-oriented learning, and value-based education to help students achieve successful careers.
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
              30+ Departments – the college provides modern laboratories, experienced faculty, and a supportive academic environment for students pursuing the BSc physics course in Chennai.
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
                  BSc Physics Admission Open in Chennai
                </h3>
                <p className="text-slate-550 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                  Admissions are now open for the BSc physics course in Chennai at Sri Muthukumaran Arts and Science College, one of the best B.Sc Physics colleges in Chennai. Students interested in science, research, technology, and engineering careers are encouraged to apply.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-gold text-base shrink-0" />
                  <span className="text-slate-700 text-xs md:text-sm font-semibold" style={{ fontFamily: "var(--font-ui)" }}>Modern physics laboratories</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-gold text-base shrink-0" />
                  <span className="text-slate-700 text-xs md:text-sm font-semibold" style={{ fontFamily: "var(--font-ui)" }}>Experienced faculty members</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-gold text-base shrink-0" />
                  <span className="text-slate-700 text-xs md:text-sm font-semibold" style={{ fontFamily: "var(--font-ui)" }}>Research-oriented curriculum</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-gold text-base shrink-0" />
                  <span className="text-slate-700 text-xs md:text-sm font-semibold" style={{ fontFamily: "var(--font-ui)" }}>Career guidance and placement support</span>
                </div>
              </div>
            </div>
            
            <div className="w-full lg:w-[40%] flex flex-col justify-center items-center lg:items-stretch gap-4 shrink-0 lg:border-l lg:border-slate-100 lg:pl-10">
              <Link 
                href="/admission-form" 
                className="w-full px-8 py-4 bg-primary hover:bg-gold text-white hover:text-primary text-xs font-black uppercase tracking-wider rounded-xl transition-all duration-300 shadow-md text-center"
                style={{ fontFamily: "var(--font-ui)" }}
              >
                Apply Now for BSc Physics Admission
              </Link>
              <Link 
                href="/admission-form" 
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
                Got questions about our B.Sc Physics program? Here are the key details to help you start your scientific journey.
              </p>
            </div>
            <FAQAccordion faqs={faqs} theme="light" />
          </div>
        </div>
      </section>
    </main>
  );
}
