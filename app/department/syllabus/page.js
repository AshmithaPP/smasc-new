import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { 
  FaScroll, 
  FaBookOpen, 
  FaChartLine, 
  FaChartBar, 
  FaMoneyBillWave, 
  FaUniversity, 
  FaLaptopCode, 
  FaBriefcase, 
  FaCalculator, 
  FaAtom, 
  FaBrain, 
  FaDesktop, 
  FaGraduationCap 
} from "react-icons/fa";

export const metadata = {
  title: "Syllabus | Sri Muthukumaran Arts and Science College",
  description:
    "View and download department-wise academic syllabus for undergraduate (U.G) and postgraduate (P.G) programs at Sri Muthukumaran Arts and Science College (SMASC).",
};

const syllabusList = [
  { name: "BA Tamil Literature", link: "/ba-tamil-literature-syllabus", icon: FaScroll, color: "text-purple-600 bg-purple-50" },
  { name: "BA English", link: "/ba-english-syllabus", icon: FaBookOpen, color: "text-rose-600 bg-rose-50" },
  { name: "BBA", link: "/bba-syllabus", icon: FaChartLine, color: "text-amber-600 bg-amber-50" },
  { name: "B.Com General", link: "/b-com-general-syllabus", icon: FaChartBar, color: "text-[#001c45] bg-[#001c45]/5" },
  { name: "B.Com Accounting & Finance", link: "/b-com-accounting-finance-syllabus", icon: FaMoneyBillWave, color: "text-emerald-600 bg-emerald-50" },
  { name: "B.Com Bank Management", link: "/b-com-bank-management-syllabus", icon: FaUniversity, color: "text-blue-600 bg-blue-50" },
  { name: "B.Com Computer Applications", link: "/b-com-computer-applications-syllabus", icon: FaLaptopCode, color: "text-indigo-600 bg-indigo-50" },
  { name: "B.Com Corporate Secretaryship", link: "/b-com-corporate-secretaryship-syllabus", icon: FaBriefcase, color: "text-cyan-600 bg-cyan-50" },
  { name: "B.Sc Mathematics", link: "/b-sc-mathematics-syllabus", icon: FaCalculator, color: "text-teal-600 bg-teal-50" },
  { name: "B.Sc Physics", link: "/b-sc-physics-syllabus", icon: FaAtom, color: "text-orange-600 bg-orange-50" },
  { name: "B.Sc Computer Science", link: "/b-sc-computer-science-syllabus", icon: FaBrain, color: "text-[#001c45] bg-[#001c45]/5" },
  { name: "BCA", link: "/bca-syllabus", icon: FaDesktop, color: "text-violet-600 bg-violet-50" },
  { name: "M.Com", link: "/m-com-syllabus", icon: FaGraduationCap, color: "text-[#f6d12e] bg-[#f6d12e]/10" }
];

export default function SyllabusPage() {
  return (
    <main className="text-slate-800 bg-white min-h-screen">
      
      {/* ══ HERO ══ full-bleed library background image */}
      <section className="relative h-[85vh] min-h-[500px] max-h-[750px] flex items-stretch overflow-hidden">
        <Image
          src="/images/campus/library.jpg"
          alt="SMASC Library and Syllabus Resources"
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center 40%" }}
        />
        {/* Modern dark gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#000e23]/95 via-[#000e23]/60 to-[#000e23]/25 z-10" />

        <div className="max-w-[1200px] mx-auto px-6 w-full relative z-20 py-10 flex flex-col justify-between h-full box-border">
          {/* Breadcrumbs Top-Aligned */}
          <div className="flex justify-start w-full mb-7">
            <Breadcrumbs items={[
              { label: "Home", href: "/" },
              { label: "Syllabus" }
            ]} />
          </div>

          {/* Hero Content Bottom-Aligned */}
          <div className="w-full pb-16">
            <p className="text-[#f6d12e] text-xs font-extrabold tracking-widest uppercase mb-4 block" style={{ fontFamily: "var(--font-ui)" }}>
              Academic Resources
            </p>
            <h1 className="text-white text-5xl md:text-7xl font-bold mb-5 tracking-tight" style={{ fontFamily: "var(--font-collegiate)" }}>
              Syllabus
            </h1>
            <p className="text-white/70 text-base md:text-lg max-w-[550px] leading-relaxed">
              Access the complete, updated curriculum details for your respective undergraduate or postgraduate program.
            </p>
          </div>
        </div>
      </section>

      {/* ══ SYLLABUS LIST GRID ══ */}
      <section className="bg-white py-20 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          
          {/* Title Area */}
          <div className="mb-14">
            <span className="inline-block text-[#001c45] text-[10px] font-extrabold tracking-widest uppercase bg-[#001c45]/5 px-3.5 py-1.5 rounded-full mb-3" style={{ fontFamily: "var(--font-ui)" }}>
              Curriculum Info
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#001c45] tracking-tight mb-4" style={{ fontFamily: "var(--font-collegiate)" }}>
              Department-wise Syllabus
            </h2>
            <p className="text-slate-500 text-sm md:text-base leading-relaxed">
              Click on the button to view/download the syllabus for your programme.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {syllabusList.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div 
                  key={idx}
                  className="bg-white border border-slate-200 hover:border-[#001c45]/20 p-6 rounded-[24px] flex flex-col justify-between shadow-[0_4px_20px_rgba(0,28,69,0.03)] hover:shadow-[0_15px_30px_rgba(0,28,69,0.08)] hover:-translate-y-1 transition-all duration-300"
                >
                  <div>
                    {/* Modern Glassmorphic Icon Wrapper */}
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${item.color} shadow-sm border border-slate-100/50`}>
                      {Icon && <Icon style={{ fontSize: "20px" }} />}
                    </div>
                    
                    {/* Program Title */}
                    <h3 
                      className="text-[#001c45] text-base md:text-lg font-bold tracking-tight mb-6"
                      style={{ fontFamily: "var(--font-collegiate)" }}
                    >
                      {item.name}
                    </h3>
                  </div>

                  {/* View Syllabus CTA Link Button (Direct non-hash routing paths with gold background) */}
                  <Link 
                    href={item.link}
                    className="w-full py-3 px-5 bg-[#f6d12e] hover:bg-[#001c45] text-[#001c45] hover:text-white text-[11px] font-extrabold uppercase tracking-widest text-center rounded-xl shadow-[0_4px_12px_rgba(246,209,46,0.15)] hover:shadow-[0_4px_12px_rgba(0,28,69,0.2)] transition-all duration-300 block"
                    style={{ fontFamily: "var(--font-ui)" }}
                  >
                    View Syllabus
                  </Link>
                </div>
              );
            })}
          </div>

        </div>
      </section>

    </main>
  );
}
