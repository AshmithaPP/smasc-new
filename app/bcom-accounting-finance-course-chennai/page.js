import Image from "next/image";
import Link from "next/link";
import { 
  FaCheckCircle, 
  FaBookOpen, 
  FaLaptopCode, 
  FaPhoneAlt,
  FaChartBar,
  FaCoins,
  FaCalculator,
  FaBalanceScale,
  FaChartLine,
  FaSearch,
  FaSlidersH,
  FaBriefcase
} from "react-icons/fa";

import Breadcrumbs from "@/components/ui/Breadcrumbs";
import FAQAccordion from "@/components/ui/FAQAccordion";
import EnrollmentShortForm from "@/components/ui/EnrollmentShortForm";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

export const metadata = {
  title: "B.Com Accounting & Finance Course in Chennai | SMASC",
  description: "Enroll in the premier B.Com Accounting & Finance course in Chennai at SMASC. Learn financial management, direct & indirect taxation, corporate accounting, auditing, and company laws.",
};

export default function BComAccountingFinanceCoursePage() {
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "B.Com Accounting & Finance", href: "/bcom-accounting-finance-course-chennai" }
  ];

  const stats = [
    { value: 1500, suffix: "+", label: "Students" },
    { value: 25, suffix: "+", label: "Years of Experience" },
    { value: 100, suffix: "+", label: "Faculty Members" },
    { value: 14, suffix: "+", label: "Programs Offered" }
  ];

  const curriculum = [
    {
      icon: FaChartBar,
      title: "Accounting Subjects",
      bullets: [
        "Financial Accounting principles",
        "Management Accounting",
        "Corporate & Cost Accounting"
      ]
    },
    {
      icon: FaCoins,
      title: "Finance Subjects",
      bullets: [
        "Financial Management",
        "Investment Analysis",
        "International & Corporate Finance"
      ]
    },
    {
      icon: FaCalculator,
      title: "Taxation Studies",
      bullets: [
        "Direct & Indirect Taxation laws",
        "Goods & Services Tax (GST) systems",
        "Tax planning and filing audits"
      ]
    },
    {
      icon: FaBalanceScale,
      title: "Business & Corporate Laws",
      bullets: [
        "Business Law core elements",
        "Company Law and compliance frameworks",
        "Corporate governance policies"
      ]
    },
    {
      icon: FaChartLine,
      title: "Economics",
      bullets: [
        "Microeconomics principles",
        "Macroeconomics policies",
        "Managerial Economics systems"
      ]
    },
    {
      icon: FaSearch,
      title: "Auditing",
      bullets: [
        "Principles of Auditing",
        "Practice of Auditing & control protocols",
        "Vouching, verification, and audit reports"
      ]
    },
    {
      icon: FaSlidersH,
      title: "Commerce Subjects",
      bullets: [
        "Business Mathematics & Statistics",
        "Information Technology in Accounting",
        "Financial Markets & Institutions structures"
      ]
    },
    {
      icon: FaBriefcase,
      title: "Practical Training",
      bullets: [
        "Internships with finance and accounting firms",
        "Final-year project research and analysis",
        "Practical financial analysis assignments"
      ]
    },
    {
      icon: FaBookOpen,
      title: "Professional Preparation",
      bullets: [
        "Foundation guidance for CA / CMA / CFA",
        "Industry-oriented computational accounting training",
        "Tally & advanced spreadsheet training"
      ]
    }
  ];

  const careers = [
    {
      title: "Accounting Careers",
      roles: ["Chartered Accountant (CA)", "Cost / Management Accountant", "Tax Consultant", "Freelance Accountant"]
    },
    {
      title: "Finance Careers",
      roles: ["Financial Analyst", "Investment Banker", "Financial Planner", "Portfolio Manager"]
    },
    {
      title: "Corporate Careers",
      roles: ["Corporate Treasurer", "Internal Auditor", "Risk Manager", "Compliance Officer"]
    },
    {
      title: "Banking & Government",
      roles: ["Credit Analyst", "Loan / Wealth Manager", "Accounts Officer", "Financial Advisor"]
    }
  ];

  const faqs = [
    {
      question: "Which are the best B.Com Accounting and Finance colleges in Chennai?",
      answer: "Sri Muthukumaran Arts and Science College is recognized among the best B.Com Accounting and Finance colleges in Chennai due to its strong curriculum, experienced faculty, and practical training opportunities."
    },
    {
      question: "What is the duration of the B.Com Accounting and Finance course?",
      answer: "The B.Com Accounting and Finance course is a 3-year undergraduate program divided into six semesters."
    },
    {
      question: "What subjects are taught in B.Com Accounting and Finance colleges in Chennai?",
      answer: "The curriculum includes financial accounting, cost accounting, corporate accounting, management accounting, financial management, direct and indirect taxation, company law, and auditing."
    },
    {
      question: "What career opportunities are available after B.Com Accounting and Finance?",
      answer: "Graduates can explore diverse career paths such as Accountants, Financial Analysts, Investment Bankers, Corporate Treasurers, Auditors, Wealth Managers, or pursue professional certifications like CA, CMA, or CFA."
    },
    {
      question: "How can I apply to the best B.Com Accounting and Finance colleges in Chennai?",
      answer: "You can apply online via the admission form link on our portal, or visit the Sri Muthukumaran Arts and Science College campus directly to submit your application."
    }
  ];

  return (
    <main className="w-full bg-white relative overflow-hidden" style={{ fontFamily: "var(--font-sans)" }}>
      {/* ══ HERO BANNER ══ matches standard h-[85vh] on other pages */}
      <section className="relative h-[85vh] min-h-[500px] max-h-[750px] flex items-stretch overflow-hidden">
        <Image
          src="/images/courses/college.jpg"
          alt="B.Com Accounting & Finance Banner"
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
              B.Com Accounting & Finance
            </h1>
            <p className="text-slate-200 text-xs md:text-sm font-semibold max-w-2xl leading-relaxed">
              Master the principles of financial management, corporate accounting, direct & indirect taxation, auditing procedures, and computational accounting software.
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
              Best B.Com Accounting and Finance College in Chennai
            </h2>
            <div className="h-1 w-20 bg-gold rounded-full" />
            <p className="text-slate-650 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              Choosing the best B.Com Accounting and Finance colleges in Chennai is important for students who want to build strong careers in accounting, finance, banking, and corporate sectors. The B.Com Accounting and Finance course provides students with a solid understanding of financial management, taxation, auditing, and business laws.
            </p>
            <p className="text-slate-650 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              Sri Muthukumaran Arts and Science College, recognized among the best B.Com Accounting and Finance colleges in Chennai, offers a comprehensive undergraduate program designed to equip students with strong financial knowledge and practical accounting skills. The program combines theoretical concepts with practical training, preparing students for professional careers and higher studies in commerce and finance.
            </p>
            <div className="pt-2">
              <Link 
                href="/admission-form" 
                className="inline-flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider hover:text-gold transition-colors duration-250 border-b-2 border-gold pb-1"
                style={{ fontFamily: "var(--font-ui)" }}
              >
                Apply Now for B.Com Accounting & Finance Admission →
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
              Why Choose the Best B.Com Accounting and Finance Colleges in Chennai?
            </h2>
            <p className="text-slate-555 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              Studying in one of the best B.Com Accounting and Finance colleges in Chennai helps students develop expertise in financial analysis, accounting practices, and business management. At Sri Muthukumaran Arts and Science College, students benefit from:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Industry-focused accounting and finance curriculum",
              "Experienced faculty members",
              "Modern learning facilities",
              "Internship and project opportunities",
              "Preparation for professional courses (CA, CMA, CFA)",
              "Skill development for corporate roles",
              "Strong foundation in finance and accounting"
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
              B.Com Accounting & Finance Course Details in Chennai
            </h2>
            <div className="h-1 w-20 bg-gold rounded-full mx-auto" />
            <p className="text-slate-500 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              The curriculum offered by the best B.Com Accounting and Finance colleges in Chennai combines theoretical knowledge and practical training to prepare students for corporate roles.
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
                Duration of B.Com Accounting & Finance
              </h3>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                The B.Com Accounting and Finance course is typically a 3-year undergraduate program divided into six semesters. The program focuses on financial accounting, taxation, corporate finance, and business management.
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-150/60 rounded-[36px] p-8 md:p-10 space-y-4">
              <h3 className="text-primary text-lg md:text-xl font-black uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
                Practical Finance Training
              </h3>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                Regular computational accounting sessions, tax return filing projects, auditing simulation modules, and financial modeling tasks ensure students gain practical experience matching current corporate requirements.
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
              Career Opportunities After B.Com Accounting and Finance
            </h2>
            <div className="h-1 w-20 bg-gold rounded-full" />
            <p className="text-slate-500 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              Graduating from the best B.Com Accounting and Finance colleges in Chennai opens many career opportunities across science, tech, finance, and banking sectors.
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
                Graduates can also pursue higher studies such as M.Com, MBA (Finance), CFA, CMA, or CPA for advanced career opportunities.
              </p>
            </div>
            <Link 
              href="/admission-form" 
              className="px-8 py-3.5 bg-gold hover:bg-primary text-primary hover:text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all duration-300 shrink-0"
              style={{ fontFamily: "var(--font-ui)" }}
            >
              Apply for B.Com A&F Now
            </Link>
          </div>
        </div>
      </section>

      {/* ══ SECTION 5: ABOUT TRUST / INSTITUTION ══ */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-primary text-2xl md:text-3xl font-extrabold uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              About SMASC - Best B.Com Accounting & Finance College
            </h2>
            <div className="h-1 w-20 bg-gold rounded-full" />
            <p className="text-slate-650 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              Sri Muthukumaran Arts and Science College was established in 2001 by the Sri Muthukumaran Educational Trust under the leadership of Thiru. A. N. Radha Krishnan. Affiliated with the University of Madras, the college is recognized as one of the best B.Com Accounting and Finance colleges in Chennai, offering high-quality undergraduate and postgraduate programs in Arts, Science, Commerce, and Management. The institution focuses on academic excellence, practical skill development, and value-based education to prepare students for successful commerce and finance careers.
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
              30+ Departments – with modern infrastructure and experienced faculty, the college provides an excellent learning environment for students pursuing commerce and finance courses.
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
                  B.Com Accounting & Finance Admission Open in Chennai
                </h3>
                <p className="text-slate-550 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                  Admissions are now open for the B.Com Accounting and Finance course at Sri Muthukumaran Arts and Science College, one of the best B.Com Accounting and Finance colleges in Chennai. Students interested in careers in accounting, banking, finance, taxation, and corporate sectors are encouraged to apply.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-gold text-base shrink-0" />
                  <span className="text-slate-700 text-xs md:text-sm font-semibold" style={{ fontFamily: "var(--font-ui)" }}>Industry-focused commerce curriculum</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-gold text-base shrink-0" />
                  <span className="text-slate-700 text-xs md:text-sm font-semibold" style={{ fontFamily: "var(--font-ui)" }}>Experienced faculty members</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-gold text-base shrink-0" />
                  <span className="text-slate-700 text-xs md:text-sm font-semibold" style={{ fontFamily: "var(--font-ui)" }}>Internship opportunities</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-gold text-base shrink-0" />
                  <span className="text-slate-700 text-xs md:text-sm font-semibold" style={{ fontFamily: "var(--font-ui)" }}>Placement assistance support</span>
                </div>
              </div>
            </div>
            
            <div className="w-full lg:w-[40%] flex flex-col justify-center items-center lg:items-stretch gap-4 shrink-0 lg:border-l lg:border-slate-100 lg:pl-10">
              <Link 
                href="/admission-form" 
                className="w-full px-8 py-4 bg-primary hover:bg-gold text-white hover:text-primary text-xs font-black uppercase tracking-wider rounded-xl transition-all duration-300 shadow-md text-center"
                style={{ fontFamily: "var(--font-ui)" }}
              >
                Apply Now for B.Com Accounting & Finance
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
                Got questions about our B.Com Accounting & Finance program? Here are the key details to help you start your commerce finance career.
              </p>
            </div>
            <FAQAccordion faqs={faqs} theme="light" />
          </div>
        </div>
      </section>
    </main>
  );
}
