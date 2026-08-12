import Image from "next/image";
import { FaRunning, FaUsers, FaHeartbeat, FaAward, FaMusic } from "react-icons/fa";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

export const metadata = {
  title: "Life@Srimuthukumaran | Sri Muthukumaran Arts and Science College",
  description:
    "Explore campus life, extra-curricular clubs, sports councils, and community development groups at Sri Muthukumaran Arts and Science College (SMASC).",
};

const activities = [
  {
    icon: FaRunning,
    title: "Physical Education",
    desc: "Comprehensive coaching, field setups, and regular training routines across regional and state university meets.",
    color: "text-blue-600 bg-blue-50 border-blue-100",
  },
  {
    icon: FaUsers,
    title: "National Service Scheme (N.S.S)",
    desc: "Active social welfare projects, community integration drives, and clean-up programs promoting citizen duty.",
    color: "text-purple-600 bg-purple-50 border-purple-100",
  },
  {
    icon: FaHeartbeat,
    title: "Youth Red Cross Society (Y.R.C)",
    desc: "First aid workshops, healthcare awareness seminars, and regular health check-up camps on campus.",
    color: "text-rose-600 bg-rose-50 border-rose-100",
  },
  {
    icon: FaAward,
    title: "Red Ribbon Club (R.R.C)",
    desc: "Fostering awareness, voluntary blood donation protocols, and youth education on health and safety compliance.",
    color: "text-red-600 bg-red-50 border-red-100",
  },
  {
    icon: FaMusic,
    title: "Cultural Activities",
    desc: "Providing platform scopes for fine arts, theater plays, musical concerts, and literary debates.",
    color: "text-amber-600 bg-amber-50 border-amber-100",
  },
];

export default function LifeAtSrimuthukumaranPage() {
  return (
    <main className="text-slate-800 bg-slate-50/50 min-h-screen">
      
      {/* ══ HERO BANNER ══ matches standard h-[85vh] on other pages */}
      <section className="relative h-[85vh] min-h-[500px] max-h-[750px] flex items-stretch overflow-hidden">
        <Image
          src="/images/campus/our-campus.jpg"
          alt="Life at Sri Muthukumaran Hostel & Campus"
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
              { label: "Life@Srimuthukumaran" }
            ]} />
          </div>

          {/* Hero Content Bottom-Aligned */}
          <div className="w-full pb-16">
            <p className="text-[#f6d12e] text-xs font-extrabold tracking-widest uppercase mb-4 block" style={{ fontFamily: "var(--font-ui)" }}>
              Campus Experience
            </p>
            {/* Fixed weird '@' symbol in collegiate font by replacing with 'At' */}
            <h1 className="text-white text-5xl md:text-7xl font-bold mb-5 tracking-tight uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              Life At Sri Muthukumaran
            </h1>
            <p className="text-white/70 text-base md:text-lg max-w-[550px] leading-relaxed">
              Fostering holistic growth and talent development outside standard classroom walls.
            </p>
          </div>
        </div>
      </section>

      {/* ══ COMBINED MAIN CONTENT SECTION ══ (Places overview and list in 1 unified section) */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
            
            {/* Left Side: Program Content & Image */}
            <div className="w-full lg:w-[45%] space-y-8 lg:sticky lg:top-28">
              <div className="space-y-6">
                <span className="inline-block text-[#001c45] text-[10px] font-extrabold tracking-widest uppercase bg-[#001c45]/5 px-3.5 py-1.5 rounded-full" style={{ fontFamily: "var(--font-ui)" }}>
                  Student Groups
                </span>
                <h2 
                  className="text-3xl md:text-4xl font-extrabold text-[#001c45] uppercase tracking-wide leading-tight"
                  style={{ fontFamily: "var(--font-collegiate)" }}
                >
                  Extra-Curricular Ecosystem
                </h2>
                
                <div className="bg-slate-50 border-l-4 border-[#f6d12e] p-6 rounded-r-[24px] shadow-[0_4px_25px_rgba(0,28,69,0.01)]">
                  <p className="text-slate-700 text-sm md:text-base leading-relaxed font-semibold italic font-sans">
                    The college provides vibrant community pathways where sportsmanship, volunteerism, and fine arts merge to prepare well-rounded graduates.
                  </p>
                </div>

                <p className="text-slate-500 text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                  Each club is directed by dedicated staff coordinators and student representatives, hosting seminars, campaigns, and inter-collegiate events regularly.
                </p>
              </div>

              {/* Spotlight showcasing photo */}
              <div className="relative w-full aspect-[4/3] rounded-[36px] overflow-hidden border border-[#001c45]/15 shadow-[0_15px_45px_rgba(0,28,69,0.08)] group cursor-pointer bg-white p-3">
                <div className="relative w-full h-full rounded-[28px] overflow-hidden">
                  <Image
                    src="/images/campus/c1.jpg"
                    alt="SMASC Extra-Curricular Activities"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover group-hover:scale-103 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#000e23]/30 to-transparent z-10" />
                  <div className="absolute inset-4 border border-[#f6d12e]/20 rounded-2xl pointer-events-none z-20 group-hover:border-[#f6d12e]/40 transition-colors duration-300" />
                </div>
              </div>
            </div>

            {/* Right Side: Converted Cardless List of Activities */}
            <div className="w-full lg:w-[55%] space-y-12">
              <div className="border-b border-slate-100 pb-4 mb-6">
                <h3 
                  className="text-2xl font-extrabold text-[#001c45] uppercase tracking-wide"
                  style={{ fontFamily: "var(--font-collegiate)" }}
                >
                  Clubs &amp; Societies
                </h3>
              </div>

              <div className="space-y-12">
                {activities.map((act, idx) => {
                  const Icon = act.icon;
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
                        <div className={`p-3.5 rounded-2xl border shrink-0 ${act.color} shadow-sm`}>
                          <Icon className="text-lg md:text-xl" />
                        </div>
                      </div>

                      <div className="space-y-1 flex-grow">
                        <h4 
                          className="text-lg md:text-xl font-extrabold text-[#001c45] uppercase tracking-wide"
                          style={{ fontFamily: "var(--font-collegiate)" }}
                        >
                          {act.title}
                        </h4>
                        <p className="text-slate-600 text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                          {act.desc}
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
