"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  FaCheckCircle, 
  FaGraduationCap, 
  FaBookOpen, 
  FaBalanceScale,
  FaPhoneAlt
} from "react-icons/fa";

import Breadcrumbs from "@/components/ui/Breadcrumbs";
import FAQAccordion from "@/components/ui/FAQAccordion";
import EnrollmentShortForm from "@/components/ui/EnrollmentShortForm";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const curriculum = [
  {
    year: "Year 1",
    title: "Foundation Courses",
    subjects: [
      { name: "Financial Accounting", desc: "Fundamentals of accounting & preparation of financial statements" },
      { name: "Business Communication", desc: "Written & verbal communication & corporate correspondence" },
      { name: "Business Economics", desc: "Micro & macroeconomics & business environment analysis" },
      { name: "Principles of Management", desc: "Management functions & organizational behavior" },
      { name: "Introduction to Corporate Secretaryship", desc: "Role of company secretary & secretarial practice basics" },
      { name: "Business Mathematics & Statistics", desc: "Quantitative techniques & statistical analysis" },
    ]
  },
  {
    year: "Year 2",
    title: "Intermediate Courses",
    subjects: [
      { name: "Corporate Accounting", desc: "Company accounts & reporting & accounting standards" },
      { name: "Company Law & Secretarial Practice", desc: "Companies Act provisions & secretarial standards" },
      { name: "Corporate Governance", desc: "Governance frameworks & board & committee structures" },
      { name: "Business Law", desc: "Contract law & other laws & legal aspects of business" },
      { name: "Financial Management", desc: "Capital budgeting & structure & working capital management" },
      { name: "Human Resource Management", desc: "HR principles & practices & talent management" },
      { name: "Office Management & Business Correspondence", desc: "Office administration & business communication skills" },
    ]
  },
  {
    year: "Year 3",
    title: "Advanced Courses",
    subjects: [
      { name: "Securities Laws & Compliance", desc: "SEBI regulations & listing & disclosure norms" },
      { name: "Corporate Restructuring & Insolvency", desc: Mergers => "Mergers, acquisitions & IBC & liquidation processes" },
      { name: "Advanced Corporate Accounting", desc: "Consolidated accounts & advanced reporting" },
      { name: "Strategic Management", desc: "Corporate strategy & strategic decision making" },
      { name: "Taxation Laws and Practices", desc: "Direct & indirect taxes & GST & tax compliance" },
      { name: "Auditing and Assurance", desc: "Principles of auditing & internal control & assurance" },
      { name: "Research Methodology & Project Work", desc: "Research techniques & corporate governance project" },
    ]
  }
];

const benefits = [
  "Experienced commerce and law faculty",
  "Industry-oriented corporate secretaryship curriculum",
  "Practical training through internships and workshops",
  "Modern classrooms and academic resources",
  "Career guidance and placement support",
  "Professional skills for corporate management",
  "Exposure to compliance & governance practices"
];

const careers = [
  "Company Secretary (after CS)",
  "Assistant Company Secretary",
  "Corporate Legal Advisor",
  "Compliance Officer",
  "Corporate Governance Specialist",
  "Corporate Affairs Manager",
  "Corporate Compliance Manager",
  "Regulatory Affairs Manager",
  "Risk Management Specialist",
  "Business Development Manager",
  "Operations Manager",
  "Office Manager / Administrator",
  "SEBI / PSU Corporate Officer"
];

const faqs = [
  {
    question: "Which is the best B.Com Corporate Secretaryship college in Chennai?",
    answer: "Sri Muthukumaran Arts and Science College is recognized among the best B.Com CS colleges in Chennai for its strong corporate governance curriculum and experienced faculty."
  },
  {
    question: "What is the duration of the B.Com Corporate Secretaryship course?",
    answer: "The B.Com Corporate Secretaryship course is typically a 3-year undergraduate program divided into six semesters."
  },
  {
    question: "What subjects are taught in the B.Com Corporate Secretaryship course?",
    answer: "The curriculum covers Financial Accounting, Company Law & Secretarial Practice, Corporate Governance, Securities Laws & Compliance, Corporate Restructuring, Advanced Accounting, Auditing, and Taxation."
  },
  {
    question: "What career opportunities are available after B.Com CS?",
    answer: "Graduates can pursue careers as Company Secretaries, Compliance Officers, Corporate Legal Advisors, Corporate Managers, and Risk Specialists, or clear professional examinations like the ICSI Company Secretary exam."
  },
  {
    question: "How can I apply for B.Com Corporate Secretaryship in Chennai?",
    answer: "You can apply by filling out the online admission form on our website, submitting an enquiry via the sidebar form, or contacting our admissions office."
  }
];

const stats = [
  { value: 1500, suffix: "+", label: "Students" },
  { value: 25, suffix: "+", label: "Years of Experience" },
  { value: 100, suffix: "+", label: "Faculty Members" },
  { value: 14, suffix: "+", label: "Programs Offered" },
  { value: 30, suffix: "+", label: "Departments" }
];

export default function BComCorporateSecretaryshipPage() {
  const [activeYearTab, setActiveYearTab] = useState(0);
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "B.Com Corporate Secretaryship" }
  ];

  return (
    <main className="text-slate-800 bg-white min-h-screen">
      {/* ══ HERO BANNER ══ */}
      <section className="relative h-[85vh] min-h-[500px] max-h-[750px] flex items-stretch overflow-hidden">
        <Image
          src="/images/courses/bcom-af.png"
          alt="B.Com Corporate Secretaryship Banner"
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "center 30%" }}
        />
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#000e23]/95 via-[#000e23]/60 to-[#000e23]/25 z-10" />

        <div className="max-w-[1200px] mx-auto px-6 w-full relative z-20 py-10 flex flex-col justify-between h-full box-border">
          {/* Breadcrumbs Top-Aligned */}
          <div className="flex justify-start w-full mb-7">
            <Breadcrumbs items={breadcrumbItems} />
          </div>

          {/* Hero Content Bottom-Aligned */}
          <div className="w-full pb-16">
            <p className="text-gold text-xs font-extrabold tracking-widest uppercase mb-4 block" style={{ fontFamily: "var(--font-ui)" }}>
              Department of Commerce
            </p>
            <h1 className="text-white text-5xl md:text-7xl font-bold mb-5 tracking-tight uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              B.Com Corporate Secretaryship
            </h1>
            <p className="text-white/70 text-base md:text-lg max-w-[600px] leading-relaxed">
              Integrate corporate law, compliance, and secretarial practice with business management to build high-demand careers.
            </p>
          </div>
        </div>
      </section>

      {/* ══ SECTION 1: OVERVIEW ══ */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 space-y-10">
          <div className="space-y-6 max-w-4xl">
            <span className="inline-block text-primary text-[10px] font-extrabold tracking-widest uppercase bg-primary/5 px-3.5 py-1.5 rounded-full" style={{ fontFamily: "var(--font-ui)" }}>
              Course Overview
            </span>
            <h2 
              className="text-3xl md:text-4xl font-extrabold text-primary uppercase tracking-wide leading-tight"
              style={{ fontFamily: "var(--font-collegiate)" }}
            >
              Best B.Com Corporate Secretaryship College in Chennai - SMASC
            </h2>
            <div className="space-y-4 text-slate-650 text-sm md:text-base leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              <p>
                Choosing the best B.Com Corporate Secretaryship college in Chennai is an important step for students who want to build careers in corporate governance, company law, compliance, and corporate management. The B.Com CS course in Chennai is designed to provide students with specialized knowledge in corporate laws, secretarial practices, and business management.
              </p>
              <p>
                Sri Muthukumaran Arts and Science College, recognized among the best B.Com CS colleges in Chennai, offers a comprehensive B.Com (Corporate Secretaryship) program that prepares students for professional roles in corporate administration and governance. The course combines commerce education with legal and corporate compliance knowledge, helping students develop the skills required for modern corporate environments.
              </p>
            </div>
            <div className="pt-4">
              <Link 
                href="/admission-form"
                className="inline-block px-10 py-4 bg-primary hover:bg-gold text-white hover:text-primary text-xs font-black uppercase tracking-wider rounded-xl transition-all duration-300 shadow-md hover:shadow-lg"
                style={{ fontFamily: "var(--font-ui)" }}
              >
                Apply Now for B.Com Corporate Secretaryship Admission
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══ SECTION 2: WHY CHOOSE ══ */}
      <section className="py-20 md:py-24 bg-slate-50/50 border-y border-slate-150/70">
        <div className="max-w-[1200px] mx-auto px-6 space-y-10">
          <div className="space-y-4 max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-extrabold text-primary uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              Why Choose the Best B.Com CS College in Chennai?
            </h2>
            <p className="text-slate-550 text-sm md:text-base leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              Studying at the best B.Com Corporate Secretaryship college in Chennai helps students gain expertise in corporate law, governance, and company administration. At Sri Muthukumaran Arts and Science College, students benefit from:
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, idx) => (
              <div key={idx} className="bg-white border border-slate-100 rounded-[24px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(0,28,69,0.06)] hover:border-slate-200/80 transition-all duration-300 flex flex-col justify-between">
                <div className="space-y-4">
                  <FaCheckCircle className="text-gold text-2xl" />
                  <p className="text-slate-800 text-sm font-bold leading-snug" style={{ fontFamily: "var(--font-ui)" }}>{benefit}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <Link 
              href="/contact-us" 
              className="inline-flex items-center gap-2 text-primary hover:text-gold font-black text-xs uppercase tracking-wider transition-colors duration-250"
              style={{ fontFamily: "var(--font-ui)" }}
            >
              <FaPhoneAlt className="text-[10px]" />
              <span>Contact our admission office today</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ══ SECTION 3: COURSE DETAILS & DYNAMIC YEAR TABBED CURRICULUM ══ */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-4">
              <h2 className="text-3xl font-extrabold text-primary uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
                B.Com CS Course Details
              </h2>
              <span className="inline-block text-gold text-xs font-extrabold tracking-wider uppercase bg-primary px-4 py-1.5 rounded-full" style={{ fontFamily: "var(--font-ui)" }}>
                3-Year Degree Program
              </span>
            </div>
            <div className="lg:col-span-8">
              <p className="text-slate-650 text-sm md:text-base leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                The B.Com Corporate Secretaryship course in Chennai is typically a 3-year undergraduate program divided into six semesters. The course integrates commerce subjects with corporate law, governance, and secretarial practices, preparing students for professional corporate roles.
              </p>
            </div>
          </div>

          {/* Curriculum Years Tabs */}
          <div className="space-y-8">
            <h3 className="text-xl md:text-2xl font-bold text-primary uppercase text-center" style={{ fontFamily: "var(--font-collegiate)" }}>
              Curriculum Offered in the Best B.Com CS College in Chennai
            </h3>

            {/* Tabs Buttons */}
            <div className="flex justify-center border-b border-slate-100 pb-2">
              <div className="flex bg-slate-50 border border-slate-200/50 p-1.5 rounded-2xl gap-2">
                {curriculum.map((c, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveYearTab(i)}
                    className={`px-8 py-3.5 text-xs font-black uppercase tracking-wider rounded-xl transition-all duration-300 ${
                      activeYearTab === i 
                        ? "bg-primary text-white shadow-md"
                        : "text-slate-500 hover:bg-slate-100 hover:text-primary"
                    }`}
                    style={{ fontFamily: "var(--font-ui)" }}
                  >
                    {c.year}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Tab Panel */}
            <div className="bg-slate-50/30 rounded-[32px] border border-slate-100 p-8 md:p-10">
              <div className="mb-6 flex justify-between items-center flex-wrap gap-4">
                <h4 className="text-primary text-lg font-bold uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
                  {curriculum[activeYearTab].year} - {curriculum[activeYearTab].title}
                </h4>
                <span className="flex items-center gap-1.5 text-gold font-bold text-xs uppercase" style={{ fontFamily: "var(--font-ui)" }}>
                  <FaBalanceScale /> Core Compliance Syllabus
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {curriculum[activeYearTab].subjects.map((subj, idx) => (
                  <div key={idx} className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between">
                    <div className="space-y-2">
                      <h5 className="text-slate-800 text-sm font-extrabold" style={{ fontFamily: "var(--font-ui)" }}>{subj.name}</h5>
                      <p className="text-slate-500 text-xs leading-relaxed">{subj.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-slate-650 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
            <div className="bg-slate-50 border-l-4 border-gold p-6 rounded-r-3xl">
              <h4 className="font-extrabold text-slate-850 text-sm uppercase mb-2" style={{ fontFamily: "var(--font-ui)" }}>Practical Training and Internship</h4>
              <p>
                Many B.Com CS colleges in Chennai provide practical learning opportunities such as internship programs with corporate firms and companies, corporate governance workshops, practical training in secretarial practices, and final-year research projects focused on corporate law and compliance.
              </p>
            </div>
            <div className="bg-slate-50 border-l-4 border-gold p-6 rounded-r-3xl">
              <h4 className="font-extrabold text-slate-850 text-sm uppercase mb-2" style={{ fontFamily: "var(--font-ui)" }}>Professional Preparation</h4>
              <p>
                The curriculum is aligned with the foundation needed for Company Secretary (CS) professional examinations conducted by the Institute of Company Secretaries of India (ICSI). Guest lectures by practicing company secretaries enhance practical understanding.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══ SECTION 4: CAREER OPPORTUNITIES ══ */}
      <section className="py-20 md:py-24 bg-slate-50/50 border-y border-slate-150/70">
        <div className="max-w-[1200px] mx-auto px-6 space-y-10">
          <div className="space-y-4 max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-extrabold text-primary uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              Career Opportunities After B.Com Corporate Secretaryship in Chennai
            </h2>
            <p className="text-slate-550 text-sm md:text-base leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              Graduating from the best B.Com Corporate Secretaryship college in Chennai opens a wide range of career opportunities in corporate governance, compliance, and business management.
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {careers.map((career, idx) => (
              <div key={idx} className="bg-white border border-slate-100 rounded-[20px] p-5 text-center shadow-[0_6px_20px_rgba(0,0,0,0.02)] hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(0,28,69,0.05)] hover:border-slate-200/80 transition-all duration-300 group cursor-default">
                <span className="text-slate-700 group-hover:text-primary text-xs md:text-sm font-black uppercase transition-colors duration-250 block" style={{ fontFamily: "var(--font-ui)" }}>
                  {career}
                </span>
              </div>
            ))}
          </div>

          <div className="bg-gold/10 border border-gold/25 rounded-3xl p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1">
              <span className="text-primary text-base font-extrabold uppercase block" style={{ fontFamily: "var(--font-collegiate)" }}>
                Build your corporate career today
              </span>
              <p className="text-slate-600 text-xs md:text-sm">
                Get admissions support and secure your seat in our B.Com CS program.
              </p>
            </div>
            <Link 
              href="/admission-form" 
              className="px-8 py-3.5 bg-primary text-white hover:bg-gold hover:text-primary text-xs font-black uppercase tracking-wider rounded-xl transition-all duration-300 text-center shadow-md shrink-0"
              style={{ fontFamily: "var(--font-ui)" }}
            >
              Apply for B.Com Corporate Secretaryship now
            </Link>
          </div>
        </div>
      </section>

      {/* ══ SECTION 5: ABOUT TRUST & STATS ══ */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 space-y-12">
          <div className="space-y-6 max-w-4xl">
            <span className="inline-block text-primary text-[10px] font-extrabold tracking-widest uppercase bg-primary/5 px-3.5 py-1.5 rounded-full" style={{ fontFamily: "var(--font-ui)" }}>
              Institutional Profile
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-primary uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              About SMASC - Best B.Com CS College in Chennai
            </h2>
            <p className="text-slate-650 text-sm md:text-base leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              Sri Muthukumaran Arts and Science College was established in 2001 by the Sri Muthukumaran Educational Trust under the leadership of Thiru. A. N. Radha Krishnan. Affiliated with the University of Madras, the college is recognized as one of the best B.Com Corporate Secretaryship colleges in Chennai, offering quality undergraduate and postgraduate programs in arts, science, commerce, and management. The institution focuses on academic excellence, professional skills, and industry-oriented education to prepare students for successful careers.
            </p>
          </div>

          {/* Pillars Counters */}
          <div className="bg-primary text-white rounded-[36px] p-10 md:p-14 relative overflow-hidden shadow-md">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.02),transparent)] pointer-events-none" />
            <h4 className="text-gold text-xs font-extrabold uppercase tracking-widest text-center mb-10" style={{ fontFamily: "var(--font-ui)" }}>
              Reimagining Education for Everyone
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-center">
              {stats.map((stat, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="text-gold text-3xl md:text-4xl lg:text-5xl font-black" style={{ fontFamily: "var(--font-collegiate)" }}>
                    <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-[10px] md:text-xs text-slate-350 font-bold uppercase tracking-wider" style={{ fontFamily: "var(--font-ui)" }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-center text-xs text-slate-400 mt-10 leading-relaxed max-w-2xl mx-auto" style={{ fontFamily: "var(--font-sans)" }}>
              30+ Departments – the college provides modern infrastructure, experienced faculty, and a supportive learning environment for students pursuing the best B.Com CS course in Chennai.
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
                  B.Com Corporate Secretaryship Admission Open in Chennai
                </h3>
                <p className="text-slate-550 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                  Admissions are now open for the B.Com Corporate Secretaryship course at Sri Muthukumaran Arts and Science College, one of the best B.Com CS colleges in Chennai. Students interested in careers in corporate governance, company law, compliance, and business management are encouraged to apply.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-gold text-base shrink-0" />
                  <span className="text-slate-700 text-xs md:text-sm font-semibold" style={{ fontFamily: "var(--font-ui)" }}>Industry-oriented corporate law curriculum</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-gold text-base shrink-0" />
                  <span className="text-slate-700 text-xs md:text-sm font-semibold" style={{ fontFamily: "var(--font-ui)" }}>Experienced faculty and academic mentors</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-gold text-base shrink-0" />
                  <span className="text-slate-700 text-xs md:text-sm font-semibold" style={{ fontFamily: "var(--font-ui)" }}>Internship opportunities with corporate firms</span>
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
                Apply Now for B.Com CS Admission
              </Link>
              <Link 
                href="/contact-us" 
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

      {/* ══ COMBINED FAQ & ENROLLMENT SECTION ══ */}
      <section className="py-10 md:py-14 px-6 bg-white border-t border-slate-100">
        <div className="max-w-[1200px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Short Form */}
          <div className="lg:col-span-5 w-full flex justify-center">
            <EnrollmentShortForm defaultCourse="B.Com Corporate Secretaryship" defaultShift="Shift II" />
          </div>

          {/* Right Column: Sleek Light/Translucent FAQs */}
          <div className="lg:col-span-7 w-full space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-gold">
                <FaBookOpen className="text-xs" />
                <span className="text-[10px] md:text-xs font-extrabold tracking-widest uppercase" style={{ fontFamily: "var(--font-ui)" }}>
                  OUR FAQS
                </span>
              </div>
              <h2 className="text-primary text-3xl md:text-5xl font-black uppercase tracking-tight leading-tight" style={{ fontFamily: "var(--font-collegiate)" }}>
                FAQ – B.Com Corporate Secretaryship College in Chennai
              </h2>
              <p className="text-slate-550 text-xs md:text-sm leading-relaxed max-w-xl font-medium" style={{ fontFamily: "var(--font-sans)" }}>
                Got questions about our B.Com Corporate Secretaryship program? Here are the key details to help you start your academic journey.
              </p>
            </div>
            <FAQAccordion faqs={faqs} theme="light" />
          </div>
        </div>
      </section>
    </main>
  );
}
