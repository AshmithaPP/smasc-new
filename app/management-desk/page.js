"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import styles from "./ManagementDesk.module.css";

const leaders = [
  { id: "leader-meenakshi", initial: "MA", name: "Tmt. D. Meenakshi Ammal", role: "Founder Chairperson" },
  { id: "leader-radhakrishnan", initial: "RK", name: "Thiru A.N Radhakrishnan", role: "Founder Managing Trustee" },
  { id: "leader-gomathi", initial: "GR", name: "Mrs. Gomathi Radhakrishnan", role: "Chairperson" },
  { id: "leader-premalatha", initial: "PR", name: "Dr. R. Premalatha Kanikannan", role: "Trustee" },
  { id: "leader-gautam", initial: "GS", name: "Dr. K.P. Gautam Srinivas", role: "Correspondent" },
  { id: "leader-arvind", initial: "AS", name: "Dr. K.P. Arvind Srinivas", role: "Managing Director" },
  { id: "leader-shantha", initial: "SH", name: "Dr. V. Shantha", role: "Principal" },
];

export default function ManagementDeskPage() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showSideNav, setShowSideNav] = useState(false);
  const [activeLeader, setActiveLeader] = useState("");

  // Trigger scroll-reveal animations via IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
          }
        });
      },
      { threshold: 0.15 }
    );

    const elements = document.querySelectorAll(".scroll-reveal");
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  // Handle scroll events for visibility and active status highlights (Scroll Spy)
  useEffect(() => {
    const handleScroll = () => {
      // Calculate hero height (90vh)
      const heroHeight = window.innerHeight * 0.8;
      
      // Toggle visibility states
      setShowScrollTop(window.scrollY > 400);
      setShowSideNav(window.scrollY > heroHeight);

      // Scroll Spy logic to active leader section in viewport center
      let currentActive = "";
      for (const leader of leaders) {
        const element = document.getElementById(leader.id);
        if (element) {
          const rect = element.getBoundingClientRect();
          // Leader is considered active when their section overlaps the upper-middle region of the viewport
          if (rect.top <= window.innerHeight * 0.45 && rect.bottom >= window.innerHeight * 0.3) {
            currentActive = leader.id;
            break;
          }
        }
      }
      setActiveLeader(currentActive);
    };

    window.addEventListener("scroll", handleScroll);
    // Initialize immediately on mount
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="text-slate-800 bg-white min-h-screen overflow-hidden">

      {/* ══ HERO ══ full-bleed campus image */}
      <section className={styles.hero}>
        <Image
          src="/images/campus/our-campus.jpg"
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
              { label: "Management Desk" }
            ]} />
          </div>
          <div className="w-full pb-16">
            <p className="text-gold text-xs font-extrabold tracking-widest uppercase mb-4 block" style={{ fontFamily: "var(--font-ui)" }}>
              Governance &amp; Leadership
            </p>
            <h1 className={`text-white text-5xl md:text-7xl font-bold mb-5 tracking-tight ${styles.collegiateText}`}>
              Management Desk
            </h1>
            <p className="text-white/70 text-base md:text-lg max-w-[520px] leading-relaxed mb-12">
              Guided by a vision of transformation through education and character building for generations to come.
            </p>
          </div>
        </div>
      </section>

      {/* ══ STICKY FLOATING SIDE NAVIGATION (Smooth Scroll Indicators with Spy Highlighting) ══ */}
      {showSideNav && (
        <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden xl:flex flex-col gap-4 items-center bg-white/85 backdrop-blur-md border border-slate-200/80 p-3.5 rounded-full shadow-[0_12px_40px_rgba(0,0,0,0.08)] animate-fadeIn">
          {leaders.map((leader, index) => {
            const isActive = activeLeader === leader.id;
            return (
              <button
                key={index}
                onClick={() => {
                  document.getElementById(leader.id)?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`${styles.navBtn} ${isActive ? styles.activeBtn : ""} relative group`}
              >
                {leader.initial}
                
                {/* Tooltip */}
                <div className="absolute right-14 bg-primary text-white text-[11px] font-bold py-2.5 px-4 rounded-xl opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap shadow-xl border border-white/10 flex flex-col gap-0.5 items-end">
                  <span className="text-white font-serif">{leader.name}</span>
                  <span className="text-gold text-[9px] uppercase tracking-wider font-extrabold">{leader.role}</span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* ══ SCROLL TO TOP FLOATING BUTTON ══ */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full bg-primary hover:bg-gold text-gold hover:text-primary flex items-center justify-center shadow-[0_10px_25px_rgba(0,28,69,0.3)] transition-all duration-300 border border-white/10 hover:-translate-y-1"
          title="Scroll to Top"
        >
          <span className="text-base font-bold">▲</span>
        </button>
      )}

      {/* ══ LEADER 1: Founder Chairperson (Left Image, Right Text) ══ */}
      <section id="leader-meenakshi" className="bg-white py-24 border-b border-slate-100/60">
        <div className="w-full max-w-[1650px] mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column: Leader Card */}
            <div className={`lg:col-span-4 flex justify-center lg:sticky lg:top-28 scroll-reveal ${styles.scrollRevealLeft}`}>
              <div className={styles.leaderCard}>
                <div className={styles.leaderImageWrapper}>
                  <Image
                    src="/images/about/founderChairperson.jpg"
                    alt="Tmt. D. Meenakshi Ammal"
                    fill
                    sizes="380px"
                    style={{ objectFit: "cover" }}
                    priority
                  />
                </div>
                <div className={styles.leaderInfoBand}>
                  <h3 className={styles.leaderName}>Tmt. D. Meenakshi Ammal</h3>
                  <p className={styles.leaderDesignation}>Founder Chairperson</p>
                </div>
                <div className={styles.leaderDetailsArea}>
                  <div className={styles.detailItem}>
                    <span className={styles.detailLabel}>Affiliation</span>
                    <span className={styles.detailValue}>Sri Muthukumaran Arts &amp; Science College</span>
                  </div>
                  <div className={styles.detailItem}>
                    <span className={styles.detailLabel}>Location</span>
                    <span className={styles.detailValue}>Chennai, India</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Message Content */}
            <div className={`lg:col-span-8 space-y-6 scroll-reveal ${styles.scrollRevealRight}`}>
              <div className="space-y-2">
                <span className="text-gold text-xs font-black uppercase tracking-widest block" style={{ fontFamily: "var(--font-ui)" }}>
                  Inspirational Message
                </span>
                <h2 className={`text-primary text-3xl md:text-4xl font-bold uppercase leading-tight ${styles.collegiateText}`}>
                  Transformation Through Education
                </h2>
                <div className="h-1 w-16 bg-gold rounded-full" />
              </div>
              <div className="text-slate-600 text-sm md:text-base leading-relaxed space-y-4 font-sans">
                <p className="font-bold text-slate-800">
                  Dear Students, Parents, and Esteemed Members of the Sri Muthukumaran Arts and Science College Community,
                </p>
                <p>
                  I am honored to welcome you to our esteemed institution, where we are dedicated to upholding the philosophy of Swamy Vivekananda. We firmly believe that education serves as the manifestation of the inherent perfection within each individual. With this belief at our core, we have embraced the motto <strong>"Transformation through Education."</strong>
                </p>
                <p>
                  At Sri Muthukumaran Arts and Science College, we strive to provide a transformative educational experience. Our focus lies in cultivating a harmonious blend of cutting-edge infrastructure and a team of dedicated and competent educators. Through our engineering and management programs, we aim to instill in our students a sense of creativity and social responsibility.
                </p>
                <p>
                  We assure each and every one of you who chooses to embark on this educational journey with us that you will undergo a profound transformation. Our goal is to nurture individuals who not only excel academically but also emerge as wholesome assets to society.
                </p>
                <p>
                  Together, let us embark on this journey of growth, exploration, and transformation, as we work towards building a brighter future for ourselves and for the world.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ══ LEADER 2: Founder Managing Trustee (Right Image, Left Text) ══ */}
      <section id="leader-radhakrishnan" className="bg-white py-24 border-b border-slate-100/60">
        <div className="w-full max-w-[1650px] mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column: Message Content */}
            <div className={`lg:col-span-8 order-2 lg:order-1 space-y-6 scroll-reveal ${styles.scrollRevealLeft}`}>
              <div className="space-y-2">
                <span className="text-gold text-xs font-black uppercase tracking-widest block" style={{ fontFamily: "var(--font-ui)" }}>
                  Words of Vision
                </span>
                <h2 className={`text-primary text-3xl md:text-4xl font-bold uppercase leading-tight ${styles.collegiateText}`}>
                  Temple of Qualitative Learning
                </h2>
                <div className="h-1 w-16 bg-gold rounded-full" />
              </div>
              <div className="text-slate-600 text-sm md:text-base leading-relaxed space-y-4 font-sans">
                <p className="font-bold text-slate-800">
                  Dear Students, Parents, and Esteemed Members of the Sri Muthukumaran Arts and Science College Community,
                </p>
                <p>
                  It is with great pleasure that I extend a warm welcome to each and every one of you to our esteemed institution, which we proudly refer to as the temple of education.
                </p>
                <p>
                  At Sri Muthukumaran Arts and Science College, we have meticulously crafted an educational ecosystem that is designed to nurture and challenge the innovative and creative minds of today's millennium students. In alignment with the visionary ideals of the late <strong>Dr. A.P.J. Abdul Kalam</strong>, we believe in providing education as an endless journey filled with knowledge and enlightenment.
                </p>
                <div className={styles.leaderQuoteBlock}>
                  <p>
                    "When learning is purposeful, creativity blossoms. When creativity blossoms, thinking emanates. When thinking emanates, knowledge is fully lit. When knowledge is lit, economy flourishes."
                  </p>
                  <cite className="block text-[10px] font-bold text-gold mt-2 uppercase tracking-wide not-italic">
                    — Dr. A.P.J. Abdul Kalam
                  </cite>
                </div>
                <p>
                  These words resonate deeply with our educational philosophy at Sri Muthukumaran Arts and Science College. We are committed to providing education that is intricately intertwined with creativity, critical thinking, knowledge, and prosperity.
                </p>
                <p>
                  I invite you to join us on this enriching journey of learning and discovery. Together, let us strive to create a brighter future for ourselves and for generations to come.
                </p>
              </div>
            </div>

            {/* Right Column: Leader Card */}
            <div className={`lg:col-span-4 order-1 lg:order-2 flex justify-center lg:sticky lg:top-28 scroll-reveal ${styles.scrollRevealRight}`}>
              <div className={styles.leaderCard}>
                <div className={styles.leaderImageWrapper}>
                  <Image
                    src="/images/about/foundermanagingTrustee.jpg"
                    alt="Thiru A.N Radhakrishnan"
                    fill
                    sizes="380px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div className={styles.leaderInfoBand}>
                  <h3 className={styles.leaderName}>Thiru A.N Radhakrishnan</h3>
                  <p className={styles.leaderDesignation}>Founder Managing Trustee</p>
                </div>
                <div className={styles.leaderDetailsArea}>
                  <div className={styles.detailItem}>
                    <span className={styles.detailLabel}>Qualifications</span>
                    <span className={styles.detailValue}>M.A., D.Com</span>
                  </div>
                  <div className={styles.detailItem}>
                    <span className={styles.detailLabel}>Location</span>
                    <span className={styles.detailValue}>Chennai, India</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ══ LEADER 3: Chairperson (Left Image, Right Text) ══ */}
      <section id="leader-gomathi" className="bg-white py-24 border-b border-slate-100/60">
        <div className="w-full max-w-[1650px] mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column: Leader Card */}
            <div className={`lg:col-span-4 flex justify-center lg:sticky lg:top-28 scroll-reveal ${styles.scrollRevealLeft}`}>
              <div className={styles.leaderCard}>
                <div className={styles.leaderImageWrapper}>
                  <Image
                    src="/images/about/chairperson.jpg"
                    alt="Mrs. Gomathi Radhakrishnan"
                    fill
                    sizes="380px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div className={styles.leaderInfoBand}>
                  <h3 className={styles.leaderName}>Mrs. Gomathi Radhakrishnan</h3>
                  <p className={styles.leaderDesignation}>Chairperson</p>
                </div>
                <div className={styles.leaderDetailsArea}>
                  <div className={styles.detailItem}>
                    <span className={styles.detailLabel}>Affiliation</span>
                    <span className={styles.detailValue}>Sri Muthukumaran Arts &amp; Science College</span>
                  </div>
                  <div className={styles.detailItem}>
                    <span className={styles.detailLabel}>Location</span>
                    <span className={styles.detailValue}>Chennai, India</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Message Content */}
            <div className={`lg:col-span-8 space-y-6 scroll-reveal ${styles.scrollRevealRight}`}>
              <div className="space-y-2">
                <span className="text-gold text-xs font-black uppercase tracking-widest block" style={{ fontFamily: "var(--font-ui)" }}>
                  Leadership Statement
                </span>
                <h2 className={`text-primary text-3xl md:text-4xl font-bold uppercase leading-tight ${styles.collegiateText}`}>
                  Fostering Growth &amp; Innovation
                </h2>
                <div className="h-1 w-16 bg-gold rounded-full" />
              </div>
              <div className="text-slate-600 text-sm md:text-base leading-relaxed space-y-4 font-sans">
                <p className="font-bold text-slate-800">
                  Dear Students, Parents, and Esteemed Members of the Sri Muthukumaran Arts and Science College Community,
                </p>
                <p>
                  It is with great honour that I extend a warm welcome to each of you. As we embark on this journey together, I am filled with excitement for the opportunities that lie ahead. Our institution is dedicated to fostering growth, knowledge, and innovation, and I am confident that each of you will contribute greatly to our community. Together, we will strive for excellence and make a positive impact on the world around us.
                </p>
                <p>
                  As we continue on this path of growth and discovery, I am inspired by the passion and dedication that each of you brings to our community. Together, we will push boundaries, challenge norms, and create a lasting legacy of excellence. Let us embrace the challenges that come our way with courage and determination, knowing that we have the power to make a difference in the world. I look forward to the incredible achievements we will accomplish together.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ══ LEADER 4: Trustee (Right Image, Left Text) ══ */}
      <section id="leader-premalatha" className="bg-white py-24 border-b border-slate-100/60">
        <div className="w-full max-w-[1650px] mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column: Message Content */}
            <div className={`lg:col-span-8 order-2 lg:order-1 space-y-6 scroll-reveal ${styles.scrollRevealLeft}`}>
              <div className="space-y-2">
                <span className="text-gold text-xs font-black uppercase tracking-widest block" style={{ fontFamily: "var(--font-ui)" }}>
                  Trustee Message
                </span>
                <h2 className={`text-primary text-3xl md:text-4xl font-bold uppercase leading-tight ${styles.collegiateText}`}>
                  Commitment to Quality Learning
                </h2>
                <div className="h-1 w-16 bg-gold rounded-full" />
              </div>
              <div className="text-slate-600 text-sm md:text-base leading-relaxed space-y-4 font-sans">
                <p>
                  It is with great pride and honor that I welcome you to Sri Muthukumaran Arts and Science College, an institution committed to fostering excellence in education. As a Trustee, I am deeply dedicated to ensuring that our College remains a center for quality learning and holistic development.
                </p>
                <p>
                  Our aim is not only to impart academic knowledge but also to nurture the values of integrity, discipline, and empathy in our students. We believe that each student is unique, and it is our responsibility to guide them in realizing their full potential.
                </p>
                <p>
                  With a strong focus on both curricular and co-curricular activities, Sri Muthukumaran Arts and Science College strives to provide a balanced approach to education, equipping students with the necessary skills to face the challenges of the future. Our dedicated team of educators, staff, and management work collaboratively to create a safe and enriching environment where every student can thrive.
                </p>
                <p>
                  We are constantly evolving, integrating innovative teaching methods and state-of-the-art facilities to offer an outstanding educational experience. I invite all parents, guardians, and well-wishers to join hands with us in this journey of learning, growth, and success.
                </p>
              </div>
            </div>

            {/* Right Column: Leader Card */}
            <div className={`lg:col-span-4 order-1 lg:order-2 flex justify-center lg:sticky lg:top-28 scroll-reveal ${styles.scrollRevealRight}`}>
              <div className={styles.leaderCard}>
                <div className={styles.leaderImageWrapper}>
                  <Image
                    src="/images/about/trustee.png"
                    alt="Dr. R. Premalatha Kanikannan"
                    fill
                    sizes="380px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div className={styles.leaderInfoBand}>
                  <h3 className={styles.leaderName}>Dr. R. Premalatha Kanikannan</h3>
                  <p className={styles.leaderDesignation}>Trustee</p>
                </div>
                <div className={styles.leaderDetailsArea}>
                  <div className={styles.detailItem}>
                    <span className={styles.detailLabel}>Affiliation</span>
                    <span className={styles.detailValue}>Sri Muthukumaran Arts &amp; Science College</span>
                  </div>
                  <div className={styles.detailItem}>
                    <span className={styles.detailLabel}>Location</span>
                    <span className={styles.detailValue}>Chennai, India</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ══ LEADER 5: Correspondent (Left Image, Right Text) ══ */}
      <section id="leader-gautam" className="bg-white py-24 border-b border-slate-100/60">
        <div className="w-full max-w-[1650px] mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column: Leader Card */}
            <div className={`lg:col-span-4 flex justify-center lg:sticky lg:top-28 scroll-reveal ${styles.scrollRevealLeft}`}>
              <div className={styles.leaderCard}>
                <div className={styles.leaderImageWrapper}>
                  <Image
                    src="/images/about/correspondent.png"
                    alt="Dr. K.P. Gautam Srinivas"
                    fill
                    sizes="380px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div className={styles.leaderInfoBand}>
                  <h3 className={styles.leaderName}>Dr. K.P. Gautam Srinivas</h3>
                  <p className={styles.leaderDesignation}>Correspondent</p>
                </div>
                <div className={styles.leaderDetailsArea}>
                  <div className={styles.detailItem}>
                    <span className={styles.detailLabel}>Affiliation</span>
                    <span className={styles.detailValue}>Sri Muthukumaran Arts &amp; Science College</span>
                  </div>
                  <div className={styles.detailItem}>
                    <span className={styles.detailLabel}>Location</span>
                    <span className={styles.detailValue}>Chennai, India</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Message Content */}
            <div className={`lg:col-span-8 space-y-6 scroll-reveal ${styles.scrollRevealRight}`}>
              <div className="space-y-2">
                <span className="text-gold text-xs font-black uppercase tracking-widest block" style={{ fontFamily: "var(--font-ui)" }}>
                  Correspondent Message
                </span>
                <h2 className={`text-primary text-3xl md:text-4xl font-bold uppercase leading-tight ${styles.collegiateText}`}>
                  Inspiring Curiosity &amp; Creativity
                </h2>
                <div className="h-1 w-16 bg-gold rounded-full" />
              </div>
              <div className="text-slate-600 text-sm md:text-base leading-relaxed space-y-4 font-sans">
                <p className="font-bold text-slate-800">
                  Dear Students and Parents,
                </p>
                <p>
                  Education is not just about imparting knowledge but also about inspiring curiosity, creativity, and a passion for learning.
                </p>
                <p>
                  At Sri Muthukumaran Arts and Science College, we focus on holistic development, ensuring that students excel not only in academics but also in co-curricular and life skills. Our college provides a nurturing environment where students grow with confidence and a sense of responsibility.
                </p>
                <p>
                  With a team of dedicated educators and a strong vision, we aim to create a generation of critical thinkers and problem solvers who will contribute meaningfully to society.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ══ LEADER 6: Managing Director (Right Image, Left Text) ══ */}
      <section id="leader-arvind" className="bg-white py-24 border-b border-slate-100/60">
        <div className="w-full max-w-[1650px] mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column: Message Content */}
            <div className={`lg:col-span-8 order-2 lg:order-1 space-y-6 scroll-reveal ${styles.scrollRevealLeft}`}>
              <div className="space-y-2">
                <span className="text-gold text-xs font-black uppercase tracking-widest block" style={{ fontFamily: "var(--font-ui)" }}>
                  Director Statement
                </span>
                <h2 className={`text-primary text-3xl md:text-4xl font-bold uppercase leading-tight ${styles.collegiateText}`}>
                  Academics, Values, and Discipline
                </h2>
                <div className="h-1 w-16 bg-gold rounded-full" />
              </div>
              <div className="text-slate-600 text-sm md:text-base leading-relaxed space-y-4 font-sans">
                <p className="font-bold text-slate-800">
                  Dear Students, Parents, and Stakeholders,
                </p>
                <p>
                  A college is a second home where students shape their personalities, gain knowledge, and develop essential life skills.
                </p>
                <p>
                  At Sri Muthukumaran Arts and Science College, we take pride in providing a balanced education that emphasizes academics, values, discipline, and extracurricular activities. Our goal is to equip students with the confidence to take on challenges and the wisdom to make the right decisions.
                </p>
                <p>
                  We believe in fostering a learning environment where students thrive and prepare themselves for a successful future.
                </p>
              </div>
            </div>

            {/* Right Column: Leader Card */}
            <div className={`lg:col-span-4 order-1 lg:order-2 flex justify-center lg:sticky lg:top-28 scroll-reveal ${styles.scrollRevealRight}`}>
              <div className={styles.leaderCard}>
                <div className={styles.leaderImageWrapper}>
                  <Image
                    src="/images/about/managingdirector.png"
                    alt="Dr. K.P. Arvind Srinivas"
                    fill
                    sizes="380px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div className={styles.leaderInfoBand}>
                  <h3 className={styles.leaderName}>Dr. K.P. Arvind Srinivas</h3>
                  <p className={styles.leaderDesignation}>Managing Director</p>
                </div>
                <div className={styles.leaderDetailsArea}>
                  <div className={styles.detailItem}>
                    <span className={styles.detailLabel}>Affiliation</span>
                    <span className={styles.detailValue}>Sri Muthukumaran Arts &amp; Science College</span>
                  </div>
                  <div className={styles.detailItem}>
                    <span className={styles.detailLabel}>Location</span>
                    <span className={styles.detailValue}>Chennai, India</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ══ LEADER 7: Principal (Left Image, Right Text) ══ */}
      <section id="leader-shantha" className="bg-white py-24">
        <div className="w-full max-w-[1650px] mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column: Leader Card */}
            <div className={`lg:col-span-4 flex justify-center lg:sticky lg:top-28 scroll-reveal ${styles.scrollRevealLeft}`}>
              <div className={styles.leaderCard}>
                <div className={styles.leaderImageWrapper}>
                  <Image
                    src="/images/about/principal.jpg"
                    alt="Dr. V. Shantha"
                    fill
                    sizes="380px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div className={styles.leaderInfoBand}>
                  <h3 className={styles.leaderName}>Dr. V. Shantha</h3>
                  <p className={styles.leaderDesignation}>Principal</p>
                </div>
                <div className={styles.leaderDetailsArea}>
                  <div className={styles.detailItem}>
                    <span className={styles.detailLabel}>Affiliation</span>
                    <span className={styles.detailValue}>Sri Muthukumaran Arts &amp; Science College</span>
                  </div>
                  <div className={styles.detailItem}>
                    <span className={styles.detailLabel}>Location</span>
                    <span className={styles.detailValue}>Chennai, India</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Message Content */}
            <div className={`lg:col-span-8 space-y-6 scroll-reveal ${styles.scrollRevealRight}`}>
              <div className="space-y-2">
                <span className="text-gold text-xs font-black uppercase tracking-widest block" style={{ fontFamily: "var(--font-ui)" }}>
                  Principal's Message
                </span>
                <h2 className={`text-primary text-3xl md:text-4xl font-bold uppercase leading-tight ${styles.collegiateText}`}>
                  Excellence and Holistic Development
                </h2>
                <div className="h-1 w-16 bg-gold rounded-full" />
              </div>
              <div className="text-slate-600 text-sm md:text-base leading-relaxed space-y-4 font-sans">
                <p className="font-bold text-slate-800">
                  Welcome to Sri Muthukumaran Arts and Science College
                </p>
                <p>
                  As the Principal, I am proud to welcome you to our academic community. Our focus is on fostering dynamic intellectual growth, character integrity, and real-world leadership ready for the global stage.
                </p>
                <ul className="space-y-3.5 pl-1 pt-2">
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2.5 flex-shrink-0" />
                    <span>Commitment to providing top-notch education and holistic development.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2.5 flex-shrink-0" />
                    <span>Encouragement to students to explore their passions and develop critical thinking skills.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2.5 flex-shrink-0" />
                    <span>Invitation to parents to support and involve themselves in their children's education.</span>
                  </li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}
