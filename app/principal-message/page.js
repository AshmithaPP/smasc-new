import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import styles from "./PrincipalMessage.module.css";

export const metadata = {
  title: "Principal's Message | Sri Muthukumaran Arts and Science College",
  description:
    "Read the welcome message from Dr. V. Shantha, Principal of Sri Muthukumaran Arts and Science College.",
};

export default function PrincipalMessagePage() {
  return (
    <main className="text-slate-800 bg-white min-h-screen">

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
              { label: "Principal's Message" }
            ]} />
          </div>
          <div className="w-full pb-16">
            <p className="text-[#f6d12e] text-xs font-extrabold tracking-widest uppercase mb-4 block" style={{ fontFamily: "var(--font-ui)" }}>
              Leadership Message
            </p>
            <h1 className={`text-white text-5xl md:text-7xl font-bold mb-5 tracking-tight ${styles.collegiateText}`}>
              Principal's Message
            </h1>
            <p className="text-white/70 text-base md:text-lg max-w-[520px] leading-relaxed mb-12">
              Welcoming you to a center of educational excellence and holistic skill development.
            </p>
          </div>
        </div>
      </section>

      {/* ══ MESSAGE SECTION ══ */}
      <section className="bg-white py-24">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Principal Image Card */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <div className={styles.imgCard}>
              <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden mb-6 bg-slate-100 min-w-[280px]">
                <Image
                  src="/images/about/principal.jpg"
                  alt="Dr. V. Shantha"
                  fill
                  sizes="(max-width:900px) 100vw, 30vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="text-center">
                <h3 className={`text-[#001c45] text-xl font-bold ${styles.collegiateText}`}>Dr. V. Shantha</h3>
                <p className="text-amber-500 text-xs font-bold uppercase tracking-wider mt-1.5">Principal</p>
              </div>
            </div>
          </div>

          {/* Message Content */}
          <div className="lg:col-span-8">
            <div className={styles.messageCard}>
              <span className={styles.quoteDecoration}>&ldquo;</span>
              <h2 className={`text-[#001c45] text-2xl md:text-3xl font-bold mb-6 tracking-tight ${styles.collegiateText}`}>
                Welcome to Sri Muthukumaran Arts and Science College
              </h2>
              <div className="text-slate-500 text-sm leading-relaxed space-y-6">
                <p className="text-base text-slate-700 font-semibold leading-relaxed">
                  We are deeply committed to providing top-notch education and fostering holistic development inside a safe and inspiring campus environment.
                </p>
                <div className="border-t border-slate-100 pt-6 space-y-4">
                  <div className="flex items-start gap-4">
                    <span className="w-6 h-6 rounded-full bg-amber-500/10 flex items-center justify-center flex-shrink-0 mt-0.5 text-amber-600 font-bold text-xs">✓</span>
                    <p className="text-slate-600 leading-relaxed text-sm">
                      <strong>Commitment to top-notch education:</strong> Providing quality academic learning, advanced facilities, and comprehensive skill-building.
                    </p>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="w-6 h-6 rounded-full bg-amber-500/10 flex items-center justify-center flex-shrink-0 mt-0.5 text-amber-600 font-bold text-xs">✓</span>
                    <p className="text-slate-600 leading-relaxed text-sm">
                      <strong>Encouraging passion &amp; thinking:</strong> Inspiring students to explore their personal interests, participate in co-curricular work, and build strong critical reasoning skills.
                    </p>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="w-6 h-6 rounded-full bg-amber-500/10 flex items-center justify-center flex-shrink-0 mt-0.5 text-amber-600 font-bold text-xs">✓</span>
                    <p className="text-slate-600 leading-relaxed text-sm">
                      <strong>Inviting parents:</strong> Warmly welcoming parents to support and involve themselves actively in their children's growth, education, and development.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

    </main>
  );
}
