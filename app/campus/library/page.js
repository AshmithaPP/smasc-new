import Image from "next/image";
import { FaBookOpen, FaFolderOpen, FaDraftingCompass } from "react-icons/fa";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

export const metadata = {
  title: "Library Resources | Sri Muthukumaran Arts and Science College",
  description:
    "Explore the central library resource centers, journals, digital archives, and layout design at Sri Muthukumaran Arts and Science College (SMASC).",
};

const libraryPoints = [
  {
    icon: FaBookOpen,
    title: "Modern & Well-Stocked",
    desc: "A vast catalog of textbooks, study materials, and reference books updated aligned with the Madras University curriculum.",
    color: "text-blue-600 bg-blue-50 border-blue-100",
  },
  {
    icon: FaFolderOpen,
    title: "Wide Collections",
    desc: "Active subscriptions to leading academic journals, periodicals, daily newspapers, and digital database indices.",
    color: "text-purple-600 bg-purple-50 border-purple-100",
  },
  {
    icon: FaDraftingCompass,
    title: "Architect-Designed Layout",
    desc: "Spacious, well-ventilated, and aesthetically designed reading halls promoting quiet focus and comfortable reference sessions.",
    color: "text-amber-600 bg-amber-50 border-amber-100",
  },
];

export default function LibraryPage() {
  return (
    <main className="text-slate-800 bg-slate-50/50 min-h-screen">
      
      {/* ══ HERO BANNER ══ matches standard h-[85vh] on other pages */}
      <section className="relative h-[85vh] min-h-[500px] max-h-[750px] flex items-stretch overflow-hidden">
        <Image
          src="/images/campus/library.jpg"
          alt="SMASC Library Learning Center Banner"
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
              { label: "Library" }
            ]} />
          </div>

          {/* Hero Content Bottom-Aligned */}
          <div className="w-full pb-16">
            <p className="text-[#f6d12e] text-xs font-extrabold tracking-widest uppercase mb-4 block" style={{ fontFamily: "var(--font-ui)" }}>
              Knowledge Hub
            </p>
            <h1 className="text-white text-5xl md:text-7xl font-bold mb-5 tracking-tight uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              Library resources
            </h1>
            <p className="text-white/70 text-base md:text-lg max-w-[550px] leading-relaxed">
              Vast archives, digital catalog databases, and spacious study halls designed for quiet study.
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
                <span className="inline-block text-[#001c45] text-[10px] font-extrabold tracking-widest uppercase bg-[#001c45]/5 px-3.5 py-1.5 rounded-full" style={{ fontFamily: "var(--font-ui)" }}>
                  Central Library
                </span>
                <h2 
                  className="text-3xl md:text-4xl font-extrabold text-[#001c45] uppercase tracking-wide leading-tight"
                  style={{ fontFamily: "var(--font-collegiate)" }}
                >
                  Learning Resource Centers
                </h2>
                
                <div className="bg-slate-50 border-l-4 border-[#f6d12e] p-6 rounded-r-[24px] shadow-[0_4px_25px_rgba(0,28,69,0.01)]">
                  <p className="text-slate-700 text-sm md:text-base leading-relaxed font-semibold italic font-sans">
                    Fostering learning focus with thousands of book registers, open digital search consoles, and comfortable reading halls.
                  </p>
                </div>
              </div>

              {/* Converted Card-less list */}
              <div className="space-y-8">
                {libraryPoints.map((point, idx) => {
                  const Icon = point.icon;
                  return (
                    <div key={idx} className="flex items-start gap-5 pb-6 border-b border-slate-100 last:border-0 last:pb-0">
                      <div className="flex items-center gap-4 shrink-0">
                        <span className="text-3xl font-black text-[#001c45]/15 w-10" style={{ fontFamily: "var(--font-collegiate)" }}>
                          0{idx + 1}
                        </span>
                        <div className={`p-3 rounded-xl border shrink-0 ${point.color} shadow-sm`}>
                          <Icon className="text-lg" />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <h3 
                          className="text-lg font-bold text-[#001c45] uppercase tracking-wide"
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

            {/* Right Side: Photo Showcase Card */}
            <div className="w-full lg:w-[50%] shrink-0">
              <div className="relative w-full aspect-[4/3] rounded-[36px] overflow-hidden border border-[#001c45]/15 shadow-[0_15px_45px_rgba(0,28,69,0.08)] group cursor-pointer bg-white p-3">
                <div className="relative w-full h-full rounded-[28px] overflow-hidden">
                  <Image
                    src="/images/campus/c-library.jpg"
                    alt="SMASC Library interior spaces"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover group-hover:scale-103 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#000e23]/30 to-transparent z-10" />
                  <div className="absolute inset-4 border border-[#f6d12e]/20 rounded-2xl pointer-events-none z-20 group-hover:border-[#f6d12e]/40 transition-colors duration-300" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}
