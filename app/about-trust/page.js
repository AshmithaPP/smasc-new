"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { FaTrophy, FaMicroscope, FaHandshake, FaChevronDown } from "react-icons/fa";
import WordReveal from "@/components/ui/WordReveal";
import styles from "./AboutTrust.module.css";


const institutions = [
  { name: "Sri Muthukumaran Arts and Science College (SMASC)", href: "https://www.smasc.edu.in/" },
  { name: "Sri Muthukumaran Institute of Technology (SMIT)", href: "https://smit.edu.in/" },
  { name: "Sri Muthukumaran College of Education", href: "https://www.smce-education.ac.in/" },
  { name: "Mangadu Public School", href: "https://mps.edu.in/" },
  { name: "Thiru Seven Hills Polytechnic College", href: "https://tshp.edu.in/" },
];

const coreValues = [
  { 
    label: "Excellence", 
    body: "Striving for the highest standards in teaching, research, and community service.",
    image: "/images/campus/physics-lab.jpg"
  },
  { 
    label: "Integrity", 
    body: "Upholding ethical practices and honesty in all endeavors.",
    image: "/images/campus/computer-lab.jpg"
  },
  { 
    label: "Inclusiveness", 
    body: "Ensuring that education is accessible to students from all backgrounds.",
    image: "/images/campus/library.jpg"
  },
  { 
    label: "Innovation", 
    body: "Encouraging creativity and critical thinking in solving real-world problems.",
    image: "/images/campus/smart-classes.jpg"
  },
  { 
    label: "Social Responsibility", 
    body: "Instilling a sense of duty towards the community and environment in students.",
    image: "/images/campus/sports.jpg"
  },
];

const achievements = [
  { icon: "FaTrophy", title: "Academic Excellence", body: "Students have achieved top results in university exams and competitive entrance tests." },
  { icon: "FaMicroscope", title: "Research and Development", body: "The institution has a strong research culture, leading to publications in reputable journals and significant contributions to various fields." },
  { icon: "FaHandshake", title: "Community Engagement", body: "The institution has made a positive impact on local communities through outreach programs, providing essential services like education, healthcare, and more." },
];

const futurePlans = [
  { step: "01", title: "Establishing New Institutions", body: "Expanding our network of schools and colleges to serve a wider community." },
  { step: "02", title: "Enhancing Infrastructure", body: "Continuously upgrading our facilities to provide state-of-the-art learning environments for our students." },
  { step: "03", title: "Strengthening Industry Collaborations", body: "Fostering robust partnerships with industry leaders to enhance practical training and job opportunities for our students." },
  { step: "04", title: "Promoting Global Learning", body: "Encouraging international collaborations, student exchange programs, and a global perspective on education to foster a worldwide network of learners." },
];

const IconMap = {
  FaTrophy: FaTrophy,
  FaMicroscope: FaMicroscope,
  FaHandshake: FaHandshake,
};

export default function AboutTrustPage() {
  const [activeValue, setActiveValue] = useState(0);

  return (
    <main className="text-slate-800 bg-white min-h-screen overflow-hidden">

      {/* ══ HERO ══ full-bleed campus photo */}
      <section className={styles.hero}>
        <Image
          src="/images/campus/our-campus.jpg"
          alt="Sri Muthukumaran Educational Trust Campus"
          fill priority sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "center 30%" }}
        />
        <div className={styles.heroOverlay} />
        <div className="max-w-[1200px] mx-auto px-6 w-full relative z-10 py-10 flex flex-col justify-between h-full box-border">
          <div className="flex justify-start w-full mb-7">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About Us" }, { label: "About Trust" }]} />
          </div>
          <div className="w-full pb-16">
            <p className="text-gold text-xs font-extrabold tracking-widest uppercase mb-4 block" style={{ fontFamily: "var(--font-ui)" }}>
              Sri Muthukumaran Educational Trust · Est. 1984
            </p>
            <h1 className={`text-white text-5xl md:text-7xl font-bold mb-5 tracking-tight uppercase ${styles.collegiateText}`}>
              About The Trust
            </h1>
            <p className="text-white/70 text-base md:text-lg max-w-[520px] leading-relaxed mb-12">
              A Public Charitable and Educational Trust — built on the singular aim of spreading quality education.
            </p>
            <div className="flex items-center flex-wrap bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl py-5 px-0 w-fit">
              <div className="text-center px-8">
                <strong className={`block text-gold text-2xl md:text-3xl font-extrabold ${styles.collegiateText}`}>1984</strong>
                <span className="block text-white/60 text-[10px] font-bold tracking-widest mt-1 uppercase" style={{ fontFamily: "var(--font-ui)" }}>Trust Founded</span>
              </div>
              <div className="w-[1px] h-10 bg-white/20 hidden md:block" />
              <div className="text-center px-8">
                <strong className={`block text-gold text-2xl md:text-3xl font-extrabold ${styles.collegiateText}`}>2001</strong>
                <span className="block text-white/60 text-[10px] font-bold tracking-widest mt-1 uppercase" style={{ fontFamily: "var(--font-ui)" }}>SMASC Established</span>
              </div>
              <div className="w-[1px] h-10 bg-white/20 hidden md:block" />
              <div className="text-center px-8">
                <strong className={`block text-gold text-2xl md:text-3xl font-extrabold ${styles.collegiateText}`}>5</strong>
                <span className="block text-white/60 text-[10px] font-bold tracking-widest mt-1 uppercase" style={{ fontFamily: "var(--font-ui)" }}>Institutions</span>
              </div>
              <div className="w-[1px] h-10 bg-white/20 hidden md:block" />
              <div className="text-center px-8">
                <strong className={`block text-gold text-2xl md:text-3xl font-extrabold ${styles.collegiateText}`}>
                  <AnimatedCounter end={40} suffix="+" />
                </strong>
                <span className="block text-white/60 text-[10px] font-bold tracking-widest mt-1 uppercase" style={{ fontFamily: "var(--font-ui)" }}>Years of Excellence</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ SECTION 2: ABOUT THE TRUST ══ with slide animations */}
      <section className="bg-white py-24 relative overflow-hidden">
        {/* Faded Crest Logo Watermark in background */}
        <div className={styles.watermarkLogo}>
          <Image
            src="/images/logo/smasc-logo-crest.png"
            alt="SMASC Crest Logo Watermark"
            fill
            sizes="380px"
            className="object-contain pointer-events-none select-none"
          />
        </div>

        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            
            {/* Left side: Showcase Image Frame (Slide Left) */}
            <div className={`lg:col-span-5 relative flex flex-col gap-4 w-full h-full ${styles.slideLeft}`}>
              <div className="grid grid-cols-2 gap-4 h-full">
                {/* Card 1: Founder */}
                <div className="relative h-full min-h-[300px] rounded-[24px] overflow-hidden bg-white border border-slate-100 shadow-[0_10px_35px_rgba(0,28,69,0.04)] group">
                  <Image
                    src="/images/about/foundermanagingTrustee.jpg"
                    alt="Thiru A.N Radhakrishnan - Founder Managing Trustee"
                    fill
                    sizes="(max-width: 900px) 50vw, 22vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    priority
                  />
                  {/* Navy/Gold dynamic banner */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#000e23] via-[#000e23]/80 to-transparent pt-8 pb-4 px-4 text-center">
                    <p className="text-white text-[11px] font-black uppercase tracking-wide leading-snug">
                      Thiru A.N Radhakrishnan
                    </p>
                    <p className="text-gold text-[8px] font-bold uppercase tracking-wider mt-0.5">
                      Founder Managing Trustee
                    </p>
                  </div>
                </div>

                {/* Card 2: Chairperson */}
                <div className="relative h-full min-h-[300px] rounded-[24px] overflow-hidden bg-white border border-slate-100 shadow-[0_10px_35px_rgba(0,28,69,0.04)] group">
                  <Image
                    src="/images/about/chairperson.jpg"
                    alt="Mrs. Gomathi Radhakrishnan - Chairperson"
                    fill
                    sizes="(max-width: 900px) 50vw, 22vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    priority
                  />
                  {/* Navy/Gold dynamic banner */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#000e23] via-[#000e23]/80 to-transparent pt-8 pb-4 px-4 text-center">
                    <p className="text-white text-[11px] font-black uppercase tracking-wide leading-snug">
                      Mrs. Gomathi Radhakrishnan
                    </p>
                    <p className="text-gold text-[8px] font-bold uppercase tracking-wider mt-0.5">
                      Chairperson
                    </p>
                  </div>
                </div>
              </div>

              {/* Legacy Badge overlapping the two cards at the bottom */}
              <div className="absolute -bottom-3 -left-3 bg-gold text-primary font-black uppercase tracking-widest text-[9px] px-4 py-2 rounded-full shadow-lg border border-white/20 z-20">
                40+ Years of Legacy
              </div>
            </div>

            {/* Right side: Editorial text with collegiate headers (Slide Right) */}
            <div className={`lg:col-span-7 space-y-6 ${styles.slideRight}`}>
              <h2 
                className="text-3xl md:text-4xl font-bold text-primary tracking-tight uppercase leading-tight"
                style={{ fontFamily: "var(--font-collegiate)" }}
              >
                Sri Muthukumaran Educational Trust
              </h2>
              
              <div className="space-y-4 text-slate-500 text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                <p>
                  Sri Muthukumaran Educational Trust was established in the year <strong>1984</strong> as a Public Charitable and Educational Trust. Founded with a noble and clean vision to promote qualitative education across Chennai, the Trust functions with dedicated trustees who operate with no profit motive.
                </p>
                <p>
                  Under the visionary leadership of <strong>Thiru. A.N. Radhakrishnan</strong>, Managing Trustee, the Trust established Sri Muthukumaran Arts and Science College in <strong>2001</strong>. Today, the college stands as a private, self-financed institution approved by the Government of Tamil Nadu and affiliated with the University of Madras, providing state-of-the-art facilities and a values-based holistic education.
                </p>
              </div>

              <div className="pt-2">
                <Link href="#institutions" className={styles.discoverBtn}>
                  Discover Our Institutions &rarr;
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ══ EDUCATIONAL INSTITUTIONS ══ full-bleed navy with modern two-column layout */}
      <section id="institutions" className="bg-primary py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column - Header Info (Slide Left) */}
            <div className={`lg:col-span-5 space-y-4 lg:sticky lg:top-28 ${styles.slideLeft}`}>
              <span className="inline-block text-gold text-[10px] font-extrabold tracking-widest uppercase bg-gold/10 px-3.5 py-1.5 rounded-full" style={{ fontFamily: "var(--font-ui)" }}>
                Our Network
              </span>
              <h2 className={`text-white text-3xl md:text-4xl font-bold tracking-tight uppercase leading-tight ${styles.collegiateText}`}>
                Educational Institutions
              </h2>
              <div className="h-1 w-20 bg-gold rounded-full" />
              <p className="text-white/60 text-sm leading-relaxed pt-2">
                Under the aegis of the Sri Muthukumaran Educational Trust, several prestigious institutions have been established to provide high-quality training from primary schooling to advanced professional engineering degrees.
              </p>
            </div>

            {/* Right Column - Row List Cards (Slide Right) */}
            <div className={`lg:col-span-7 flex flex-col ${styles.slideRight}`}>
              {institutions.map((inst, i) => (
                <a 
                  key={i} 
                  href={inst.href} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={`${styles.instLink} group`}
                >
                  <div className={styles.instRow}>
                    <div className="flex items-center gap-6">
                      <span className={`text-gold text-sm font-extrabold tracking-wider ${styles.collegiateText}`}>
                        0{i + 1}
                      </span>
                      <span className="text-white text-base md:text-lg font-semibold group-hover:text-primary transition-colors duration-200">
                        {inst.name}
                      </span>
                    </div>
                    <span className={styles.instChevron}>➔</span>
                  </div>
                </a>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ══ CORE VALUES ══ with slideUp entry */}
      <section className="bg-white py-24 border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-6">
          
          {/* Header */}
          <div className="flex justify-between items-center mb-16 flex-wrap gap-4 border-b border-slate-200/80 pb-6">
            <div className="flex items-center gap-6">
              <h2 className={`text-primary text-3xl md:text-4xl font-bold tracking-tight uppercase ${styles.collegiateText}`}>
                Core Values
              </h2>
              <div className="h-[2px] w-24 bg-slate-200 hidden sm:block" />
            </div>
          
          </div>

          {/* Container card (fadeInUp) */}
          <div className={`bg-primary border border-white/5 rounded-[32px] p-8 lg:p-12 shadow-[0_20px_50px_rgba(0,28,69,0.12)] relative overflow-visible max-w-[1050px] mx-auto ${styles.fadeInUp}`}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-center">
              
              {/* Left Side: Overlapping Portrait Image Frame (Slide Left) */}
              <div className="lg:col-span-5 relative aspect-[4/5] rounded-[24px] overflow-hidden bg-slate-800 shadow-lg w-full lg:ml-[-64px] lg:my-[-32px] z-20 border border-white/10">
                {coreValues.map((v, i) => (
                  <div 
                    key={i} 
                    className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                      activeValue === i ? "opacity-100 z-10" : "opacity-0 z-0"
                    }`}
                  >
                    <Image
                      src={v.image}
                      alt={v.label}
                      fill
                      sizes="(max-width: 900px) 100vw, 40vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#000e23]/30 to-transparent z-10" />
                  </div>
                ))}
              </div>

              {/* Right Side: List of items (Slide Right) */}
              <div className="lg:col-span-7 lg:pl-16 relative flex flex-col justify-between h-full pt-8 lg:pt-0">
                <div className="space-y-4">
                  {coreValues.map((v, i) => (
                    <div 
                      key={i} 
                      className="relative flex items-center gap-6 py-4 cursor-pointer border-b border-white/10 last:border-b-0 group"
                      onMouseEnter={() => setActiveValue(i)}
                      onClick={() => setActiveValue(i)}
                    >
                      {/* Active Connecting horizontal gold line */}
                      {activeValue === i && (
                        <div className="absolute left-[-64px] w-12 h-[2px] bg-gold hidden lg:block z-30 animate-pulse" />
                      )}

                      {/* Large Index Number */}
                      <span 
                        className={`text-3xl md:text-4xl font-extrabold transition-colors duration-300 w-12 shrink-0 ${
                          activeValue === i ? "text-gold" : "text-white/20 group-hover:text-white/40"
                        }`}
                        style={{ fontFamily: "var(--font-collegiate)" }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>

                      {/* Text details */}
                      <div className="space-y-0.5">
                        <h3 
                          className={`text-lg font-bold transition-colors duration-300 ${
                            activeValue === i ? "text-white" : "text-white/50 group-hover:text-white/70"
                          }`}
                          style={{ fontFamily: "var(--font-collegiate)" }}
                        >
                          {v.label}
                        </h3>
                        <p className={`text-white/80 text-xs md:text-sm leading-relaxed transition-all duration-300 ${
                          activeValue === i ? "opacity-100 visible h-auto" : "opacity-0 h-0 overflow-hidden"
                        }`} style={{ fontFamily: "var(--font-sans)" }}>
                          {v.body}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bouncing gold chevron */}
                <div className="flex justify-center pt-6 text-gold">
                  <FaChevronDown className="animate-bounce text-base" />
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ══ ACHIEVEMENTS ══ with slide animations */}
      <section className="bg-white py-24 border-t border-slate-100">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-16 items-start">
          
          {/* Left Column (Slide Left) */}
          <div className={`md:col-span-4 sticky top-28 ${styles.slideLeft}`}>
            <span className="inline-block text-primary text-[10px] font-extrabold tracking-widest uppercase bg-primary/5 px-3.5 py-1.5 rounded-full mb-4 w-fit" style={{ fontFamily: "var(--font-ui)" }}>
              What We've Built
            </span>
            <h2 className={`text-primary text-3xl md:text-4xl font-bold mb-3 tracking-tight uppercase ${styles.collegiateText}`}>
              Achievements
            </h2>
            <p className="text-slate-500 leading-relaxed text-sm mt-4">
              Decades of dedicated effort have yielded transformative results across academics, research, and community.
            </p>
          </div>

          {/* Right Column (Slide Right) */}
          <div className={`md:col-span-8 flex flex-col gap-6 ${styles.slideRight}`}>
            {achievements.map((a, i) => {
              const Icon = IconMap[a.icon];
              return (
                <div key={i} className={styles.achCard}>
                  <span className="flex-shrink-0 flex items-center justify-center p-3.5 bg-primary/5 text-primary rounded-2xl h-14 w-14">
                    {Icon ? <Icon style={{ fontSize: "28px" }} /> : null}
                  </span>
                  <div>
                    <h3 className={`text-primary text-lg font-bold mb-2 ${styles.collegiateText}`}>{a.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{a.body}</p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ══ FUTURE PLANS ══ with slide animations */}
      <section className="relative py-24 min-h-[620px] flex items-center overflow-hidden border-t border-slate-100">
        <Image
          src="/images/campus/library.jpg"
          alt="Future Plans Background"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#000e23]/95 via-[#000e23]/75 to-[#000e23]/40 z-1" />

        <div className="max-w-[1200px] mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column (Slide Left) */}
          <div className={`lg:col-span-6 flex flex-col justify-center ${styles.slideLeft}`}>
            <span className="inline-block text-gold text-[10px] font-extrabold tracking-widest uppercase bg-white/10 px-3.5 py-1.5 rounded-full mb-4 w-fit" style={{ fontFamily: "var(--font-ui)" }}>
              Where We're Headed
            </span>
            <h2 className={`text-white text-3xl md:text-5xl font-bold mb-4 tracking-tight uppercase ${styles.collegiateText}`}>
              Future Plans
            </h2>
            <p className="text-white/80 text-sm leading-relaxed max-w-[460px]">
              The Sri Muthukumaran Educational Trust is dedicated to perpetuating its legacy of excellence in education. Our future plans include:
            </p>
          </div>

          {/* Right Column (Slide Right) */}
          <div className={`lg:col-span-6 flex justify-center lg:justify-end ${styles.slideRight}`}>
            <div className={styles.futureOverlapCard}>
              <div className={styles.futureOverlapCardInner}>
                <div className="space-y-6 max-h-[420px] overflow-y-auto pr-2 custom-scrollbar">
                  {futurePlans.map((p, i) => (
                    <div key={i} className="border-b border-white/10 last:border-b-0 pb-4 last:pb-0">
                      <span className="text-gold text-[11px] font-bold block mb-1 uppercase tracking-wider">Plan {p.step}</span>
                      <h4 className={`text-white text-sm font-bold mb-1.5 ${styles.collegiateText}`}>{p.title}</h4>
                      <p className="text-white/70 text-xs leading-relaxed">{p.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ══ CONCLUSION ══ Simple text-based conclusion (matches about-college style) */}
      <section className="bg-white py-16 text-center border-t border-slate-100">
        <div className="max-w-[800px] mx-auto px-6">
          <p className="text-slate-600 italic text-base md:text-lg leading-relaxed mb-6" style={{ fontFamily: "var(--font-serif)" }}>
            <WordReveal text="&ldquo; Sri Muthukumaran Arts and Science College remains dedicated to its mission of providing quality education and fostering the overall development of its students. With a strong foundation and a forward-looking approach, the college is poised to continue its legacy of excellence in education. &rdquo;" />
          </p>
          <cite className="text-primary text-xs font-bold uppercase tracking-wider not-italic block" style={{ fontFamily: "var(--font-ui)" }}>
            — MANAGING TRUSTEE &amp; BOARD OF DIRECTORS
          </cite>
        </div>
      </section>

    </main>
  );
}
