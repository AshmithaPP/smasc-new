import Image from "next/image";
import { FaFileSignature, FaGavel, FaShieldAlt, FaUsers, FaCoins, FaUtensils } from "react-icons/fa";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

export const metadata = {
  title: "Hostel Facilities | Sri Muthukumaran Arts and Science College",
  description:
    "Information regarding Sri Muthukumaran Arts and Science College (SMASC) hostel systems, rules, visitor regulations, mess diet guidelines, and refund protocols.",
};

const hostelPoints = [
  {
    icon: FaFileSignature,
    title: "Application Process",
    desc: "Systematic room allocation schedules governed by application forms, verification, and check-in locking.",
    color: "text-blue-600 bg-blue-50 border-blue-100",
  },
  {
    icon: FaGavel,
    title: "Adherence to Rules",
    desc: "Rigorous student guidelines, curfews, and code of conduct directives monitored under active warden shifts.",
    color: "text-purple-600 bg-purple-50 border-purple-100",
  },
  {
    icon: FaShieldAlt,
    title: "Property Responsibility",
    desc: "Every candidate shares joint responsibility for maintaining inventory checks and campus hostel assets.",
    color: "text-emerald-600 bg-emerald-50 border-emerald-100",
  },
  {
    icon: FaUsers,
    title: "Visitor Policy",
    desc: "Pre-authorized registrations, visiting hours limits, and warden locks govern visitor accesses.",
    color: "text-indigo-600 bg-indigo-50 border-indigo-100",
  },
  {
    icon: FaCoins,
    title: "Refund Policy",
    desc: "Clearly defined fee structures, caution deposit remit terms, and standard mid-term checkout calculations.",
    color: "text-amber-600 bg-amber-50 border-amber-100",
  },
  {
    icon: FaUtensils,
    title: "Mess Management",
    desc: "Nutritious and clean vegetarian dining blocks maintained under audited kitchen standards.",
    color: "text-rose-600 bg-rose-50 border-rose-100",
  },
];

export default function HostelFacilitiesPage() {
  return (
    <main className="text-slate-800 bg-slate-50/50 min-h-screen">
      
      {/* ══ HERO BANNER ══ matches standard h-[85vh] on other pages */}
      <section className="relative h-[85vh] min-h-[500px] max-h-[750px] flex items-stretch overflow-hidden">
        <Image
          src="/images/campus/our-campus.jpg"
          alt="SMASC Hostel Buildings Banner"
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
              { label: "Hostel Facilities" }
            ]} />
          </div>

          {/* Hero Content Bottom-Aligned */}
          <div className="w-full pb-16">
            <p className="text-gold text-xs font-extrabold tracking-widest uppercase mb-4 block" style={{ fontFamily: "var(--font-ui)" }}>
              Residential Life
            </p>
            <h1 className="text-white text-5xl md:text-7xl font-bold mb-5 tracking-tight uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              Hostel Facilities
            </h1>
            <p className="text-white/70 text-base md:text-lg max-w-[550px] leading-relaxed">
              Safe, structured, and pleasant Separate Hostel accommodations for male and female scholars.
            </p>
          </div>
        </div>
      </section>

      {/* ══ COMBINED MAIN CONTENT SECTION ══ (Overview, List, and Image in 1 unified section) */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
            
            {/* Left Side: Overview & Converted List */}
            <div className="w-full lg:w-[50%] space-y-10">
              <div className="space-y-6">
                <span className="inline-block text-primary text-[10px] font-extrabold tracking-widest uppercase bg-primary/5 px-3.5 py-1.5 rounded-full" style={{ fontFamily: "var(--font-ui)" }}>
                  Home Away From Home
                </span>
                <h2 
                  className="text-3xl md:text-4xl font-extrabold text-primary uppercase tracking-wide leading-tight"
                  style={{ fontFamily: "var(--font-collegiate)" }}
                >
                  Residential Guidelines
                </h2>
                
                <div className="bg-slate-50 border-l-4 border-gold p-6 rounded-r-[24px] shadow-[0_4px_25px_rgba(0,28,69,0.01)]">
                  <p className="text-slate-700 text-sm md:text-base leading-relaxed font-semibold italic font-sans">
                    Comfortable accommodations are matched by strict codes of compliance to guarantee a safe, productive study environment.
                  </p>
                </div>
              </div>

              {/* Converted Card-less list (First 3 points) */}
              <div className="space-y-8">
                {hostelPoints.slice(0, 3).map((point, idx) => {
                  const Icon = point.icon;
                  return (
                    <div key={idx} className="flex items-start gap-5 pb-6 border-b border-slate-100 last:border-0 last:pb-0">
                      <div className="flex items-center gap-4 shrink-0">
                        <span className="text-3xl font-black text-primary/15 w-10" style={{ fontFamily: "var(--font-collegiate)" }}>
                          0{idx + 1}
                        </span>
                        <div className={`p-3 rounded-xl border shrink-0 ${point.color} shadow-sm`}>
                          <Icon className="text-lg" />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <h3 
                          className="text-lg font-bold text-primary uppercase tracking-wide"
                          style={{ fontFamily: "var(--font-collegiate)" }}
                        >
                          {point.title}
                        </h3>
                        <p className="text-slate-600 text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                          {point.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Side: Photo Showcase Card & Remaining Guidelines */}
            <div className="w-full lg:w-[50%] shrink-0 space-y-10">
              <div className="relative w-full aspect-[4/3] rounded-[36px] overflow-hidden border border-primary/15 shadow-[0_15px_45px_rgba(0,28,69,0.08)] group cursor-pointer bg-white p-3">
                <div className="relative w-full h-full rounded-[28px] overflow-hidden">
                  <Image
                    src="/images/campus/our-campus.jpg"
                    alt="SMASC Hostel accommodations"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover group-hover:scale-103 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#000e23]/30 to-transparent z-10" />
                  <div className="absolute inset-4 border border-gold/20 rounded-2xl pointer-events-none z-20 group-hover:border-gold/40 transition-colors duration-300" />
                </div>
              </div>

              {/* Converted Card-less list (Remaining 2 points) */}
              <div className="space-y-8">
                {hostelPoints.slice(3).map((point, idx) => {
                  const Icon = point.icon;
                  const pointNum = idx + 4;
                  return (
                    <div key={pointNum} className="flex items-start gap-5 pb-6 border-b border-slate-100 last:border-0 last:pb-0">
                      <div className="flex items-center gap-4 shrink-0">
                        <span className="text-3xl font-black text-primary/15 w-10" style={{ fontFamily: "var(--font-collegiate)" }}>
                          0{pointNum}
                        </span>
                        <div className={`p-3 rounded-xl border shrink-0 ${point.color} shadow-sm`}>
                          <Icon className="text-lg" />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <h3 
                          className="text-lg font-bold text-primary uppercase tracking-wide"
                          style={{ fontFamily: "var(--font-collegiate)" }}
                        >
                          {point.title}
                        </h3>
                        <p className="text-slate-600 text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                          {point.desc}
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
