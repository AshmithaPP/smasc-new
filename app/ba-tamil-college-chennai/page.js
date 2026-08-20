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
  title: "Best BA Tamil Literature College in Chennai - SMASC",
  description: "Choosing the best BA Tamil Literature college in Chennai is an important step for students who are passionate about the Tamil language, literature, and culture.",
};

export default function BATamilCoursePage() {
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "BA Tamil" }
  ];

  const benefits = [
    "Experienced Tamil literature faculty",
    "Comprehensive Tamil language curriculum",
    "Cultural and literary research opportunities",
    "Modern academic facilities and libraries",
    "Career guidance and academic support",
    "Strong language proficiency & communication skills",
    "Deep appreciation for Tamil heritage"
  ];

  const curriculum = [
    {
      icon: <FaBookOpen className="text-gold text-2xl" />,
      title: "Tamil Language Studies",
      bullets: [
        "Tamil grammar & structure",
        "Classical & modern language usage"
      ]
    },
    {
      icon: <FaGraduationCap className="text-gold text-2xl" />,
      title: "Tamil Literature Exploration",
      bullets: [
        "Classical poetry & prose",
        "Modern novels, drama & criticism"
      ]
    },
    {
      icon: <FaGlobe className="text-gold text-2xl" />,
      title: "Cultural Studies",
      bullets: [
        "Tamil cultural history",
        "Tamil traditions & heritage"
      ]
    },
    {
      icon: <FaPenNib className="text-gold text-2xl" />,
      title: "Grammar & Linguistics",
      bullets: [
        "Tamil grammar principles",
        "Linguistic structures & evolution"
      ]
    },
    {
      icon: <FaLightbulb className="text-gold text-2xl" />,
      title: "Elective Subjects",
      bullets: [
        "Comparative Literature",
        "Translation Studies",
        "Tamil Folklore Studies"
      ]
    },
    {
      icon: <FaSlidersH className="text-gold text-2xl" />,
      title: "Internship & Project Work",
      bullets: [
        "Literary research projects",
        "Cultural studies fieldwork"
      ]
    }
  ];

  const careers = [
    "School Teacher",
    "Tamil Language Instructor",
    "College Lecturer (with MA)",
    "Print Journalism",
    "Online Media Writer",
    "TV/Radio Broadcaster",
    "Professional Translator",
    "Language Editor",
    "Content Translator",
    "Public Relations Executive",
    "Corporate Communication Officer",
    "Public Administration",
    "Government Cultural Dept",
    "Education Department",
    "Content Writer",
    "Social Media Content Creator",
    "Blogger / Digital Specialist",
    "Researcher (Cultural/Literary)",
    "Heritage Preservation Associate"
  ];

  const faqs = [
    {
      question: "Which is the best BA Tamil literature college in Chennai?",
      answer: "Sri Muthukumaran Arts and Science College is recognized as one of the best BA Tamil literature colleges in Chennai, offering a comprehensive curriculum and experienced faculty."
    },
    {
      question: "What is the duration of the BA Tamil course in Chennai?",
      answer: "The BA Tamil course in Chennai is typically a 3-year undergraduate program divided into six semesters. The program focuses on Tamil language studies, literature analysis, cultural studies, and linguistics."
    },
    {
      question: "What subjects are taught in the BA Tamil program?",
      answer: "The BA Tamil course in Chennai provides students with a well-structured curriculum covering classical literature, grammar, modern Tamil writing, cultural history, translation, and research projects."
    },
    {
      question: "What career opportunities are available after BA Tamil?",
      answer: "Graduating from the best BA Tamil college in Chennai opens a wide range of career opportunities in education, media, journalism, translation services, public administration, content writing, and academic research."
    },
    {
      question: "How can I apply for BA Tamil in Chennai?",
      answer: "You can apply by filling out the online admission form on our website, submitting an enquiry via the sidebar form, or contacting our admission office directly."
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
          alt="BA Tamil Literature Banner"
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
              Department of Tamil
            </p>
            <h1 className="text-white text-5xl md:text-7xl font-bold mb-5 tracking-tight uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              BA Tamil Literature
            </h1>
            <p className="text-white/70 text-base md:text-lg max-w-[600px] leading-relaxed">
              Explore classical and modern Tamil literature while gaining valuable language, critical thinking, and linguistic skills.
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
              Best BA Tamil Literature College in Chennai - SMASC
            </h2>
            <div className="space-y-4 text-slate-650 text-sm md:text-base leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              <p>
                Choosing the best BA Tamil Literature college in Chennai is an important step for students who are passionate about the Tamil language, literature, and culture. A B.A Tamil course in Chennai provides students with in-depth knowledge of Tamil literature, linguistic traditions, and the rich cultural heritage of Tamil society.
              </p>
              <p>
                Sri Muthukumaran Arts and Science College, recognized among the best BA Tamil colleges in Chennai, offers a comprehensive B.A (Tamil) program that focuses on language mastery, literary analysis, and cultural studies. The course helps students develop strong communication skills, critical thinking abilities, and a deep appreciation for Tamil literary traditions.
              </p>
            </div>
            <div className="pt-4">
              <Link 
                href="/admission-form"
                className="inline-block px-10 py-4 bg-primary hover:bg-gold text-white hover:text-primary text-xs font-black uppercase tracking-wider rounded-xl transition-all duration-300 shadow-md hover:shadow-lg"
                style={{ fontFamily: "var(--font-ui)" }}
              >
                Apply Now for BA Tamil Admission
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
              Why Choose the Best BA Tamil College in Chennai?
            </h2>
            <p className="text-slate-550 text-sm md:text-base leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              Studying at a BA Tamil college in Chennai allows students to explore classical and modern Tamil literature while gaining valuable language and analytical skills. At Sri Muthukumaran Arts and Science College, students benefit from:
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

      {/* ══ SECTION 3: COURSE DETAILS & CURRICULUM ══ */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-4">
              <h2 className="text-3xl font-extrabold text-primary uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
                BA Tamil Course Details
              </h2>
              <span className="inline-block text-gold text-xs font-extrabold tracking-wider uppercase bg-primary px-4 py-1.5 rounded-full" style={{ fontFamily: "var(--font-ui)" }}>
                3-Year Degree Program
              </span>
            </div>
            <div className="lg:col-span-8">
              <p className="text-slate-650 text-sm md:text-base leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                The BA Tamil course in Chennai is typically a 3-year undergraduate program divided into six semesters. The program focuses on Tamil language studies, literature analysis, cultural studies, and linguistics, helping students build strong foundations for careers in teaching, media, writing, and research.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl md:text-2xl font-bold text-primary uppercase text-center" style={{ fontFamily: "var(--font-collegiate)" }}>
              Curriculum Offered by the Best BA Tamil College in Chennai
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
        </div>
      </section>

      {/* ══ SECTION 4: CAREER OPPORTUNITIES ══ */}
      <section className="py-20 md:py-24 bg-slate-50/50 border-y border-slate-150/70">
        <div className="max-w-[1200px] mx-auto px-6 space-y-10">
          <div className="space-y-4 max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-extrabold text-primary uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              Career Opportunities After BA Tamil in Chennai
            </h2>
            <p className="text-slate-550 text-sm md:text-base leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              Graduating from the best BA Tamil college in Chennai opens a wide range of career opportunities in education, media, cultural organizations, and government sectors.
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
                Start your literary journey today
              </span>
              <p className="text-slate-600 text-xs md:text-sm">
                Get admissions support and secure your seat in our BA Tamil program.
              </p>
            </div>
            <Link 
              href="/admission-form" 
              className="px-8 py-3.5 bg-primary text-white hover:bg-gold hover:text-primary text-xs font-black uppercase tracking-wider rounded-xl transition-all duration-300 text-center shadow-md shrink-0"
              style={{ fontFamily: "var(--font-ui)" }}
            >
              Apply for BA Tamil admission now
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
              About SMASC - BA Tamil College in Chennai
            </h2>
            <p className="text-slate-650 text-sm md:text-base leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              Sri Muthukumaran Arts and Science College was established in 2001 by the Sri Muthukumaran Educational Trust under the leadership of Thiru. A. N. Radha Krishnan. Affiliated with the University of Madras, the college is recognized as one of the best BA Tamil literature colleges in Chennai, offering quality education in arts, science, commerce, and management programs. The college focuses on academic excellence, cultural education, and skill development to help students build successful careers.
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
              30+ Departments – the institution provides modern facilities, experienced faculty, and a supportive learning environment for students pursuing BA Tamil in Chennai.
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
                  Admission Open - Best BA Tamil Literature College in Chennai
                </h3>
                <p className="text-slate-550 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                  Admissions are now open for the BA Tamil course in Chennai at Sri Muthukumaran Arts and Science College, one of the best BA Tamil colleges in Chennai. Students passionate about Tamil language, literature, culture, and research are encouraged to apply.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-gold text-base shrink-0" />
                  <span className="text-slate-700 text-xs md:text-sm font-semibold" style={{ fontFamily: "var(--font-ui)" }}>Experienced Tamil faculty members</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-gold text-base shrink-0" />
                  <span className="text-slate-700 text-xs md:text-sm font-semibold" style={{ fontFamily: "var(--font-ui)" }}>Strong Tamil literature curriculum</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-gold text-base shrink-0" />
                  <span className="text-slate-700 text-xs md:text-sm font-semibold" style={{ fontFamily: "var(--font-ui)" }}>Cultural and literary research opportunities</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-gold text-base shrink-0" />
                  <span className="text-slate-700 text-xs md:text-sm font-semibold" style={{ fontFamily: "var(--font-ui)" }}>Career guidance and academic support</span>
                </div>
              </div>
            </div>
            
            <div className="w-full lg:w-[40%] flex flex-col justify-center items-center lg:items-stretch gap-4 shrink-0 lg:border-l lg:border-slate-100 lg:pl-10">
              <Link 
                href="/admission-form" 
                className="w-full px-8 py-4 bg-primary hover:bg-gold text-white hover:text-primary text-xs font-black uppercase tracking-wider rounded-xl transition-all duration-300 shadow-md text-center"
                style={{ fontFamily: "var(--font-ui)" }}
              >
                Apply Now for BA Tamil Admission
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
            <EnrollmentShortForm defaultCourse="BA Tamil" defaultShift="Shift II" />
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
                FAQ – BA Tamil College in Chennai
              </h2>
              <p className="text-slate-500 text-xs md:text-sm leading-relaxed max-w-xl font-medium" style={{ fontFamily: "var(--font-sans)" }}>
                Got questions about our BA Tamil Literature program? Here are the key details to help you start your academic journey.
              </p>
            </div>
            <FAQAccordion faqs={faqs} theme="light" />
          </div>
        </div>
      </section>
    </main>
  );
}
