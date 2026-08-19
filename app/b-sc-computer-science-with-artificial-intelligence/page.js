import Image from "next/image";
import Link from "next/link";
import { 
  FaCheckCircle, 
  FaBookOpen, 
  FaLaptopCode, 
  FaPhoneAlt,
  FaBrain,
  FaSlidersH,
  FaDatabase,
  FaCamera,
  FaAtom,
  FaNetworkWired
} from "react-icons/fa";

import Breadcrumbs from "@/components/ui/Breadcrumbs";
import FAQAccordion from "@/components/ui/FAQAccordion";
import EnrollmentShortForm from "@/components/ui/EnrollmentShortForm";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

export const metadata = {
  title: "B.Sc Computer Science with Artificial Intelligence in Chennai | SMASC",
  description: "Enroll in the future-focused B.Sc Computer Science with AI course in Chennai at SMASC. Learn python programming, machine learning, computer vision, cloud computing, and IoT.",
};

export default function BScCSAICoursePage() {
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "B.Sc Computer Science with AI", href: "/b-sc-computer-science-with-artificial-intelligence" }
  ];

  const stats = [
    { value: 1500, suffix: "+", label: "Students" },
    { value: 25, suffix: "+", label: "Years of Experience" },
    { value: 100, suffix: "+", label: "Faculty Members" },
    { value: 14, suffix: "+", label: "Programs Offered" }
  ];

  const curriculum = [
    {
      icon: FaBrain,
      title: "Semester I",
      bullets: [
        "Part I – Tamil / Other Languages I",
        "Part II – Communicative English I",
        "Part III – Introduction to AI",
        "Part III – Practical I: PROLOG Lab",
        "Part III – Allied I: Mathematics I",
        "Part IV – English for Physical Science I"
      ]
    },
    {
      icon: FaLaptopCode,
      title: "Semester II",
      bullets: [
        "Part I – Tamil / Other Languages II",
        "Part II – Communicative English II",
        "Part III – Problem Solving Using Python",
        "Part III – Python Lab",
        "Part III – Allied II: Mathematics II",
        "Part IV – English for Physical Science II"
      ]
    },
    {
      icon: FaSlidersH,
      title: "Semester III",
      bullets: [
        "Part I – Tamil / Other Languages III",
        "Part II – Language Through Literature I",
        "Part III – Java and Data Structures",
        "Part III – Data Structures using Java Lab",
        "Part III – Allied III: Statistics I",
        "Part IV – Soft Skill & Environmental Studies"
      ]
    },
    {
      icon: FaDatabase,
      title: "Semester IV",
      bullets: [
        "Part I – Tamil / Other Languages IV",
        "Part II – Language Through Literature II",
        "Part III – RDBMS & PL/SQL Lab",
        "Part III – Allied IV: Statistics II",
        "Part IV – Soft Skill & Environmental Studies"
      ]
    },
    {
      icon: FaCamera,
      title: "Semester V",
      bullets: [
        "Part III – Operating Systems",
        "Part III – Computer Networks",
        "Part III – Computer Vision + Lab",
        "Part III – Elective I + Lab",
        "Part IV – Value Education"
      ]
    },
    {
      icon: FaAtom,
      title: "Semester VI",
      bullets: [
        "Part III – Cloud Computing & IoT",
        "Part III – Machine Learning + Lab",
        "Part III – Elective II",
        "Part III – Mini Project",
        "Part V – Extension Activities"
      ]
    }
  ];

  const careers = [
    {
      title: "AI & Machine Learning",
      roles: ["AI Engineer", "Machine Learning Engineer", "Deep Learning Specialist"]
    },
    {
      title: "Data & Research",
      roles: ["Data Analyst", "AI Researcher", "Data Scientist"]
    },
    {
      title: "Software & Web",
      roles: ["Software Developer", "Web Developer", "Full-stack Developer"]
    },
    {
      title: "Studies & Certifications",
      roles: ["MCA General / Specialization", "M.Sc Artificial Intelligence", "Data Science Certifications", "Cloud Architect Credentials"]
    }
  ];

  const faqs = [
    {
      question: "What is B.Sc Computer Science with Artificial Intelligence?",
      answer: "It is a 3-year undergraduate program that combines core computer science principles with advanced AI concepts like machine learning, data analytics, and intelligent systems."
    },
    {
      question: "What is the eligibility for the AI course?",
      answer: "Students who have completed their 12th standard with Mathematics or Computer Science as one of their core subjects are eligible to apply."
    },
    {
      question: "What subjects are covered in the curriculum?",
      answer: "The curriculum covers Python programming, PROLOG lab, Java and data structures, RDBMS, computer vision, machine learning, cloud computing, IoT, and natural language processing electives."
    },
    {
      question: "What are the job roles after completing this degree?",
      answer: "Graduates can work as AI Engineers, Machine Learning Engineers, Data Analysts, Software Developers, Web Developers, or AI Researchers."
    },
    {
      question: "Does the college provide placement support?",
      answer: "Yes, Sri Muthukumaran Arts and Science College provides strong placement support, internship opportunities, and career guidance to help students secure jobs in leading tech companies."
    }
  ];

  return (
    <main className="w-full bg-white relative overflow-hidden" style={{ fontFamily: "var(--font-sans)" }}>
      {/* ══ HERO BANNER ══ matches standard h-[85vh] on other pages */}
      <section className="relative h-[85vh] min-h-[500px] max-h-[750px] flex items-stretch overflow-hidden">
        <Image
          src="/images/courses/college.jpg"
          alt="B.Sc Computer Science with AI Banner"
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
              B.Sc CS with AI
            </h1>
            <p className="text-slate-200 text-xs md:text-sm font-semibold max-w-2xl leading-relaxed">
              Unlock the future. Learn core computer science paired with advanced Artificial Intelligence, Machine Learning, Computer Vision, and IoT.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link 
                href="/admission-form" 
                className="px-8 py-3.5 bg-gold hover:bg-white text-primary text-xs font-black uppercase tracking-wider rounded-xl transition-all duration-300 shadow-md"
                style={{ fontFamily: "var(--font-ui)" }}
              >
                Apply for AI Course Admission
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
              B.Sc Computer Science with Artificial Intelligence in Chennai
            </h2>
            <div className="h-1 w-20 bg-gold rounded-full" />
            <p className="text-slate-650 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              Looking for the best B.Sc Computer Science with Artificial Intelligence in Chennai? Sri Muthukumaran Arts and Science College offers a future-focused program designed for students who want to build a strong career in technology, AI, and data science.
            </p>
            <p className="text-slate-650 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              This course combines core computer science knowledge with advanced artificial intelligence concepts to prepare you for the digital future. Regular lab sessions, projects, and industrial case studies equip students with skills in Python, PROLOG, Java, database administration, and machine learning structures.
            </p>
            <div className="pt-2">
              <Link 
                href="/admission-form" 
                className="inline-flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider hover:text-gold transition-colors duration-250 border-b-2 border-gold pb-1"
                style={{ fontFamily: "var(--font-ui)" }}
              >
                Apply Now for B.Sc AI Admission →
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
              Why Choose B.Sc AI Course in Chennai?
            </h2>
            <p className="text-slate-550 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              Choosing the right college is important for your future. Sri Muthukumaran Arts and Science College provides quality education and career-focused training.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-100 rounded-[24px] p-8 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(0,28,69,0.06)] hover:border-slate-200/80 transition-all duration-300 space-y-3">
              <h4 className="text-primary text-base font-extrabold uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
                Industry-Relevant Curriculum
              </h4>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                The syllabus is designed to match current industry trends including artificial intelligence, machine learning, database administration, and big data technologies.
              </p>
            </div>
            <div className="bg-white border border-slate-100 rounded-[24px] p-8 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(0,28,69,0.06)] hover:border-slate-200/80 transition-all duration-300 space-y-3">
              <h4 className="text-primary text-base font-extrabold uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
                Experienced Faculty and Training
              </h4>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                Students are guided by experienced professors and industry experts who provide hands-on training and real-world knowledge.
              </p>
            </div>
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
              About B.Sc Computer Science with Artificial Intelligence Course
            </h2>
            <div className="h-1 w-20 bg-gold rounded-full mx-auto" />
            <p className="text-slate-500 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              The course includes subjects like programming languages, AI fundamentals, data structures, and cloud computing. It is designed to meet current industry standards.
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
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-8">
            <div className="bg-slate-50 border border-slate-150/60 rounded-[36px] p-8 space-y-4">
              <h3 className="text-primary text-base md:text-lg font-black uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
                Duration and Eligibility
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                Students who have completed 12th standard with Mathematics or Computer Science can apply. The duration of the course is 3 years (6 semesters).
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-150/60 rounded-[36px] p-8 space-y-4">
              <h3 className="text-primary text-base md:text-lg font-black uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
                Elective Options
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                Students can choose from specialized electives such as Natural Language Processing, Mobile App Development for ML, Blockchain Technology, and Information & Network Security.
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-150/60 rounded-[36px] p-8 space-y-4">
              <h3 className="text-primary text-base md:text-lg font-black uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
                Advanced Learning Facilities
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                The college has modern labs with updated software and systems to practice AI and programming skills, providing a highly supportive learning environment.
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
              Career Opportunities after B.Sc CS with AI
            </h2>
            <div className="h-1 w-20 bg-gold rounded-full" />
            <p className="text-slate-500 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              A degree in B.Sc Computer Science with Artificial Intelligence in Chennai opens many career opportunities in IT and emerging technologies.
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
                Students can pursue MCA, MSc AI, Data Science courses, or professional certifications to enhance their career growth.
              </p>
            </div>
            <Link 
              href="/admission-form" 
              className="px-8 py-3.5 bg-gold hover:bg-primary text-primary hover:text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all duration-300 shrink-0"
              style={{ fontFamily: "var(--font-ui)" }}
            >
              Apply for B.Sc AI Now
            </Link>
          </div>
        </div>
      </section>

      {/* ══ SECTION 5: ABOUT TRUST / INSTITUTION ══ */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-primary text-2xl md:text-3xl font-extrabold uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              About SMASC - B.Sc CS with AI College in Chennai
            </h2>
            <div className="h-1 w-20 bg-gold rounded-full" />
            <p className="text-slate-650 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              Sri Muthukumaran Arts and Science College was established in 2001 by the Sri Muthukumaran Educational Trust under the leadership of Thiru. A. N. Radha Krishnan. Affiliated with the University of Madras, the college is recognized as a leading destination for computer science and emerging AI education, offering high-quality undergraduate and postgraduate programs. The institution focuses on academic excellence, practical labs, and value-based education to prepare students for successful tech careers.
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
              30+ Departments – the college provides modern infrastructure, advanced computer labs, and a supportive learning environment for students pursuing the B.Sc Computer Science with Artificial Intelligence course.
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
                  BSc Computer Science with AI Admission Open in Chennai
                </h3>
                <p className="text-slate-550 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                  Apply now for B.Sc Computer Science with Artificial Intelligence in Chennai at Sri Muthukumaran Arts and Science College. Future-ready tech career starts here.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-gold text-base shrink-0" />
                  <span className="text-slate-700 text-xs md:text-sm font-semibold" style={{ fontFamily: "var(--font-ui)" }}>Advanced machine learning & AI labs</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-gold text-base shrink-0" />
                  <span className="text-slate-700 text-xs md:text-sm font-semibold" style={{ fontFamily: "var(--font-ui)" }}>Python, Java, and PROLOG training</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-gold text-base shrink-0" />
                  <span className="text-slate-700 text-xs md:text-sm font-semibold" style={{ fontFamily: "var(--font-ui)" }}>Industry-oriented curriculum</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-gold text-base shrink-0" />
                  <span className="text-slate-700 text-xs md:text-sm font-semibold" style={{ fontFamily: "var(--font-ui)" }}>Limited seats available – Apply now!</span>
                </div>
              </div>
            </div>
            
            <div className="w-full lg:w-[40%] flex flex-col justify-center items-center lg:items-stretch gap-4 shrink-0 lg:border-l lg:border-slate-100 lg:pl-10">
              <Link 
                href="/admission-form" 
                className="w-full px-8 py-4 bg-primary hover:bg-gold text-white hover:text-primary text-xs font-black uppercase tracking-wider rounded-xl transition-all duration-300 shadow-md text-center"
                style={{ fontFamily: "var(--font-ui)" }}
              >
                Apply Now for AI Admission
              </Link>
              <Link 
                href="/admission-form" 
                className="w-full px-8 py-4 bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-primary text-xs font-black uppercase tracking-wider rounded-xl transition-all duration-300 text-center flex items-center justify-center gap-2"
                style={{ fontFamily: "var(--font-ui)" }}
              >
                <FaPhoneAlt className="text-xs shrink-0" />
                <span>Contact us today for admission details</span>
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
                Got questions about our B.Sc Computer Science with AI program? Here are the key details to help you start your AI tech journey.
              </p>
            </div>
            <FAQAccordion faqs={faqs} theme="light" />
          </div>
        </div>
      </section>
    </main>
  );
}
