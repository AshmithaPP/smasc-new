import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { FaBullseye, FaEye, FaTrophy, FaMicroscope, FaHandshake } from "react-icons/fa";
import styles from "./AboutTrust.module.css";

export const metadata = {
  title: "About Trust | Sri Muthukumaran Educational Trust",
  description:
    "Learn about the Sri Muthukumaran Educational Trust — a Public Charitable and Educational Trust established in 1984, dedicated to spreading quality education with no profit motive.",
};

const institutions = [
  "Sri Muthukumaran Arts and Science College (SMASC)",
  "Sri Muthukumaran Institute of Technology (SMIT)",
  "Sri Muthukumaran Medical College",
  "Sri Muthukumaran College of Education",
  "Mangadu Public School",
  "Thiru Seven Hills Polytechnic College",
  "M.G.R Institute of Hotel Management and Catering Technology",
];

const coreValues = [
  { label: "Excellence", body: "Striving for the highest standards in teaching, research, and community service." },
  { label: "Integrity", body: "Upholding ethical practices and honesty in all endeavors." },
  { label: "Inclusiveness", body: "Ensuring that education is accessible to students from all backgrounds." },
  { label: "Innovation", body: "Encouraging creativity and critical thinking in solving real-world problems." },
  { label: "Social Responsibility", body: "Instilling a sense of duty towards the community and environment in students." },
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
  return (
    <main className="text-slate-800 bg-white min-h-screen">

      {/* ══ HERO ══ full-bleed campus photo */}
      <section className={styles.hero}>
        <Image
          src="/images/campus/our-campus.jpg"
          alt="Sri Muthukumaran Educational Trust Campus"
          fill priority sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center 30%" }}
        />
        <div className={styles.heroOverlay} />
        <div className="max-w-[1200px] mx-auto px-6 w-full relative z-10 py-10 flex flex-col justify-between h-full box-border">
          <div className="flex justify-start w-full mb-7">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About Us" }, { label: "About Trust" }]} />
          </div>
          <div className="w-full pb-16">
            <p className="text-[#f6d12e] text-xs font-extrabold tracking-widest uppercase mb-4 block" style={{ fontFamily: "var(--font-ui)" }}>
              Sri Muthukumaran Educational Trust · Est. 1984
            </p>
            <h1 className={`text-white text-5xl md:text-7xl font-bold mb-5 tracking-tight ${styles.collegiateText}`}>
              About The Trust
            </h1>
            <p className="text-white/70 text-base md:text-lg max-w-[520px] leading-relaxed mb-12">
              A Public Charitable and Educational Trust — built on the singular aim of spreading quality education.
            </p>
            <div className="flex items-center flex-wrap bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl py-5 px-0 w-fit">
              <div className="text-center px-8">
                <strong className={`block text-[#f6d12e] text-2xl md:text-3xl font-extrabold ${styles.collegiateText}`}>1984</strong>
                <span className="block text-white/60 text-[10px] font-bold tracking-widest mt-1 uppercase" style={{ fontFamily: "var(--font-ui)" }}>Trust Founded</span>
              </div>
              <div className="w-[1px] h-10 bg-white/20 hidden md:block" />
              <div className="text-center px-8">
                <strong className={`block text-[#f6d12e] text-2xl md:text-3xl font-extrabold ${styles.collegiateText}`}>2001</strong>
                <span className="block text-white/60 text-[10px] font-bold tracking-widest mt-1 uppercase" style={{ fontFamily: "var(--font-ui)" }}>SMASC Established</span>
              </div>
              <div className="w-[1px] h-10 bg-white/20 hidden md:block" />
              <div className="text-center px-8">
                <strong className={`block text-[#f6d12e] text-2xl md:text-3xl font-extrabold ${styles.collegiateText}`}>7+</strong>
                <span className="block text-white/60 text-[10px] font-bold tracking-widest mt-1 uppercase" style={{ fontFamily: "var(--font-ui)" }}>Institutions</span>
              </div>
              <div className="w-[1px] h-10 bg-white/20 hidden md:block" />
              <div className="text-center px-8">
                <strong className={`block text-[#f6d12e] text-2xl md:text-3xl font-extrabold ${styles.collegiateText}`}>
                  <AnimatedCounter end={40} suffix="+" />
                </strong>
                <span className="block text-white/60 text-[10px] font-bold tracking-widest mt-1 uppercase" style={{ fontFamily: "var(--font-ui)" }}>Years of Excellence</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ ABOUT ══ white bg, 2-col editorial with layout & image improvements */}
      <section className="bg-white py-24">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Increased left image width and height with custom shadow */}
          <div className="lg:col-span-5 relative aspect-[4/3] rounded-[24px] overflow-hidden bg-white border border-slate-200 shadow-[0_20px_50px_rgba(0,28,69,0.15)] w-full">
            <Image
              src="/images/about/abt-trust1.png"
              alt="Sri Muthukumaran Educational Trust"
              fill sizes="(max-width:900px) 100vw, 45vw"
              style={{ objectFit: "contain" }}
            />
            {/* Interactive counter badge on left image */}
            <div className="absolute bottom-6 left-6 bg-[#f6d12e] rounded-xl py-3 px-5 text-center shadow-md z-10">
              <strong className={`block text-[#001c45] text-3xl ${styles.collegiateText}`}>
                <AnimatedCounter end={40} suffix="+" />
              </strong>
              <span className="block text-[#001c45] text-[10px] font-extrabold uppercase tracking-wider mt-0.5">Years of Trust</span>
            </div>
          </div>

          {/* Right side UI with improved cards and layout */}
          <div className="lg:col-span-7">
            <span className="inline-block text-[#001c45] text-[10px] font-extrabold tracking-widest uppercase bg-[#001c45]/5 px-3.5 py-1.5 rounded-full mb-4" style={{ fontFamily: "var(--font-ui)" }}>
              Who We Are
            </span>
            <h2 className={`text-[#001c45] text-3xl md:text-4xl font-bold mb-5 tracking-tight leading-tight ${styles.collegiateText}`}>
              A Legacy Built on<br /><span className="italic text-[#003c57]">Education &amp; Service</span>
            </h2>
            <p className="text-slate-500 leading-relaxed text-base mb-4">
              The Sri Muthukumaran Educational Trust is a Public Charitable and Educational Trust, established in the year <strong className="text-[#001c45]">1984</strong> for the purpose of promoting education and it has no profit motive. The members of the Trust function with great zeal, with the only aim to spread education.
            </p>
            <p className="text-slate-500 leading-relaxed text-base mb-8">
              Sri Muthukumaran Arts and Science College has established in the year <strong className="text-[#001c45]">2001</strong> by Sri Muthukumaran Educational Trust. Under the able guidance of <strong className="text-[#001c45]">Thiru. A.N. Radhakrishnan</strong>, Managing Trustee. The College is a Private Self-Financed Arts and Science College approved by the Government of Tamil Nadu and affiliated to the University of Madras.
            </p>

            {/* Improved Mission and Vision cards with colorful icons and borders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-sm hover:border-[#f6d12e] hover:shadow-md transition-all duration-300">
                <span className="block mb-4">
                  <FaBullseye className="text-rose-500 text-3xl" />
                </span>
                <h3 className={`text-[#001c45] text-lg font-bold mb-3 ${styles.collegiateText}`}>Mission</h3>
                <p className="text-slate-500 text-sm leading-relaxed">The Trust is dedicated to providing high-quality education, fostering academic excellence, and nurturing the talents and skills of students to prepare them for future challenges. It aims to create an inclusive environment where every student has the opportunity to succeed and excel.</p>
              </div>
              <div className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-sm hover:border-[#f6d12e] hover:shadow-md transition-all duration-300">
                <span className="block mb-4">
                  <FaEye className="text-blue-500 text-3xl" />
                </span>
                <h3 className={`text-[#001c45] text-lg font-bold mb-3 ${styles.collegiateText}`}>Vision</h3>
                <p className="text-slate-500 text-sm leading-relaxed">To be a leading educational institution recognized for its innovative approach to learning and its commitment to producing socially responsible and knowledgeable individuals who can contribute positively to society.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ EDUCATIONAL INSTITUTIONS ══ full-bleed navy */}
      <section className="bg-[#001c45] py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <span className="inline-block text-[#f6d12e] text-[10px] font-extrabold tracking-widest uppercase bg-[#f6d12e]/10 px-3.5 py-1.5 rounded-full mb-4" style={{ fontFamily: "var(--font-ui)" }}>
            Our Network
          </span>
          <h2 className={`text-white text-3xl md:text-4xl font-bold mb-3 tracking-tight ${styles.collegiateText}`}>
            Educational Institutions
          </h2>
          <p className="text-white/60 text-sm leading-relaxed max-w-[560px] mt-3 mb-12">
            Under the aegis of the Sri Muthukumaran Educational Trust, several prestigious institutions have been established, including:
          </p>
          <div className="flex flex-col">
            {institutions.map((name, i) => (
              <div key={i} className={styles.instRow}>
                <span className={`text-[#f6d12e] text-sm font-extrabold tracking-wider ${styles.collegiateText}`}>0{i + 1}</span>
                <span className="text-white text-lg font-semibold">{name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CORE VALUES ══ Default cards are now dark blue as requested */}
      <section className="bg-white py-24 border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="mb-10">
            <span className="inline-block text-[#001c45] text-[10px] font-extrabold tracking-widest uppercase bg-[#001c45]/5 px-3.5 py-1.5 rounded-full mb-4" style={{ fontFamily: "var(--font-ui)" }}>
              Our Foundation
            </span>
            <h2 className={`text-[#001c45] text-3xl md:text-4xl font-bold tracking-tight ${styles.collegiateText}`}>
              Core Values
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 border border-[#001c45]/20 rounded-3xl overflow-hidden shadow-sm">
            {coreValues.map((v, i) => (
              <div key={i} className={styles.valCard}>
                <span className={styles.valCardNum}>{String(i + 1).padStart(2, "0")}</span>
                <h3 className={styles.valCardTitle}>{v.label}</h3>
                <p className={styles.valCardBody}>{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ ACHIEVEMENTS ══ White bg, highlighted with blue-accent cards */}
      <section className="bg-white py-24 border-t border-slate-100">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-16 items-start">
          <div className="md:col-span-4 sticky top-28">
            <span className="inline-block text-[#001c45] text-[10px] font-extrabold tracking-widest uppercase bg-[#001c45]/5 px-3.5 py-1.5 rounded-full mb-4 w-fit" style={{ fontFamily: "var(--font-ui)" }}>
              What We've Built
            </span>
            <h2 className={`text-[#001c45] text-3xl md:text-4xl font-bold mb-3 tracking-tight ${styles.collegiateText}`}>
              Achievements
            </h2>
            <p className="text-slate-500 leading-relaxed text-sm mt-4">
              Decades of dedicated effort have yielded transformative results across academics, research, and community.
            </p>
          </div>
          <div className="md:col-span-8 flex flex-col gap-6">
            {achievements.map((a, i) => {
              const Icon = IconMap[a.icon];
              return (
                <div key={i} className="flex gap-6 items-start p-6 rounded-2xl border border-slate-200 shadow-sm bg-white hover:border-[#001c45] hover:shadow-md transition-all duration-300">
                  <span className="flex-shrink-0 flex items-center justify-center p-3.5 bg-[#001c45]/5 text-[#001c45] rounded-2xl">
                    {Icon ? <Icon style={{ fontSize: "28px" }} /> : null}
                  </span>
                  <div>
                    <h3 className={`text-[#001c45] text-lg font-bold mb-2 ${styles.collegiateText}`}>{a.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{a.body}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ FUTURE PLANS ══ Full image background, left text, right overlap cards */}
      <section className="relative py-24 min-h-[620px] flex items-center overflow-hidden border-t border-slate-100">
        <Image
          src="/images/campus/library.jpg"
          alt="Future Plans Background"
          fill
          sizes="100vw"
          style={{ objectFit: "cover" }}
          priority
        />
        {/* Elegant overlay: dark mask that keeps the background image visible while maintaining text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#000e23]/95 via-[#000e23]/75 to-[#000e23]/40 z-1" />

        <div className="max-w-[1200px] mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Heading and description overlaid in white */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <span className="inline-block text-[#f6d12e] text-[10px] font-extrabold tracking-widest uppercase bg-white/10 px-3.5 py-1.5 rounded-full mb-4 w-fit" style={{ fontFamily: "var(--font-ui)" }}>
              Where We're Headed
            </span>
            <h2 className={`text-white text-3xl md:text-5xl font-bold mb-4 tracking-tight ${styles.collegiateText}`}>
              Future Plans
            </h2>
            <p className="text-white/80 text-sm leading-relaxed max-w-[460px]">
              The Sri Muthukumaran Educational Trust is dedicated to perpetuating its legacy of excellence in education. Our future plans include:
            </p>
          </div>

          {/* Right Column: Overlapping Card in Corporate Blue with Inset Gold Outline */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className={styles.futureOverlapCard}>
              <div className={styles.futureOverlapCardInner}>
                <div className="space-y-6 max-h-[420px] overflow-y-auto pr-2 custom-scrollbar">
                  {futurePlans.map((p, i) => (
                    <div key={i} className="border-b border-white/10 last:border-b-0 pb-4 last:pb-0">
                      <span className="text-[#f6d12e] text-[11px] font-bold block mb-1 uppercase tracking-wider">Plan {p.step}</span>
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

      {/* ══ CONCLUSION ══ Simple text-based conclusion */}
      <section className="bg-white py-16 text-center border-t border-slate-100">
        <div className="max-w-[800px] mx-auto px-6">
          <p className="text-slate-600 italic text-base md:text-lg leading-relaxed mb-6" style={{ fontFamily: "var(--font-serif)" }}>
            "The Sri Muthukumaran Educational Trust remains committed to its mission of promoting education and fostering a learning environment that nurtures talent, encourages innovation, and upholds social responsibility. Building on its rich legacy and guided by a clear vision for the future, the Trust is well-positioned to continue making meaningful contributions to the educational landscape and shaping the minds of future generations."
          </p>
          <cite className="text-[#001c45] text-xs font-bold uppercase tracking-wider not-italic block" style={{ fontFamily: "var(--font-ui)" }}>
            — Board of Trustees, Sri Muthukumaran Educational Trust
          </cite>
        </div>
      </section>

    </main>
  );
}
