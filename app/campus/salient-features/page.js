import Image from "next/image";
import { FaBuilding, FaUserTie, FaRunning, FaBriefcase, FaCheck } from "react-icons/fa";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

export const metadata = {
  title: "Salient Features | Sri Muthukumaran Arts and Science College",
  description:
    "Explore the Salient Features, state-of-the-art labs, library setups, smart classrooms, sports spaces, and placement wings at Sri Muthukumaran Arts and Science College (SMASC).",
};

const featureGroups = [
  {
    icon: FaBuilding,
    title: "Infrastructure & Labs",
    color: "border-blue-200 text-blue-700",
    items: [
      { name: "Spacious Classrooms", desc: "Well-ventilated and spacious classrooms facilitate effective teaching and student engagement." },
      { name: "Well-Equipped Departmental Laboratories", desc: "Modern laboratories support practical learning and research activities in each department." },
      { name: "Communication Lab for Spoken English", desc: "A dedicated lab enhances students' spoken English skills, crucial for professional development." },
      { name: "Well-Stocked Libraries", desc: "A vast collection of books, journals, and digital resources supports academic and research needs." },
      { name: "Seminar Hall", desc: "A dedicated hall hosts lectures, presentations, and discussions, fostering academic and professional growth." },
      { name: "Auditorium", desc: "A spacious auditorium accommodates significant college events, conferences, and cultural programs." },
      { name: "Smart Classroom Available", desc: "Interactive learning experiences are facilitated through smart classrooms with advanced teaching aids." },
      { name: "RO Water Drinking Facility", desc: "Clean and safe drinking water is accessible through RO water facilities." },
    ],
  },
  {
    icon: FaUserTie,
    title: "Eminent Mentorship & Support",
    color: "border-purple-200 text-purple-700",
    items: [
      { name: "Eminent Faculties", desc: "Highly qualified and experienced faculty members deliver quality education and mentor students." },
      { name: "Medical Facilities", desc: "On-campus medical facilities ensure access to healthcare services and medical assistance." },
      { name: "Transport Facilities", desc: "Safe and convenient transport services are available for students and staff." },
      { name: "Hostel Facilities", desc: "Comfortable and secure hostel accommodations foster a supportive community living environment." },
    ],
  },
  {
    icon: FaRunning,
    title: "Student Life & Clubs",
    color: "border-emerald-200 text-emerald-700",
    items: [
      { name: "Sports Activities", desc: "Extensive playgrounds and sports facilities promote physical fitness and teamwork." },
      { name: "N.S.S Activities", desc: "Community service and volunteerism are encouraged through National Service Scheme activities." },
      { name: "Extra-Curricular Activities", desc: "Clubs and societies support holistic development by nurturing diverse interests and talents." },
      { name: "Department Association Activities", desc: "Each department hosts association activities, fostering a vibrant academic community." },
    ],
  },
  {
    icon: FaBriefcase,
    title: "Professional Readiness & Placement",
    color: "border-amber-200 text-amber-700",
    items: [
      { name: "Conferences/Seminars Organized", desc: "Regular conferences and seminars expose students to industry trends and academic advancements." },
      { name: "Training for Aptitude and Interview", desc: "Specialized training enhances students' aptitude and interview skills." },
      { name: "Placement for Meritorious Students", desc: "Dedicated placement services secure job opportunities for meritorious students." },
      { name: "Industrial Visits", desc: "Organized industrial visits provide practical insights into industry operations." },
      { name: "Workshops Organized", desc: "Hands-on experience and skill development are offered through various workshops." },
    ],
  },
];

export default function SalientFeaturesPage() {
  return (
    <main className="text-slate-800 bg-slate-50/50 min-h-screen">
      
      {/* ══ HERO BANNER ══ matches standard h-[85vh] on other pages */}
      <section className="relative h-[85vh] min-h-[500px] max-h-[750px] flex items-stretch overflow-hidden">
        <Image
          src="/images/campus/our-campus.jpg"
          alt="SMASC Salient Features Banner"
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
              { label: "Salient Features" }
            ]} />
          </div>

          {/* Hero Content Bottom-Aligned */}
          <div className="w-full pb-16">
            <p className="text-[#f6d12e] text-xs font-extrabold tracking-widest uppercase mb-4 block" style={{ fontFamily: "var(--font-ui)" }}>
              Key Highlights
            </p>
            <h1 className="text-white text-5xl md:text-7xl font-bold mb-5 tracking-tight uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              Salient Features
            </h1>
            <p className="text-white/70 text-base md:text-lg max-w-[550px] leading-relaxed">
              Explore the core infrastructure, academic excellence parameters, and career support assets of SMASC.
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
                At a Glance
              </span>
              <h2 
                className="text-3xl md:text-4xl font-extrabold text-[#001c45] uppercase tracking-wide leading-tight"
                style={{ fontFamily: "var(--font-collegiate)" }}
              >
                Distinguished Assets of SMASC
              </h2>
              
              <div className="bg-slate-50 border-l-4 border-[#f6d12e] p-6 rounded-r-[24px] shadow-[0_4px_25px_rgba(0,28,69,0.01)]">
                <p className="text-slate-700 text-sm md:text-base leading-relaxed font-semibold italic font-sans">
                  We integrate well-ventilated learning blocks, highly qualified subject curators, modern laboratories, and safe logistics channels to deliver a rich college experience.
                </p>
              </div>

              <p className="text-slate-500 text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                Sri Muthukumaran Arts and Science College ensures every student has access to top-tier physical spaces and training pathways required to configure successful corporate entries.
              </p>
            </div>

            {/* Right Side: Photo Showcase Card */}
            <div className="w-full lg:w-[46%] shrink-0">
              <div className="relative w-full aspect-[4/3] rounded-[36px] overflow-hidden border border-[#001c45]/15 shadow-[0_15px_45px_rgba(0,28,69,0.08)] group cursor-pointer bg-white p-3">
                <div className="relative w-full h-full rounded-[28px] overflow-hidden">
                  <Image
                    src="/images/campus/c4.jpg"
                    alt="SMASC Facilities Overview"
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

      {/* ══ GRID-LESS FEATURE CATEGORIES ══ */}
      <section className="py-24 bg-slate-50/50 border-t border-slate-200/60">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-20">
            <span className="inline-block text-[#001c45] text-[10px] font-extrabold tracking-widest uppercase bg-[#001c45]/5 px-3.5 py-1.5 rounded-full mb-3" style={{ fontFamily: "var(--font-ui)" }}>
              Core Features
            </span>
            <h2 className="text-3xl font-extrabold text-[#001c45] tracking-tight uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              Facilities &amp; Offerings
            </h2>
            <p className="text-slate-500 text-sm md:text-base leading-relaxed mt-2" style={{ fontFamily: "var(--font-sans)" }}>
              Review the detailed breakdown of features categorized into academic infrastructure, care units, clubs, and placement services.
            </p>
          </div>

          {/* Clean Cardless List layout segmented by category */}
          <div className="space-y-20">
            {featureGroups.map((group, groupIdx) => {
              const GroupIcon = group.icon;
              return (
                <div key={groupIdx} className="space-y-8">
                  {/* Category Title Block */}
                  <div className="flex items-center gap-4 border-b border-slate-200 pb-5">
                    <div className={`p-3.5 rounded-xl border-2 bg-white ${group.color}`}>
                      <GroupIcon className="text-2xl" />
                    </div>
                    <h3 
                      className="text-2xl font-black text-[#001c45] uppercase tracking-wide"
                      style={{ fontFamily: "var(--font-collegiate)" }}
                    >
                      {group.title}
                    </h3>
                  </div>

                  {/* List of Features in this category */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 pl-4">
                    {group.items.map((item, itemIdx) => (
                      <div key={itemIdx} className="flex items-start gap-4">
                        {/* Gold Check Bullet */}
                        <div className="p-1.5 rounded-full bg-[#f6d12e]/10 border border-[#f6d12e]/30 text-[#e0bc20] mt-1 shrink-0">
                          <FaCheck className="text-[10px]" />
                        </div>
                        <div className="space-y-1">
                          <h4 
                            className="text-base font-extrabold text-[#001c45] uppercase tracking-wide"
                            style={{ fontFamily: "var(--font-collegiate)" }}
                          >
                            {item.name}
                          </h4>
                          <p className="text-slate-600 text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    ))}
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
