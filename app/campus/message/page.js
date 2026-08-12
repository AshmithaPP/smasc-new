import Image from "next/image";
import { 
  FaLeaf, FaWater, FaBuilding, FaFlask, FaWifi, 
  FaBook, FaUtensils, FaMedkit, FaRunning, 
  FaHandshake, FaUserCheck, FaPhoneVolume 
} from "react-icons/fa";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

export const metadata = {
  title: "Campus Message | Sri Muthukumaran Arts and Science College",
  description:
    "Review Sri Muthukumaran Arts and Science College (SMASC) serene rural campus environment, key facilities, and guidelines for parents/guardians.",
};

const campusFacilities = [
  {
    icon: FaLeaf,
    title: "Pleasant Environment",
    desc: "The peaceful rural setting provides natural ventilation and clean air, helping students focus in a calm atmosphere.",
    color: "text-emerald-600 bg-emerald-50 border-emerald-100",
  },
  {
    icon: FaWater,
    title: "RO Water Facility",
    desc: "Access to clean and safe drinking water is ensured across all blocks with dedicated RO water filtration systems.",
    color: "text-blue-600 bg-blue-50 border-blue-100",
  },
  {
    icon: FaBuilding,
    title: "Spacious Classrooms",
    desc: "Well-ventilated and spacious learning halls designed to facilitate student engagement and effective teaching.",
    color: "text-purple-600 bg-purple-50 border-purple-100",
  },
  {
    icon: FaFlask,
    title: "Modern Laboratories",
    desc: "State-of-the-art departmental laboratories equipped with modern instruments, accessible to support research activities.",
    color: "text-rose-600 bg-rose-50 border-rose-100",
  },
  {
    icon: FaWifi,
    title: "Internet Facility",
    desc: "High-speed campus-wide internet connectivity, enabling students to access online resources and digital databases.",
    color: "text-sky-600 bg-sky-50 border-sky-100",
  },
  {
    icon: FaBook,
    title: "Well-Stocked Library",
    desc: "A vast central repository of textbooks, reference works, journals, and digital publications.",
    color: "text-indigo-600 bg-indigo-50 border-indigo-100",
  },
  {
    icon: FaUtensils,
    title: "Cafeteria",
    desc: "An on-campus cafeteria serving hygienic food, beverages, and snacks in a spacious social setting.",
    color: "text-amber-600 bg-amber-50 border-amber-100",
  },
  {
    icon: FaMedkit,
    title: "Medical Facility",
    desc: "Equipped on-campus health facility providing emergency medical care and basic healthcare support.",
    color: "text-red-600 bg-red-50 border-red-100",
  },
  {
    icon: FaRunning,
    title: "Playgrounds",
    desc: "Extensive playgrounds and field structures promoting physical fitness and diverse sports events.",
    color: "text-green-600 bg-green-50 border-green-100",
  },
];

const parentPoints = [
  {
    icon: FaHandshake,
    title: "Cooperate with Authorities",
    desc: "Engage with college administrations to support code enforcements and student disciplines.",
  },
  {
    icon: FaUserCheck,
    title: "Monitor Student Progress",
    desc: "Regularly check academic performance indices, test grades, and attendance metrics.",
  },
  {
    icon: FaPhoneVolume,
    title: "Meet Counselors Regularly",
    desc: "Coordinate periodic meetings with department advisors and counselors to align developmental roadmaps.",
  },
];

export default function CampusMessagePage() {
  return (
    <main className="text-slate-800 bg-slate-50/50 min-h-screen">
      
      {/* ══ HERO BANNER ══ matches standard h-[85vh] on other pages */}
      <section className="relative h-[85vh] min-h-[500px] max-h-[750px] flex items-stretch overflow-hidden">
        <Image
          src="/images/campus/c2.jpg"
          alt="Sri Muthukumaran College Rural Campus Banner"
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
              { label: "Campus Message" }
            ]} />
          </div>

          {/* Hero Content Bottom-Aligned */}
          <div className="w-full pb-16">
            <p className="text-[#f6d12e] text-xs font-extrabold tracking-widest uppercase mb-4 block" style={{ fontFamily: "var(--font-ui)" }}>
              Campus Overview &amp; Message
            </p>
            <h1 className="text-white text-5xl md:text-7xl font-bold mb-5 tracking-tight uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              Campus
            </h1>
            <p className="text-white/70 text-base md:text-lg max-w-[550px] leading-relaxed">
              Explore the serene environment, modern amenities, and parents support structures at SMASC.
            </p>
          </div>
        </div>
      </section>

      {/* ══ COMBINED MAIN CONTENT SECTION ══ (Overview, Facilities, and Parent Message in 1 unified section) */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
            
            {/* Left Side: Serene Overview, Photo, Parent Message */}
            <div className="w-full lg:w-[45%] space-y-10 lg:sticky lg:top-28">
              
              {/* Overview text */}
              <div className="space-y-6">
                <span className="inline-block text-[#001c45] text-[10px] font-extrabold tracking-widest uppercase bg-[#001c45]/5 px-3.5 py-1.5 rounded-full" style={{ fontFamily: "var(--font-ui)" }}>
                  Rural Serenity
                </span>
                <h2 
                  className="text-3xl md:text-4xl font-extrabold text-[#001c45] uppercase tracking-wide leading-tight"
                  style={{ fontFamily: "var(--font-collegiate)" }}
                >
                  Conducive Environment
                </h2>
                <p className="text-slate-600 text-sm md:text-base leading-relaxed font-sans">
                  Sri Muthukumaran Arts and Science College boasts a serene campus located in a peaceful rural area, providing an ideal environment for academic pursuits. The campus is designed to offer students a comfortable and conducive learning atmosphere, with several facilities that enhance both their academic and personal well-being.
                </p>
              </div>

              {/* Showcase photo */}
              <div className="relative w-full aspect-[16/10] rounded-[28px] overflow-hidden border border-[#001c45]/15 shadow-md group cursor-pointer bg-white p-2">
                <div className="relative w-full h-full rounded-[20px] overflow-hidden">
                  <Image
                    src="/images/campus/c2.jpg"
                    alt="SMASC Serene Campus Setting"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover group-hover:scale-103 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#000e23]/30 to-transparent z-10" />
                  <div className="absolute inset-4 border border-[#f6d12e]/20 rounded-xl pointer-events-none z-20 group-hover:border-[#f6d12e]/40 transition-colors duration-300" />
                </div>
              </div>

              {/* Message to Parents/Guardians */}
              <div className="space-y-6 pt-6 border-t border-slate-100">
                <h3 
                  className="text-xl font-extrabold text-[#001c45] uppercase tracking-wide"
                  style={{ fontFamily: "var(--font-collegiate)" }}
                >
                  Message to Parents / Guardians
                </h3>
                
                <div className="space-y-6">
                  {parentPoints.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <div key={idx} className="flex items-start gap-4">
                        <div className="p-2.5 rounded-xl border border-[#001c45]/10 bg-[#001c45]/5 text-[#001c45] mt-0.5 shrink-0">
                          <Icon className="text-sm md:text-base" />
                        </div>
                        <div className="space-y-0.5">
                          <h4 className="text-sm font-extrabold text-[#001c45] uppercase tracking-wide" style={{ fontFamily: "var(--font-collegiate)" }}>
                            {item.title}
                          </h4>
                          <p className="text-slate-600 text-xs md:text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Right Side: Converted Cardless List of 9 Campus Facilities */}
            <div className="w-full lg:w-[55%] space-y-8">
              <div className="border-b border-slate-100 pb-4 mb-6">
                <h3 
                  className="text-2xl font-extrabold text-[#001c45] uppercase tracking-wide"
                  style={{ fontFamily: "var(--font-collegiate)" }}
                >
                  Modern Amenities
                </h3>
              </div>

              <div className="space-y-8">
                {campusFacilities.map((fac, idx) => {
                  const Icon = fac.icon;
                  return (
                    <div 
                      key={idx} 
                      className="flex flex-col sm:flex-row items-start gap-5 pb-6 border-b border-slate-100 last:border-0 last:pb-0"
                    >
                      <div className="flex items-center gap-4 shrink-0">
                        <span 
                          className="text-3xl font-black text-[#001c45]/15 w-12"
                          style={{ fontFamily: "var(--font-collegiate)" }}
                        >
                          0{idx + 1}
                        </span>
                        <div className={`p-3 rounded-2xl border shrink-0 ${fac.color} shadow-sm`}>
                          <Icon className="text-lg" />
                        </div>
                      </div>

                      <div className="space-y-1 flex-grow">
                        <h4 
                          className="text-lg font-extrabold text-[#001c45] uppercase tracking-wide"
                          style={{ fontFamily: "var(--font-collegiate)" }}
                        >
                          {fac.title}
                        </h4>
                        <p className="text-slate-600 text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                          {fac.desc}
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
