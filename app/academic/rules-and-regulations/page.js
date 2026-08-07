import Image from "next/image";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { 
  FaUserLock, 
  FaMoneyCheckAlt, 
  FaUniversity, 
  FaBan, 
  FaUserSlash, 
  FaUsers, 
  FaGavel, 
  FaClock, 
  FaUserTie, 
  FaIdCard, 
  FaUserFriends, 
  FaExclamationTriangle 
} from "react-icons/fa";

export const metadata = {
  title: "Rules and Regulations | Sri Muthukumaran Arts and Science College",
  description:
    "Review the general admission rules, college timings, dress code, counseling resources, and code of conduct policies at Sri Muthukumaran Arts and Science College (SMASC).",
};

const generalRules = [
  { text: "Right of admission reserved", icon: FaUserLock, color: "text-[#001c45] bg-[#001c45]/5" },
  { text: "Fee structure subject to change", icon: FaMoneyCheckAlt, color: "text-amber-600 bg-amber-50" },
  { text: "Admission approval subject to University of Madras approval", icon: FaUniversity, color: "text-blue-600 bg-blue-50" },
  { text: "Union or association activities prohibited", icon: FaBan, color: "text-rose-600 bg-rose-50" },
  { text: "Expulsion policy for serious irregularities", icon: FaUserSlash, color: "text-red-600 bg-red-50" },
  { text: "Campus behavior expectations", icon: FaUsers, color: "text-purple-600 bg-purple-50" },
  { text: "Anti-ragging policy strictly enforced", icon: FaGavel, color: "text-teal-600 bg-teal-50" },
];

const collegeRules = [
  { title: "College Timing", text: "8:30 AM to 1:20 PM", icon: FaClock, color: "text-indigo-600 bg-indigo-50" },
  { title: "Dress Code", text: "Decent and formal dress code expected inside campus", icon: FaUserTie, color: "text-emerald-600 bg-emerald-50" },
  { title: "Identity Cards", text: "ID cards must be worn visibly at all times in college premises", icon: FaIdCard, color: "text-[#001c45] bg-[#001c45]/5" },
  { title: "Student Counseling", text: "Dedicated staff members in charge of student counseling and support", icon: FaUserFriends, color: "text-violet-600 bg-violet-50" },
  { title: "Ragging Policy", text: "Strictly prohibited inside and outside the college campus", icon: FaExclamationTriangle, color: "text-red-600 bg-red-50" },
];

export default function RulesPage() {
  return (
    <main className="text-slate-800 bg-slate-50/50 min-h-screen">
      
      {/* ══ HERO SECTION ══ h-[85vh] matched to department pages */}
      <section className="relative h-[85vh] min-h-[500px] max-h-[750px] flex items-stretch overflow-hidden">
        <Image
          src="/images/campus/our-campus.jpg"
          alt="SMASC Campus Policies"
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "center 40%" }}
        />
        {/* Dark gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#000e23]/95 via-[#000e23]/60 to-[#000e23]/25 z-10" />

        <div className="max-w-[1200px] mx-auto px-6 w-full relative z-20 py-10 flex flex-col justify-between h-full box-border">
          {/* Breadcrumbs Top-Aligned */}
          <div className="flex justify-start w-full mb-7">
            <Breadcrumbs items={[
              { label: "Home", href: "/" },
              { label: "Academic" },
              { label: "Rules and Regulations" }
            ]} />
          </div>

          {/* Hero Content Bottom-Aligned */}
          <div className="w-full pb-10">
            <p className="text-[#f6d12e] text-xs font-extrabold tracking-widest uppercase mb-4 block" style={{ fontFamily: "var(--font-ui)" }}>
              Regulations
            </p>
            <h1 className="text-white text-4xl md:text-6xl font-bold mb-4 tracking-tight" style={{ fontFamily: "var(--font-collegiate)" }}>
              Rules & Regulations
            </h1>
            <p className="text-white/70 text-sm md:text-base max-w-[550px] leading-relaxed">
              Understand the operational code of conduct, campus timing rules, and general regulations governing students at Sri Muthukumaran Arts and Science College.
            </p>
          </div>
        </div>
      </section>

      {/* ══ GENERAL AND COLLEGE RULES SECTION ══ */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Column 1: General Rules and Regulations */}
            <div className="bg-white border border-slate-200 rounded-[28px] p-6 md:p-8 shadow-[0_4px_25px_rgba(0,28,69,0.02)]">
              {/* Header */}
              <div className="flex items-center gap-3 mb-8 pb-4 border-b border-slate-100">
                <span className="w-1.5 h-6 bg-[#f6d12e] rounded-full shrink-0" />
                <h2 className="text-lg font-extrabold text-[#001c45] uppercase tracking-wider" style={{ fontFamily: "var(--font-ui)" }}>
                  General Rules & Regulations
                </h2>
              </div>

              {/* Rules List */}
              <div className="space-y-5">
                {generalRules.map((rule, idx) => {
                  const Icon = rule.icon;
                  return (
                    <div key={idx} className="flex gap-4 items-start">
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border border-slate-100 shadow-sm ${rule.color}`}>
                        {Icon && <Icon style={{ fontSize: "14px" }} />}
                      </div>
                      <p className="text-slate-700 text-sm font-semibold pt-1">
                        {rule.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Column 2: College Rules and Regulations */}
            <div className="bg-white border border-slate-200 rounded-[28px] p-6 md:p-8 shadow-[0_4px_25px_rgba(0,28,69,0.02)]">
              {/* Header */}
              <div className="flex items-center gap-3 mb-8 pb-4 border-b border-slate-100">
                <span className="w-1.5 h-6 bg-[#f6d12e] rounded-full shrink-0" />
                <h2 className="text-lg font-extrabold text-[#001c45] uppercase tracking-wider" style={{ fontFamily: "var(--font-ui)" }}>
                  College Rules & Regulations
                </h2>
              </div>

              {/* Rules list with subtexts */}
              <div className="space-y-5">
                {collegeRules.map((rule, idx) => {
                  const Icon = rule.icon;
                  return (
                    <div key={idx} className="flex gap-4 items-start">
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border border-slate-100 shadow-sm ${rule.color}`}>
                        {Icon && <Icon style={{ fontSize: "14px" }} />}
                      </div>
                      <div>
                        <h4 className="text-[#001c45] text-sm font-bold" style={{ fontFamily: "var(--font-ui)" }}>
                          {rule.title}
                        </h4>
                        <p className="text-slate-600 text-xs mt-0.5 leading-relaxed">
                          {rule.text}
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
