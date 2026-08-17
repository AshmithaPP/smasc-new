import Image from "next/image";
import Link from "next/link";
import { 
  FaCheckCircle, 
  FaGraduationCap, 
  FaBookOpen, 
  FaPenNib, 
  FaGlobe, 
  FaLightbulb, 
  FaSlidersH,
  FaPhoneAlt
} from "react-icons/fa";

import Breadcrumbs from "@/components/ui/Breadcrumbs";
import FAQAccordion from "@/components/ui/FAQAccordion";
import EnrollmentShortForm from "@/components/ui/EnrollmentShortForm";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

export const metadata = {
  title: "BA English Literature | Sri Muthukumaran Arts and Science College",
  description: "Enroll in the top BA English Literature course in Chennai at SMASC. Develop advanced communication, creative writing, and literary analysis skills.",
};

export default function BAEnglishCoursePage() {
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "BA English" }
  ];

  const benefits = [
    "Comprehensive literature curriculum",
    "Expert faculty with strong academic experience",
    "Focus on communication and writing skills",
    "Opportunities for creative writing and research",
    "Practical exposure through projects and activities",
    "Skill-based learning environment",
    "Career guidance and academic support"
  ];

  const curriculum = [
    {
      icon: <FaBookOpen className="text-gold text-2xl" />,
      title: "Language Studies",
      bullets: [
        "Structure of the English language",
        "Grammar and linguistics",
        "Language usage & communication"
      ]
    },
    {
      icon: <FaGraduationCap className="text-gold text-2xl" />,
      title: "Literary Analysis",
      bullets: [
        "Classical & modern English literature",
        "Poetry, drama, novels & short stories",
        "Literary movements & historical contexts"
      ]
    },
    {
      icon: <FaGlobe className="text-gold text-2xl" />,
      title: "Cultural Studies",
      bullets: [
        "Cultural & social contexts of literature",
        "Global perspectives & society"
      ]
    },
    {
      icon: <FaPenNib className="text-gold text-2xl" />,
      title: "Creative Writing",
      bullets: [
        "Fiction & poetry writing",
        "Script and drama writing"
      ]
    },
    {
      icon: <FaLightbulb className="text-gold text-2xl" />,
      title: "Critical Thinking Development",
      bullets: [
        "Literary interpretation",
        "Research assignments",
        "Analytical discussions"
      ]
    },
    {
      icon: <FaSlidersH className="text-gold text-2xl" />,
      title: "Elective Subjects",
      bullets: [
        "Drama / Film Studies",
        "Comparative Literature",
        "Communication Studies"
      ]
    }
  ];

  const careers = [
    "Teacher / Private Tutor",
    "Content Writer",
    "Editor / Publisher",
    "Journalist",
    "Public Relations Executive",
    "Copywriter / Advertising",
    "Media Specialist",
    "Digital Marketer",
    "Freelance Writer",
    "Librarian",
    "Research Scholar",
    "Translator / Interpreter"
  ];

  const faqs = [
    {
      question: "Which is the best BA English college in Chennai?",
      answer: "Sri Muthukumaran Arts and Science College (SMASC) is considered a top choice for BA English in Chennai due to its experienced faculty, modern infrastructure, and specialized focus on corporate communications and creative writing."
    },
    {
      question: "What is the duration of the BA English course in Chennai?",
      answer: "The BA English Literature course is a 3-year undergraduate program divided into 6 semesters."
    },
    {
      question: "What subjects are taught in a BA English college in Chennai?",
      answer: "The course includes grammar, language studies, classical and contemporary British literature, American literature, cultural studies, journalism, and creative writing."
    },
    {
      question: "What career options are available after BA English course in Chennai?",
      answer: "Graduates can find opportunities in journalism, public relations, content writing, advertising, translation, media, editing, and teaching, or pursue higher studies like MA/M.Phil/Ph.D."
    },
    {
      question: "How can I apply for BA English course in Chennai?",
      answer: "You can apply by filling out the online admission form on our website, submitting an enquiry via the sidebar form, or visiting the SMASC campus directly."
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
      {/* ══ HERO BANNER ══ matches standard h-[85vh] on other pages */}
      <section className="relative h-[85vh] min-h-[500px] max-h-[750px] flex items-stretch overflow-hidden">
        <Image
          src="/images/courses/college.jpg"
          alt="BA English Literature Banner"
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
              Department of English
            </p>
            <h1 className="text-white text-5xl md:text-7xl font-bold mb-5 tracking-tight uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              BA English Literature
            </h1>
            <p className="text-white/70 text-base md:text-lg max-w-[600px] leading-relaxed">
              Build a strong foundation in literature, creative expression, and corporate communication with a recognized undergraduate program.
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
              BA English College in Chennai - SMASC
            </h2>
            <div className="space-y-4 text-slate-650 text-sm md:text-base leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              <p>
                Choosing the right BA English college in Chennai is an important step for students who want to build a strong career in literature, communication, media, and education. A BA English course in Chennai helps students develop advanced language skills, literary knowledge, and critical thinking abilities that are valuable across many professional fields.
              </p>
              <p>
                At Sri Muthukumaran Arts and Science College, students receive high-quality education through a well-structured BA English course in Chennai designed to improve language proficiency, literary understanding, and creative writing skills. Recognized as one of the preferred institutions for arts education, the college provides modern classrooms, experienced faculty, and strong academic support to help students succeed.
              </p>
            </div>
            <div className="pt-4">
              <Link 
                href="/admission/form"
                className="inline-block px-10 py-4 bg-primary hover:bg-gold text-white hover:text-primary text-xs font-black uppercase tracking-wider rounded-xl transition-all duration-300 shadow-md hover:shadow-lg"
                style={{ fontFamily: "var(--font-ui)" }}
              >
                Apply Now for BA English Admission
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
              Why Choose a BA English College in Chennai?
            </h2>
            <p className="text-slate-550 text-sm md:text-base leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              Studying in a reputed BA English college in Chennai allows students to gain a deep understanding of English literature, communication skills, and cultural studies. At Sri Muthukumaran Arts and Science College, the BA English course in Chennai offers:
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
              href="/admission/form" 
              className="inline-flex items-center gap-2 text-primary hover:text-gold font-black text-xs uppercase tracking-wider transition-colors duration-250"
              style={{ fontFamily: "var(--font-ui)" }}
            >
              <FaPhoneAlt className="text-[10px]" />
              <span>Contact admission team today</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ══ SECTION 3: COURSE DETAILS & CURRICULUM ══ */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-4">
              <h2 className="text-3xl font-extrabold text-primary uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
                BA English Course Details
              </h2>
              <span className="inline-block text-gold text-xs font-extrabold tracking-wider uppercase bg-primary px-4 py-1.5 rounded-full" style={{ fontFamily: "var(--font-ui)" }}>
                3-Year Degree Program
              </span>
            </div>
            <div className="lg:col-span-8">
              <p className="text-slate-650 text-sm md:text-base leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                The BA English course in Chennai is typically a 3-year undergraduate program divided into six semesters. The course is designed to provide students with knowledge of English literature, language studies, and communication skills.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl md:text-2xl font-bold text-primary uppercase text-center" style={{ fontFamily: "var(--font-collegiate)" }}>
              Curriculum Offered by the College
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {curriculum.map((item, idx) => (
                <div key={idx} className="bg-white border border-slate-100 rounded-[32px] p-8 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(0,28,69,0.07)] hover:border-slate-200/80 transition-all duration-300 group">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-primary/5 group-hover:bg-gold text-primary group-hover:text-primary rounded-2xl flex items-center justify-center text-lg transition-all duration-300 shrink-0">
                      {item.icon}
                    </div>
                    <h4 className="text-slate-800 font-bold text-sm md:text-base group-hover:text-primary transition-colors duration-250" style={{ fontFamily: "var(--font-ui)" }}>{item.title}</h4>
                  </div>
                  <ul className="space-y-2 pl-2">
                    {item.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="text-slate-550 text-xs md:text-sm flex items-start gap-2" style={{ fontFamily: "var(--font-sans)" }}>
                        <span className="text-gold mt-1.5 shrink-0 block w-1.5 h-1.5 rounded-full bg-gold" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-slate-650 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
            <div className="bg-slate-50 border-l-4 border-gold p-6 rounded-r-3xl">
              <h4 className="font-extrabold text-slate-850 text-sm uppercase mb-2" style={{ fontFamily: "var(--font-ui)" }}>Internship and Project Work</h4>
              <p>
                Some BA English courses in Chennai include practical components such as research projects, creative writing portfolios, and internship opportunities. These experiences help students gain real-world exposure and professional skills.
              </p>
            </div>
            <div className="bg-slate-50 border-l-4 border-gold p-6 rounded-r-3xl">
              <h4 className="font-extrabold text-slate-850 text-sm uppercase mb-2" style={{ fontFamily: "var(--font-ui)" }}>Additional Learning</h4>
              <p>
                Workshops, seminars, and literary events complement the curriculum, allowing students to interact with authors, poets, and industry professionals.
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
              Career Opportunities After BA English Course in Chennai
            </h2>
            <p className="text-slate-550 text-sm md:text-base leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              Graduating from a BA English college in Chennai opens many career opportunities across industries:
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
                Start your academic journey today
              </span>
              <p className="text-slate-600 text-xs md:text-sm">
                Get admissions support and secure your seat in our Shift I BA English literature program.
              </p>
            </div>
            <Link 
              href="/admission/form" 
              className="px-8 py-3.5 bg-primary text-white hover:bg-gold hover:text-primary text-xs font-black uppercase tracking-wider rounded-xl transition-all duration-300 text-center shadow-md shrink-0"
              style={{ fontFamily: "var(--font-ui)" }}
            >
              Apply for BA English admission now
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
              About SMASC - Sri Muthukumaran Arts and Science College
            </h2>
            <p className="text-slate-650 text-sm md:text-base leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              Sri Muthukumaran Arts and Science College was established in 2001 by the Sri Muthukumaran Educational Trust under the guidance of Thiru. A. N. Radha Krishnan. Affiliated with the University of Madras, the college is recognized as one of the well-known institutions offering the BA English course in Chennai along with several undergraduate and postgraduate programs in Arts, Science, Commerce, and Management. The college focuses on academic excellence, skill development, and value-based education to help students achieve their career goals.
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
              30+ Departments – with modern infrastructure, experienced faculty, and an excellent learning environment for students pursuing the BA English course in Chennai.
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
                  BA English Admission Open in Chennai
                </h3>
                <p className="text-slate-550 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                  Admissions are now open for the BA English course in Chennai at Sri Muthukumaran Arts and Science College. Students who want to build careers in education, media, journalism, publishing, and communication are encouraged to apply.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-gold text-base shrink-0" />
                  <span className="text-slate-700 text-xs md:text-sm font-semibold" style={{ fontFamily: "var(--font-ui)" }}>Experienced faculty</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-gold text-base shrink-0" />
                  <span className="text-slate-700 text-xs md:text-sm font-semibold" style={{ fontFamily: "var(--font-ui)" }}>Strong academic curriculum</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-gold text-base shrink-0" />
                  <span className="text-slate-700 text-xs md:text-sm font-semibold" style={{ fontFamily: "var(--font-ui)" }}>Skill-based learning</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-gold text-base shrink-0" />
                  <span className="text-slate-700 text-xs md:text-sm font-semibold" style={{ fontFamily: "var(--font-ui)" }}>Career guidance and support</span>
                </div>
              </div>
            </div>
            
            <div className="w-full lg:w-[40%] flex flex-col justify-center items-center lg:items-stretch gap-4 shrink-0 lg:border-l lg:border-slate-100 lg:pl-10">
              <Link 
                href="/admission/form" 
                className="w-full px-8 py-4 bg-primary hover:bg-gold text-white hover:text-primary text-xs font-black uppercase tracking-wider rounded-xl transition-all duration-300 shadow-md text-center"
                style={{ fontFamily: "var(--font-ui)" }}
              >
                Apply Now for BA English
              </Link>
              <Link 
                href="/admission/form" 
                className="w-full px-8 py-4 bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-primary text-xs font-black uppercase tracking-wider rounded-xl transition-all duration-300 text-center flex items-center justify-center gap-2"
                style={{ fontFamily: "var(--font-ui)" }}
              >
                <FaPhoneAlt className="text-xs shrink-0" />
                <span>Contact admission office</span>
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
                Explore Your <span className="text-gold">Creativity</span> And Talent With Us
              </h2>
              <p className="text-slate-500 text-xs md:text-sm leading-relaxed max-w-xl font-medium" style={{ fontFamily: "var(--font-sans)" }}>
                Got questions about our BA English Literature program? Here are the key details to help you start your academic journey.
              </p>
            </div>
            <FAQAccordion faqs={faqs} theme="light" />
          </div>
        </div>
      </section>
    </main>
  );
}
