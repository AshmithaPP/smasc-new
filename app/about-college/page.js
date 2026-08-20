import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { 
  FaLightbulb, 
  FaGraduationCap, 
  FaGlobe, 
  FaUserCheck, 
  FaUsers, 
  FaHandsHelping, 
  FaAward, 
  FaChartLine 
} from "react-icons/fa";
import styles from "./AboutCollege.module.css";
import WordReveal from "@/components/ui/WordReveal";


export const metadata = {
  title: "About College | Sri Muthukumaran Arts and Science College",
  description:
    "Learn about Sri Muthukumaran Arts and Science College (SMASC), established in 2001. A premier private self-financing Arts and Science college approved by the Government of Tamil Nadu and affiliated with the University of Madras.",
};

export default function AboutCollegePage() {
  return (
    <main className="text-slate-800 bg-white min-h-screen">

      {/* ══ HERO ══ full-bleed campus image - background updated to smart-classes.jpg */}
      <section className={styles.hero}>
        <Image
          src="/images/campus/smart-classes.jpg"
          alt="Sri Muthukumaran Arts and Science College Campus"
          fill priority sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center 30%" }}
        />
        <div className={styles.heroOverlay} />
        <div className="max-w-[1200px] mx-auto px-6 w-full relative z-10 py-10 flex flex-col justify-between h-full box-border">
          <div className="flex justify-start w-full mb-7">
            <Breadcrumbs items={[
              { label: "Home", href: "/" },
              { label: "About Us" },
              { label: "About College" }
            ]} />
          </div>
          <div className="w-full pb-16">
            <p className="text-gold text-xs font-extrabold tracking-widest uppercase mb-4 block" style={{ fontFamily: "var(--font-ui)" }}>
              Sri Muthukumaran Arts and Science College · Est. 2001
            </p>
            <h1 className={`text-white text-5xl md:text-7xl font-bold mb-5 tracking-tight ${styles.collegiateText}`}>
              About College
            </h1>
            <p className="text-white/70 text-base md:text-lg max-w-[520px] leading-relaxed mb-12">
              A premier institution for higher learning, approved by the Government of Tamil Nadu &amp; affiliated with the University of Madras.
            </p>
            <div className="flex items-center flex-wrap bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl py-5 px-0 w-fit">
              <div className="text-center px-8">
                <strong className={`block text-gold text-2xl md:text-3xl font-extrabold ${styles.collegiateText}`}>2001</strong>
                <span className="block text-white/60 text-[10px] font-bold tracking-widest mt-1 uppercase" style={{ fontFamily: "var(--font-ui)" }}>Established</span>
              </div>
              <div className="w-[1px] h-10 bg-white/20 hidden md:block" />
              <div className="text-center px-8">
                <strong className={`block text-gold text-2xl md:text-3xl font-extrabold ${styles.collegiateText}`}>Madras</strong>
                <span className="block text-white/60 text-[10px] font-bold tracking-widest mt-1 uppercase" style={{ fontFamily: "var(--font-ui)" }}>University Affiliated</span>
              </div>
              <div className="w-[1px] h-10 bg-white/20 hidden md:block" />
              <div className="text-center px-8">
                <strong className={`block text-gold text-2xl md:text-3xl font-extrabold ${styles.collegiateText}`}>Govt TN</strong>
                <span className="block text-white/60 text-[10px] font-bold tracking-widest mt-1 uppercase" style={{ fontFamily: "var(--font-ui)" }}>Approved College</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ INTRO / ABOUT COLLEGE ══ split with full height cover image and reduced padding */}
      <section className="bg-white py-12 md:py-16">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <span className="inline-block text-primary text-[10px] font-extrabold tracking-widest uppercase bg-primary/5 px-3.5 py-1.5 rounded-full mb-4 w-fit" style={{ fontFamily: "var(--font-ui)" }}>
              Overview
            </span>
            <h2 className={`text-primary text-3xl md:text-4xl font-bold mb-5 tracking-tight leading-tight ${styles.collegiateText}`}>
              Sri Muthukumaran<br /><span className="italic text-[#003c57]">Arts &amp; Science College</span>
            </h2>
            <p className="text-slate-500 leading-relaxed text-base mb-4">
              Sri Muthukumaran Arts and Science College was established in <strong>2001</strong> by the Sri Muthukumaran Educational Trust. Under the able guidance of <strong>Thiru. A.N. Radha Krishnan</strong>, Managing Trustee, the college has flourished into a premier institution for higher education.
            </p>
            <p className="text-slate-500 leading-relaxed text-base">
              It is a private, self-financing Arts and Science College, approved by the Government of Tamil Nadu and affiliated with the University of Madras.
            </p>
          </div>
          {/* Cover image with shadow and stretch alignment */}
          <div className="lg:col-span-6 relative w-full min-h-[480px] lg:min-h-0 rounded-[24px] overflow-hidden bg-white border border-slate-200/50 shadow-[0_25px_60px_rgba(0,28,69,0.22)]">
            <Image
              src="/images/about/about-clg.png"
              alt="SMASC College Life"
              fill sizes="(max-width:900px) 100vw, 50vw"
              style={{ objectFit: "cover" }}
              priority
            />
          </div>
        </div>
      </section>

      {/* ══ AIM SECTION ══ dark corporate navy background */}
      <section className="bg-primary py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <span className="inline-block text-gold text-[10px] font-extrabold tracking-widest uppercase bg-gold/10 px-3.5 py-1.5 rounded-full mb-4" style={{ fontFamily: "var(--font-ui)" }}>
            Our Objective
          </span>
          <h2 className={`text-white text-3xl md:text-4xl font-bold mb-3 tracking-tight ${styles.collegiateText}`}>
            The Aim of our Institution
          </h2>
          <p className="text-white/70 text-base leading-relaxed max-w-[720px] mt-3 mb-14">
            The primary aim of Sri Muthukumaran Arts and Science College is to provide students with a supportive learning environment that fosters academic excellence, personal growth, and all-round development.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { 
                icon: FaLightbulb, 
                title: "Kindle Talent and Skills", 
                desc: "Encourage students to discover and nurture their inherent talents and skills." 
              },
              { 
                icon: FaGraduationCap, 
                title: "Develop Academic Potential", 
                desc: "Help students achieve their full academic potential through rigorous and engaging educational programs." 
              },
              { 
                icon: FaGlobe, 
                title: "Equip for Competition", 
                desc: "Prepare students to face a highly competitive world with confidence and competence." 
              },
              { 
                icon: FaUserCheck, 
                title: "Character Building", 
                desc: "Instill sound values of discipline, decorum, and social responsibility, ensuring that students develop into well-rounded individuals with strong character." 
              }
            ].map((aim, idx) => (
              <div key={idx} className={styles.aimCard}>
                <span className={styles.aimIconWrap}>
                  <aim.icon style={{ color: "var(--color-gold)", fontSize: "24px" }} />
                </span>
                <h3 className={`text-white text-base font-bold mb-3 ${styles.collegiateText}`}>{aim.title}</h3>
                <p className="text-white/60 text-xs leading-relaxed">{aim.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ EDUCATIONAL PROGRAMS ══ Highlighted with blue card overlays */}
      <section className="bg-white py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <span className="inline-block text-primary text-[10px] font-extrabold tracking-widest uppercase bg-primary/5 px-3.5 py-1.5 rounded-full mb-4" style={{ fontFamily: "var(--font-ui)" }}>
            Programs Offered
          </span>
          <h2 className={`text-primary text-3xl md:text-4xl font-bold mb-3 tracking-tight ${styles.collegiateText}`}>
            Educational Programs
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed max-w-[600px] mb-12">
            Sri Muthukumaran Arts and Science College offers a diverse range of undergraduate and postgraduate programs across various disciplines, including Arts, Science, Commerce, and Computer Science.
          </p>



          {/* Detailed Shift Listing Section - SIDE BY SIDE SHIFTS */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Shift I Container */}
            <div className="bg-primary border border-white/15 rounded-[32px] p-8 space-y-8 shadow-[0_20px_50px_rgba(0,28,69,0.25)] relative overflow-hidden">
              <div className="space-y-2">
                <span className="text-gold text-xs font-black uppercase tracking-widest block" style={{ fontFamily: "var(--font-ui)" }}>
                  Morning Session
                </span>
                <h3 className={`text-white text-2xl font-bold uppercase ${styles.collegiateText}`}>
                  Shift I Course Catalog
                </h3>
                <div className="h-1 w-16 bg-gold rounded-full" />
              </div>

              {/* UG Shift I */}
              <div className="space-y-4">
                <h4 className="text-white/70 font-extrabold text-xs tracking-wider uppercase" style={{ fontFamily: "var(--font-ui)" }}>
                  Undergraduate (U.G) Programmes
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { label: "B.A (English)", href: "/ba-english-course-chennai" },
                    { label: "B.Sc (Physics)", href: "/bsc-physics-course-chennai" },
                    { label: "B.Sc (Computer Science)", href: "/bsc-computer-science-course-chennai" },
                    { label: "B.Sc (Computer Science With AI)", href: "/b-sc-computer-science-with-artificial-intelligence" },
                    { label: "B.Sc (Visual Communication)", href: "/bsc-viscom-course-chennai" },
                    { label: "B.C.A (Computer Application)", href: "/bca-course-chennai" },
                    { label: "B.Com (General)", href: "/bcom-general-course-chennai" },
                    { label: "B.Com (Accounting & Finance)", href: "/bcom-accounting-finance-course-chennai" },
                    { label: "B.B.A (Business Administration)", href: "/bba-course-chennai" }
                  ].map((course, cIdx) => (
                    <li key={cIdx}>
                      <Link 
                        href={course.href}
                        className="text-white/90 hover:text-gold font-bold text-xs md:text-sm flex items-center gap-2.5 transition-colors duration-200 group"
                      >
                        <span className="w-1.5 h-1.5 bg-gold rounded-full shrink-0 group-hover:scale-125 transition-transform" />
                        <span className="hover:underline">{course.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* PG Shift I */}
              <div className="space-y-4 pt-4 border-t border-white/10">
                <h4 className="text-white/70 font-extrabold text-xs tracking-wider uppercase" style={{ fontFamily: "var(--font-ui)" }}>
                  Postgraduate (P.G) Programmes
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { label: "M.Com (General)", href: "/mcom-general-course-chennai" }
                  ].map((course, cIdx) => (
                    <li key={cIdx}>
                      <Link 
                        href={course.href}
                        className="text-white/90 hover:text-gold font-bold text-xs md:text-sm flex items-center gap-2.5 transition-colors duration-200 group"
                      >
                        <span className="w-1.5 h-1.5 bg-gold rounded-full shrink-0 group-hover:scale-125 transition-transform" />
                        <span className="hover:underline">{course.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Shift II Container */}
            <div className="bg-primary border border-white/15 rounded-[32px] p-8 space-y-8 shadow-[0_20px_50px_rgba(0,28,69,0.25)] relative overflow-hidden">
              <div className="space-y-2">
                <span className="text-gold text-xs font-black uppercase tracking-widest block" style={{ fontFamily: "var(--font-ui)" }}>
                  Afternoon Session
                </span>
                <h3 className={`text-white text-2xl font-bold uppercase ${styles.collegiateText}`}>
                  Shift II Course Catalog
                </h3>
                <div className="h-1 w-16 bg-gold rounded-full" />
              </div>

              {/* UG Shift II */}
              <div className="space-y-4">
                <h4 className="text-white/70 font-extrabold text-xs tracking-wider uppercase" style={{ fontFamily: "var(--font-ui)" }}>
                  Undergraduate (U.G) Programmes
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { label: "B.A (Tamil)", href: "/ba-tamil-college-chennai" },
                    { label: "B.Com (General)", href: "/bcom-general-course-chennai" },
                    { label: "B.Com (Corporate Secretaryship)", href: "/bcom-corporate-secretaryship-college-chennai" },
                    { label: "B.Com (Computer Application)", href: "/bcom-computer-applications-college-chennai" },
                    { label: "B.B.A (Business Administration)", href: "/bba-course-chennai" }
                  ].map((course, cIdx) => (
                    <li key={cIdx}>
                      <Link 
                        href={course.href}
                        className="text-white/90 hover:text-gold font-bold text-xs md:text-sm flex items-center gap-2.5 transition-colors duration-200 group"
                      >
                        <span className="w-1.5 h-1.5 bg-gold rounded-full shrink-0 group-hover:scale-125 transition-transform" />
                        <span className="hover:underline">{course.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ══ INFRASTRUCTURE & FACILITIES ══ Highlighted in Corporate Blue */}
      <section className="bg-primary py-24">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-stretch">
          {/* Stretched left container fully covered by the image */}
          <div className="lg:col-span-5 relative w-full min-h-[480px] lg:min-h-0 rounded-[24px] overflow-hidden bg-white border border-white/10 shadow-[0_25px_60px_rgba(0,28,69,0.22)] lg:order-1 order-2">
            <Image
              src="/images/about/about-clg2.jpg"
              alt="SMASC College Infrastructure"
              fill sizes="(max-width:900px) 100vw, 45vw"
              style={{ objectFit: "cover" }}
            />
          </div>
          {/* Right text layout in white & gold */}
          <div className="lg:col-span-7 flex flex-col justify-center lg:order-2 order-1">
            <span className="inline-block text-gold text-[10px] font-extrabold tracking-widest uppercase bg-white/10 px-3.5 py-1.5 rounded-full mb-4 w-fit" style={{ fontFamily: "var(--font-ui)" }}>
              Infrastructure
            </span>
            <h2 className={`text-white text-3xl md:text-4xl font-bold mb-5 tracking-tight ${styles.collegiateText}`}>
              Facilities &amp; Campus
            </h2>
            <p className="text-white/80 leading-relaxed text-base mb-4">
              The college is equipped with state-of-the-art facilities to support academic and extracurricular pursuits.
            </p>
            <p className="text-white/80 leading-relaxed text-base">
              Our campus features modern, spacious classrooms, fully equipped laboratories for practical learning, a vast library stocked with academic books and digital resources, and well-maintained facilities for sports and recreation.
            </p>
          </div>
        </div>
      </section>

      {/* ══ HIGHLIGHTS GRID ══ Highlighted with blue card overlays */}
      <section className="bg-white py-24 border-t border-slate-200">
        <div className="max-w-[1200px] mx-auto px-6">
          <span className="inline-block text-primary text-[10px] font-extrabold tracking-widest uppercase bg-primary/5 px-3.5 py-1.5 rounded-full mb-4" style={{ fontFamily: "var(--font-ui)" }}>
            Highlights
          </span>
          <h2 className={`text-primary text-3xl md:text-4xl font-bold mb-12 tracking-tight ${styles.collegiateText}`}>
            Core Pillars of Excellence
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                icon: FaUsers,
                title: "Experienced Faculty",
                desc: "The college boasts a team of highly qualified and experienced faculty members dedicated to providing quality education and mentoring students."
              },
              {
                icon: FaHandsHelping,
                title: "Student Support Services",
                desc: "The college offers various support services, including career counseling, extracurricular activities, and professional counseling, to ensure the holistic development of students."
              },
              {
                icon: FaAward,
                title: "Achievements & Recognitions",
                desc: "The college has achieved numerous milestones, including academic excellence, significant research contributions, and active community engagement."
              },
              {
                icon: FaChartLine,
                title: "Future Plans",
                desc: "The college is committed to continuous improvement and future growth, with plans to expand programs, upgrade infrastructure, and establish global collaborations."
              }
            ].map((high, idx) => (
              <div key={idx} className={styles.highCard}>
                <span className={styles.highIconWrap}>
                  <high.icon style={{ color: "var(--color-gold)", fontSize: "22px" }} />
                </span>
                <div>
                  <h3 className={`text-white text-base font-bold mb-2 ${styles.collegiateText}`}>{high.title}</h3>
                  <p className="text-white/75 text-sm leading-relaxed">{high.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CONCLUSION ══ Simple text-based conclusion */}
      <section className="bg-white py-16 text-center border-t border-slate-100">
        <div className="max-w-[800px] mx-auto px-6">
          <p className="text-slate-600 italic text-base md:text-lg leading-relaxed mb-6" style={{ fontFamily: "var(--font-serif)" }}>
            <WordReveal text="“ Sri Muthukumaran Arts and Science College remains dedicated to its mission of providing quality education and fostering the overall development of its students. With a strong foundation and a forward-looking approach, the college is poised to continue its legacy of excellence in education. ”" />
          </p>
          <cite className="text-primary text-xs font-bold uppercase tracking-wider not-italic block" style={{ fontFamily: "var(--font-ui)" }}>
            — MANAGING TRUSTEE &amp; BOARD OF DIRECTORS
          </cite>
        </div>
      </section>

    </main>
  );
}
