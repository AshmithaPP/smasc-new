import Image from "next/image";
import Link from "next/link";
import { FaIdCard, FaFileInvoice, FaHandshake, FaStamp } from "react-icons/fa";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

export const metadata = {
  title: "Selection Procedure | Sri Muthukumaran Arts and Science College",
  description:
    "Review the candidate Selection Procedure, documentation scrutiny protocols, and enrollment criteria at Sri Muthukumaran Arts and Science College (SMASC).",
};

const selectionSteps = [
  {
    icon: FaIdCard,
    title: "Interview Cards",
    desc: "Dispatched to eligible candidates who successfully meet screening criteria and department requirements.",
    color: "text-blue-600 bg-blue-50 border-blue-100",
  },
  {
    icon: FaFileInvoice,
    title: "Document Scrutiny",
    desc: "Verification and rigorous assessment of original certifications by academic committees.",
    color: "text-purple-600 bg-purple-50 border-purple-100",
  },
  {
    icon: FaHandshake,
    title: "Admission Cards",
    desc: "Formally issued to candidates post successful interview rounds and completion of fee payments.",
    color: "text-emerald-600 bg-emerald-50 border-emerald-100",
  },
  {
    icon: FaStamp,
    title: "Enrolment Submission",
    desc: "Permanent seat allocation is confirmed upon lodging required original certificates in the records office.",
    color: "text-amber-600 bg-amber-50 border-amber-100",
  },
];

export default function SelectionProcedurePage() {
  return (
    <main className="text-slate-800 bg-slate-50/50 min-h-screen">
      
      {/* ══ HERO BANNER ══ matches standard h-[85vh] on other pages */}
      <section className="relative h-[85vh] min-h-[500px] max-h-[750px] flex items-stretch overflow-hidden">
        <Image
          src="/images/admissions/A2.png"
          alt="SMASC Selection Procedure Banner"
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
              { label: "Admission", href: "/admission/procedure" },
              { label: "Selection Procedure" }
            ]} />
          </div>

          {/* Hero Content Bottom-Aligned */}
          <div className="w-full pb-16">
            <p className="text-[#f6d12e] text-xs font-extrabold tracking-widest uppercase mb-4 block" style={{ fontFamily: "var(--font-ui)" }}>
              Screening Guidelines
            </p>
            <h1 className="text-white text-5xl md:text-7xl font-bold mb-5 tracking-tight uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              Selection Procedure
            </h1>
            <p className="text-white/70 text-base md:text-lg max-w-[550px] leading-relaxed">
              Standard review criteria, certificate scrutiny, and final enrollment locking guidelines.
            </p>
          </div>
        </div>
      </section>

      {/* ══ DETAILS CONTENT SECTION ══ */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
            
            {/* Left Side: Program Content */}
            <div className="flex-1 space-y-6">
              <span className="inline-block text-[#001c45] text-[10px] font-extrabold tracking-widest uppercase bg-[#001c45]/5 px-3.5 py-1.5 rounded-full" style={{ fontFamily: "var(--font-ui)" }}>
                Seat Allocation
              </span>
              <h2 
                className="text-3xl md:text-4xl font-extrabold text-[#001c45] uppercase tracking-wide leading-tight"
                style={{ fontFamily: "var(--font-collegiate)" }}
              >
                Selection Procedure Details
              </h2>
              
              <div className="bg-slate-50 border-l-4 border-[#f6d12e] p-6 rounded-r-[24px] shadow-[0_4px_25px_rgba(0,28,69,0.01)]">
                <p className="text-slate-700 text-sm md:text-base leading-relaxed font-semibold italic font-sans">
                  Seats are locked solely based on merit guidelines, category regulations, and performance in documents scrutiny verification.
                </p>
              </div>

              <p className="text-slate-500 text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                Qualified applications undergo systematic verification. Standard rules from the Government of Tamil Nadu and Madras University guide the complete selection phase.
              </p>
            </div>

            {/* Right Side: Photo Showcase Card */}
            <div className="w-full lg:w-[46%] shrink-0">
              <div className="relative w-full aspect-[4/3] rounded-[36px] overflow-hidden border border-[#001c45]/15 shadow-[0_15px_45px_rgba(0,28,69,0.08)] group cursor-pointer bg-white p-3">
                <div className="relative w-full h-full rounded-[28px] overflow-hidden">
                  <Image
                    src="/images/admissions/A2.png"
                    alt="SMASC Selection Verification"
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

      {/* ══ STEP ROADMAP TIMELINE SECTION ══ */}
      <section className="py-24 bg-slate-50/50 border-t border-slate-200/60">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-20">
            <span className="inline-block text-[#001c45] text-[10px] font-extrabold tracking-widest uppercase bg-[#001c45]/5 px-3.5 py-1.5 rounded-full mb-3" style={{ fontFamily: "var(--font-ui)" }}>
              Step Guide
            </span>
            <h2 className="text-3xl font-extrabold text-[#001c45] tracking-tight uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              Verification Steps
            </h2>
            <p className="text-slate-500 text-sm md:text-base leading-relaxed mt-2" style={{ fontFamily: "var(--font-sans)" }}>
              Learn how selection reviews are processed from eligibility cards to original document registry locks.
            </p>
          </div>

          {/* Vertical step roadmap with track line */}
          <div className="relative max-w-4xl mx-auto space-y-12 pl-8 md:pl-20 border-l-2 border-slate-200/80">
            {selectionSteps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={idx} className="relative group">
                  
                  {/* Circular Step Number aligned directly on the vertical line */}
                  <div 
                    className="absolute -left-[53px] md:-left-[101px] top-0 flex items-center justify-center w-10 h-10 md:w-16 md:h-16 rounded-full bg-white border-2 border-[#001c45] shadow-md group-hover:border-[#f6d12e] transition-all duration-300"
                    style={{ zIndex: 10 }}
                  >
                    <span 
                      className="text-[#001c45] font-black text-sm md:text-xl" 
                      style={{ fontFamily: "var(--font-collegiate)" }}
                    >
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Step details container */}
                  <div className="bg-white border border-slate-200/80 rounded-[28px] p-6 md:p-8 shadow-[0_4px_25px_rgba(0,28,69,0.01)] hover:shadow-[0_15px_35px_rgba(0,28,69,0.06)] hover:border-[#001c45]/20 hover:-translate-y-1 transition-all duration-350 flex flex-col md:flex-row items-start gap-6">
                    {/* Icon container */}
                    <div className={`w-max p-4 rounded-xl border shrink-0 ${step.color} shadow-sm`}>
                      <Icon className="text-xl md:text-2xl" />
                    </div>

                    {/* Content details */}
                    <div className="space-y-2">
                      <h3 
                        className="text-lg md:text-xl font-extrabold text-[#001c45] uppercase tracking-wide group-hover:text-[#f6d12e] transition-colors duration-300"
                        style={{ fontFamily: "var(--font-collegiate)" }}
                      >
                        {step.title}
                      </h3>
                      <p className="text-slate-600 text-sm md:text-base leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                        {step.desc}
                      </p>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </section>

    </main>
  );
}
