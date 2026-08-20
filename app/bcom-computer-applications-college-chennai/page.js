import Image from "next/image";
import Link from "next/link";
import { 
  FaCheckCircle, 
  FaGraduationCap, 
  FaBookOpen, 
  FaLaptopCode, 
  FaDatabase,
  FaArrowRight,
  FaPhoneAlt
} from "react-icons/fa";

import Breadcrumbs from "@/components/ui/Breadcrumbs";
import FAQAccordion from "@/components/ui/FAQAccordion";
import EnrollmentShortForm from "@/components/ui/EnrollmentShortForm";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

export const metadata = {
  title: "B.Com Computer Applications College in Chennai - SMASC",
  description: "Choosing the right B.Com Computer Applications college in Chennai is an excellent choice for students who want to combine commerce knowledge with modern computer technology.",
};

export default function BComComputerApplicationsPage() {
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "B.Com Computer Applications" }
  ];

  const benefits = [
    "Experienced commerce and computer science faculty",
    "Industry-relevant curriculum combining commerce and IT",
    "Modern computer laboratories and academic facilities",
    "Internship and project opportunities",
    "Career guidance and placement support",
    "Technical, analytical & business management skills",
    "Exposure to modern business technologies"
  ];

  const commerceSubjects = [
    { name: "Financial Accounting", desc: "Principles of accounting & preparation of financial statements" },
    { name: "Business Economics", desc: "Micro & macroeconomics & business environment analysis" },
    { name: "Business Law", desc: "Contract law & company law & legal aspects of business" },
    { name: "Corporate Accounting", desc: "Company accounts & financial reporting & accounting standards" },
    { name: "Cost Accounting", desc: "Cost analysis & control & budgeting & variance analysis" },
    { name: "Financial Management", desc: "Capital structure & working capital & financial decision making" },
    { name: "Auditing", desc: "Principles of auditing & internal control & assurance" },
    { name: "Taxation", desc: "Direct & indirect taxes & GST & tax compliance" }
  ];

  const computerSubjects = [
    { name: "Computer Fundamentals", desc: "Basics of computers & hardware & operating systems & software" },
    { name: "Programming Languages", desc: "C, C++, Python basics & problem-solving with programming" },
    { name: "Database Management Systems (DBMS)", desc: "SQL & database design & data management & retrieval" },
    { name: "Office Automation Tools", desc: "MS Office suite (Word, Excel, PowerPoint) & business documentation tools" },
    { name: "Web Technologies", desc: "HTML, CSS, JavaScript basics & web design & development" },
    { name: "E-Commerce", desc: "Online business models & digital payment systems" }
  ];

  const careerCategories = [
    {
      title: "Accounting & Finance",
      roles: ["Accountant", "Financial Analyst", "Audit Assistant", "Tax Consultant"]
    },
    {
      title: "IT & Software Services",
      roles: ["Software Support Executive", "Database Administrator", "Web Developer", "IT Support Specialist"]
    },
    {
      title: "Corporate & Business Roles",
      roles: ["Business Analyst", "Operations Executive", "Office Administrator", "Business Process Analyst"]
    },
    {
      title: "Banking & Government Jobs",
      roles: ["Banking Assistant", "Financial Advisor", "Relationship Manager", "Government Finance Officer"]
    }
  ];

  const faqs = [
    {
      question: "Which is the best B.Com Computer Applications college in Chennai?",
      answer: "Sri Muthukumaran Arts and Science College is recognized as one of the reputed B.Com Computer Applications colleges in Chennai due to its strong curriculum and career-focused training."
    },
    {
      question: "What is the duration of the B.Com Computer Application course?",
      answer: "The B.Com Computer Application in Chennai is typically a 3-year undergraduate program divided into six semesters."
    },
    {
      question: "What subjects are taught in B.Com Computer Applications?",
      answer: "The curriculum includes commerce subjects (Financial Accounting, Corporate Accounting, Taxation, Costing, Financial Management) and computer application subjects (DBMS, E-Commerce, Web Technologies, programming, and office tools)."
    },
    {
      question: "What career opportunities are available after B.Com Computer Applications?",
      answer: "Graduates can choose career paths in finance, accounting, and IT fields, including roles such as Accountants, Web Developers, Software Support Assistants, Database Administrators, and Business Analysts."
    },
    {
      question: "How can I apply for B.Com Computer Applications in Chennai?",
      answer: "You can apply online via the admission form link on our portal, or visit the Sri Muthukumaran Arts and Science College campus to submit your application form directly."
    }
  ];

  const stats = [
    { value: 1500, suffix: "+", label: "Students" },
    { value: 25, suffix: "+", label: "Years of Experience" },
    { value: 100, suffix: "+", label: "Faculty Members" },
    { value: 14, suffix: "+", label: "Programs Offered" },
    { value: 30, suffix: "+", label: "Departments" }
  ];

  return (
    <main className="text-slate-800 bg-white min-h-screen">
      {/* ══ HERO BANNER ══ */}
      <section className="relative h-[85vh] min-h-[500px] max-h-[750px] flex items-stretch overflow-hidden">
        <Image
          src="/images/courses/college.jpg"
          alt="B.Com Computer Applications Banner"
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
              B.Com Computer Applications
            </h1>
            <p className="text-white/70 text-base md:text-lg max-w-[600px] leading-relaxed">
              Combine core commerce and accounting skills with modern software applications to accelerate your business and IT career.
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
              B.Com Computer Applications College in Chennai - SMASC
            </h2>
            <div className="space-y-4 text-slate-650 text-sm md:text-base leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              <p>
                Choosing the right B.Com Computer Applications college in Chennai is an excellent choice for students who want to combine commerce knowledge with modern computer technology. The B.Com Computer Application in Chennai program provides students with a strong foundation in accounting, business management, and computer applications used in business environments.
              </p>
              <p>
                Sri Muthukumaran Arts and Science College, recognized among the reputed B.Com Computer Applications colleges in Chennai, offers a comprehensive program designed to equip students with both commerce expertise and technical computer skills. The course prepares students for careers in business, finance, accounting, information technology, and corporate sectors.
              </p>
            </div>
            <div className="pt-4">
              <Link 
                href="/admission-form"
                className="inline-block px-10 py-4 bg-primary hover:bg-gold text-white hover:text-primary text-xs font-black uppercase tracking-wider rounded-xl transition-all duration-300 shadow-md hover:shadow-lg"
                style={{ fontFamily: "var(--font-ui)" }}
              >
                Apply Now for B.Com Computer Application Admission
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
              Why Choose a B.Com Computer Applications College in Chennai?
            </h2>
            <p className="text-slate-550 text-sm md:text-base leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              Studying at a B.Com Computer Applications college in Chennai allows students to gain knowledge in commerce while developing computer and technology skills required in modern businesses. At Sri Muthukumaran Arts and Science College, students benefit from:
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

      {/* ══ SECTION 3: COURSE DETAILS & DOUBLE CURRICULUM COLUMNS ══ */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-4">
              <h2 className="text-3xl font-extrabold text-primary uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
                B.Com Computer Application Course Details
              </h2>
              <span className="inline-block text-gold text-xs font-extrabold tracking-wider uppercase bg-primary px-4 py-1.5 rounded-full" style={{ fontFamily: "var(--font-ui)" }}>
                3-Year Degree Program
              </span>
            </div>
            <div className="lg:col-span-8">
              <p className="text-slate-650 text-sm md:text-base leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                The B.Com Computer Application in Chennai is typically a 3-year undergraduate program divided into six semesters. The course focuses on commerce subjects along with computer applications used in business operations and financial systems.
              </p>
            </div>
          </div>

          {/* Curriculum Dual Grid (Commerce vs Computer Science) */}
          <div className="space-y-10">
            <h3 className="text-xl md:text-2xl font-bold text-primary uppercase text-center" style={{ fontFamily: "var(--font-collegiate)" }}>
              Curriculum Offered in B.Com Computer Applications College in Chennai
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              {/* Commerce Subjects Card */}
              <div className="bg-slate-50/50 border border-slate-150/70 rounded-[36px] p-8 md:p-10 space-y-6">
                <div className="flex items-center gap-4 border-b border-slate-200/50 pb-4">
                  <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center text-primary text-xl shrink-0">
                    <FaBookOpen />
                  </div>
                  <h4 className="text-primary text-lg font-black uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
                    Commerce Subjects
                  </h4>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {commerceSubjects.map((subj, idx) => (
                    <div key={idx} className="bg-white border border-slate-100/80 p-4 rounded-2xl shadow-sm space-y-1">
                      <h5 className="text-slate-800 text-xs font-extrabold uppercase" style={{ fontFamily: "var(--font-ui)" }}>
                        {subj.name}
                      </h5>
                      <p className="text-slate-500 text-[10px] leading-normal">
                        {subj.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Computer Applications Subjects Card */}
              <div className="bg-slate-50/50 border border-slate-150/70 rounded-[36px] p-8 md:p-10 space-y-6">
                <div className="flex items-center gap-4 border-b border-slate-200/50 pb-4">
                  <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center text-primary text-xl shrink-0">
                    <FaLaptopCode />
                  </div>
                  <h4 className="text-primary text-lg font-black uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
                    Computer Application Subjects
                  </h4>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {computerSubjects.map((subj, idx) => (
                    <div key={idx} className="bg-white border border-slate-100/80 p-4 rounded-2xl shadow-sm space-y-1">
                      <h5 className="text-slate-800 text-xs font-extrabold uppercase" style={{ fontFamily: "var(--font-ui)" }}>
                        {subj.name}
                      </h5>
                      <p className="text-slate-500 text-[10px] leading-normal">
                        {subj.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Double Column Block for Practical Work and Skill Development */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-slate-650 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
            <div className="bg-slate-50 border-l-4 border-gold p-6 rounded-r-3xl">
              <h4 className="font-extrabold text-slate-850 text-sm uppercase mb-2" style={{ fontFamily: "var(--font-ui)" }}>Practical Training and Projects</h4>
              <p>
                Many B.Com Computer Applications colleges in Chennai include practical components such as computer laboratory sessions, software projects, business data analysis assignments, and industry internships. These practical activities help students gain hands-on experience with business technologies.
              </p>
            </div>
            <div className="bg-slate-50 border-l-4 border-gold p-6 rounded-r-3xl">
              <h4 className="font-extrabold text-slate-850 text-sm uppercase mb-2" style={{ fontFamily: "var(--font-ui)" }}>Professional Skill Development</h4>
              <p>
                Workshops on accounting software, programming bootcamps, and seminars by industry experts enhance students' technical and professional skills, preparing them for corporate roles.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══ SECTION 4: CAREER OPPORTUNITIES ══ */}
      <section className="py-20 md:py-24 bg-slate-50/50 border-y border-slate-150/70">
        <div className="max-w-[1200px] mx-auto px-6 space-y-12">
          <div className="space-y-4 max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-extrabold text-primary uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              Career Opportunities After B.Com Computer Application in Chennai
            </h2>
            <p className="text-slate-550 text-sm md:text-base leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              Graduating from a B.Com Computer Applications college in Chennai opens many career opportunities in commerce, finance, and IT-related fields.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {careerCategories.map((cat, idx) => (
              <div key={idx} className="bg-white border border-slate-100 rounded-[28px] p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 space-y-4">
                <h4 className="text-primary text-sm font-black uppercase border-b border-slate-100 pb-3" style={{ fontFamily: "var(--font-collegiate)" }}>
                  {cat.title}
                </h4>
                <ul className="space-y-2">
                  {cat.roles.map((role, rIdx) => (
                    <li key={rIdx} className="text-slate-650 text-xs font-semibold flex items-center gap-1.5" style={{ fontFamily: "var(--font-ui)" }}>
                      <span className="w-1 h-1 bg-gold rounded-full" />
                      <span>{role}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="bg-gold/10 border border-gold/25 rounded-3xl p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1">
              <span className="text-primary text-base font-extrabold uppercase block" style={{ fontFamily: "var(--font-collegiate)" }}>
                Start your commerce & IT career today
              </span>
              <p className="text-slate-600 text-xs md:text-sm">
                Apply for B.Com Computer Applications admission and build multiple industry skillsets.
              </p>
            </div>
            <Link 
              href="/admission-form" 
              className="px-8 py-3.5 bg-primary text-white hover:bg-gold hover:text-primary text-xs font-black uppercase tracking-wider rounded-xl transition-all duration-300 text-center shadow-md shrink-0"
              style={{ fontFamily: "var(--font-ui)" }}
            >
              Apply for B.Com Computer Applications now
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
              About SMASC - B.Com Computer Applications College in Chennai
            </h2>
            <p className="text-slate-650 text-sm md:text-base leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              Sri Muthukumaran Arts and Science College was established in 2001 by the Sri Muthukumaran Educational Trust under the leadership of Thiru. A. N. Radha Krishnan. Affiliated with the University of Madras, the college is recognized as one of the reputed B.Com Computer Applications colleges in Chennai, offering quality undergraduate and postgraduate programs in arts, science, commerce, and management. The institution focuses on academic excellence, skill development, and career-oriented education.
            </p>
          </div>

          {/* Pillars Counters */}
          <div className="bg-primary text-white rounded-[36px] p-10 md:p-14 relative overflow-hidden shadow-md">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.02),transparent)] pointer-events-none" />
            <h4 className="text-gold text-xs font-extrabold uppercase tracking-widest text-center mb-10" style={{ fontFamily: "var(--font-ui)" }}>
              Reimagining Education for Everyone
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 text-center">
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
              30+ Departments – the college provides modern infrastructure, experienced faculty, and a supportive academic environment for students pursuing B.Com Computer Application in Chennai.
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
                  B.Com Computer Applications Admission Open in Chennai
                </h3>
                <p className="text-slate-550 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                  Admissions are now open for the B.Com Computer Application in Chennai at Sri Muthukumaran Arts and Science College, one of the leading B.Com Computer Applications colleges in Chennai. Students interested in careers in commerce, accounting, finance, and business technology are encouraged to apply.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-gold text-base shrink-0" />
                  <span className="text-slate-700 text-xs md:text-sm font-semibold" style={{ fontFamily: "var(--font-ui)" }}>Commerce and computer-focused curriculum</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-gold text-base shrink-0" />
                  <span className="text-slate-700 text-xs md:text-sm font-semibold" style={{ fontFamily: "var(--font-ui)" }}>Modern computer labs and practical training</span>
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
                Apply Now for B.Com CA Admission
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
            <EnrollmentShortForm defaultCourse="B.Com Computer Applications" defaultShift="Shift II" />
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
                FAQ – B.Com Computer Applications College
              </h2>
              <p className="text-slate-550 text-xs md:text-sm leading-relaxed max-w-xl font-medium" style={{ fontFamily: "var(--font-sans)" }}>
                Got questions about our B.Com Computer Applications program? Here are the key details to help you start your academic journey.
              </p>
            </div>
            <FAQAccordion faqs={faqs} theme="light" />
          </div>
        </div>
      </section>
    </main>
  );
}
