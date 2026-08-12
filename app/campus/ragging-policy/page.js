import Image from "next/image";
import { FaLock, FaCoins, FaUserTimes, FaExclamationTriangle } from "react-icons/fa";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

export const metadata = {
  title: "Anti-Ragging Policy | Sri Muthukumaran Arts and Science College",
  description:
    "Review the strict Anti-Ragging Policy, penal codes, and Zero-Tolerance regulations enforced at Sri Muthukumaran Arts and Science College (SMASC).",
};

const policyClauses = [
  {
    icon: FaLock,
    title: "Imprisonment Regulations",
    desc: "Offenders found guilty of active or passive ragging will face direct imprisonment for a term of up to 2 years.",
    color: "text-red-600 bg-red-50 border-red-100",
  },
  {
    icon: FaCoins,
    title: "Financial Penalties",
    desc: "A monetary fine of up to Rs. 10,000 will be imposed on the guilty party as per state regulations.",
    color: "text-amber-600 bg-amber-50 border-amber-100",
  },
  {
    icon: FaUserTimes,
    title: "Dismissal & Blacklisting",
    desc: "Guilty students will face immediate dismissal from the college and are barred from seeking admission to any other educational institutions.",
    color: "text-slate-900 bg-slate-100 border-slate-200",
  },
];

export default function RaggingPolicyPage() {
  return (
    <main className="text-slate-800 bg-slate-50/50 min-h-screen">
      
      {/* ══ HERO BANNER ══ matches standard h-[85vh] on other pages */}
      <section className="relative h-[85vh] min-h-[500px] max-h-[750px] flex items-stretch overflow-hidden">
        <Image
          src="/images/campus/c3.jpg"
          alt="SMASC Campus Safety and Anti-Ragging Policy"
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
            <Breadcrumbs items={[
              { label: "Home", href: "/" },
              { label: "Campus", href: "/campus/life" },
              { label: "Ragging Policy" }
            ]} />
          </div>

          {/* Hero Content Bottom-Aligned */}
          <div className="w-full pb-16">
            <p className="text-[#f6d12e] text-xs font-extrabold tracking-widest uppercase mb-4 block" style={{ fontFamily: "var(--font-ui)" }}>
              Regulatory Policy
            </p>
            <h1 className="text-white text-5xl md:text-7xl font-bold mb-5 tracking-tight uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              Ragging Policy
            </h1>
            <p className="text-white/70 text-base md:text-lg max-w-[550px] leading-relaxed">
              Zero tolerance directives protecting candidate dignity and campus safety.
            </p>
          </div>
        </div>
      </section>

      {/* ══ COMBINED MAIN CONTENT SECTION ══ (Places overview and list in 1 unified section) */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
            
            {/* Left Side: Overview & Image */}
            <div className="w-full lg:w-[45%] space-y-8 lg:sticky lg:top-28">
              <div className="space-y-6">
                <span className="inline-block text-[#001c45] text-[10px] font-extrabold tracking-widest uppercase bg-[#001c45]/5 px-3.5 py-1.5 rounded-full" style={{ fontFamily: "var(--font-ui)" }}>
                  Strict Enforcements
                </span>
                <h2 
                  className="text-3xl md:text-4xl font-extrabold text-[#001c45] uppercase tracking-wide leading-tight"
                  style={{ fontFamily: "var(--font-collegiate)" }}
                >
                  Zero Tolerance Directive
                </h2>
                
                <div className="bg-slate-50 border-l-4 border-[#f6d12e] p-6 rounded-r-[24px] shadow-[0_4px_25px_rgba(0,28,69,0.01)]">
                  <p className="text-slate-700 text-sm md:text-base leading-relaxed font-semibold italic font-sans">
                    The Government of Tamil Nadu has imposed a strict ban on ragging in educational institutions. Any individual found engaging in ragging will face severe consequences.
                  </p>
                </div>

                <p className="text-slate-500 text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                  Sri Muthukumaran Arts and Science College is fully aligned with statutory guidelines. The campus is actively monitored by anti-ragging squads to maintain compliance.
                </p>
              </div>

              {/* Safety Showcase Photo Card */}
              <div className="relative w-full aspect-[16/10] rounded-[28px] overflow-hidden border border-[#001c45]/15 shadow-md group cursor-pointer bg-white p-2">
                <div className="relative w-full h-full rounded-[20px] overflow-hidden">
                  <Image
                    src="/images/campus/c3.jpg"
                    alt="Anti-Ragging Safety Regulations"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover group-hover:scale-103 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#000e23]/30 to-transparent z-10" />
                  <div className="absolute inset-4 border border-[#f6d12e]/20 rounded-xl pointer-events-none z-20 group-hover:border-[#f6d12e]/40 transition-colors duration-300" />
                </div>
              </div>

              {/* Bottom Statement Banner */}
              <div className="p-6 bg-[#001c45] text-white rounded-3xl border border-[#001c45]/20 flex items-start gap-4 shadow-md">
                <FaExclamationTriangle className="text-[#f6d12e] text-xl shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="text-xs font-extrabold tracking-widest text-[#f6d12e] uppercase" style={{ fontFamily: "var(--font-ui)" }}>
                    Commitment to Safety
                  </h4>
                  <p className="text-white/80 text-xs leading-relaxed font-sans">
                    The college maintains a zero-tolerance policy towards ragging and is committed to ensuring a safe and conducive learning environment for all students.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Side: Consequences List */}
            <div className="w-full lg:w-[55%] space-y-12">
              <div className="border-b border-slate-100 pb-4 mb-6">
                <h3 
                  className="text-2xl font-extrabold text-[#001c45] uppercase tracking-wide"
                  style={{ fontFamily: "var(--font-collegiate)" }}
                >
                  Severe Penal Codes
                </h3>
              </div>

              <div className="space-y-12">
                {policyClauses.map((clause, idx) => {
                  const Icon = clause.icon;
                  return (
                    <div 
                      key={idx} 
                      className="flex flex-col sm:flex-row items-start gap-5 pb-8 border-b border-slate-100 last:border-0 last:pb-0"
                    >
                      <div className="flex items-center gap-4 shrink-0">
                        <span 
                          className="text-3xl md:text-4xl font-black text-[#001c45]/15 w-12"
                          style={{ fontFamily: "var(--font-collegiate)" }}
                        >
                          0{idx + 1}
                        </span>
                        <div className={`p-3.5 rounded-2xl border shrink-0 ${clause.color} shadow-sm`}>
                          <Icon className="text-lg md:text-xl" />
                        </div>
                      </div>

                      <div className="space-y-1 flex-grow">
                        <h4 
                          className="text-lg md:text-xl font-extrabold text-[#001c45] uppercase tracking-wide"
                          style={{ fontFamily: "var(--font-collegiate)" }}
                        >
                          {clause.title}
                        </h4>
                        <p className="text-slate-600 text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                          {clause.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}
