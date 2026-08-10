import Image from "next/image";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { FaPenSquare, FaEnvelopeOpenText, FaUserFriends } from "react-icons/fa";

export const metadata = {
  title: "Model Exam & Class Test | Sri Muthukumaran Arts and Science College",
  description:
    "Review academic evaluation schedules, model exams, class test policies, and parents-teachers communication channels at Sri Muthukumaran Arts and Science College (SMASC).",
};

export default function ModelExamPage() {
  const guidelines = [
    {
      title: "Regular Examinations & Tests",
      desc: "Regular model examinations and class tests are conducted systematically to evaluate student understanding and build confidence for university examinations.",
      icon: FaPenSquare,
      color: "bg-blue-50 text-blue-600 border-blue-100",
    },
    {
      title: "Direct Parent Communication",
      desc: "Test results, attendance records, and academic progress reports are regularly communicated to parents to keep them closely involved in their ward's progress.",
      icon: FaEnvelopeOpenText,
      color: "bg-emerald-50 text-emerald-600 border-emerald-100",
    },
    {
      title: "Collaborative Progress Monitoring",
      desc: "Parents are highly encouraged to actively monitor their child's academic development and discuss specific concerns or goals directly with the Principal.",
      icon: FaUserFriends,
      color: "bg-amber-50 text-amber-600 border-amber-100",
    },
  ];

  return (
    <main className="text-slate-800 bg-slate-50/50 min-h-screen">
      
      {/* ══ HERO SECTION ══ h-[85vh] matched to department/academic pages */}
      <section className="relative h-[85vh] min-h-[500px] max-h-[750px] flex items-stretch overflow-hidden">
        <Image
          src="/images/campus/classrooms.jpg"
          alt="SMASC Classroom and Examinations"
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
              { label: "Model Exam / Class Test" }
            ]} />
          </div>

          {/* Hero Content Bottom-Aligned */}
          <div className="w-full pb-10">
            <p className="text-[#f6d12e] text-xs font-extrabold tracking-widest uppercase mb-4 block" style={{ fontFamily: "var(--font-ui)" }}>
              Evaluations
            </p>
            <h1 className="text-white text-4xl md:text-6xl font-bold mb-4 tracking-tight" style={{ fontFamily: "var(--font-collegiate)" }}>
              Model Exam / Class Test
            </h1>
            <p className="text-white/70 text-sm md:text-base max-w-[550px] leading-relaxed">
              Review regular internal evaluations, reporting protocols, and parents-teachers collaborative monitoring systems.
            </p>
          </div>
        </div>
      </section>

      {/* ══ CONTENT SECTION ══ */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left: Guidelines Cards List */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="inline-block text-[#001c45] text-[10px] font-extrabold tracking-widest uppercase bg-[#001c45]/5 px-3.5 py-1.5 rounded-full mb-3" style={{ fontFamily: "var(--font-ui)" }}>
                  Academic Assessment
                </span>
                <h2 className="text-3xl font-extrabold text-[#001c45] tracking-tight mb-4" style={{ fontFamily: "var(--font-collegiate)" }}>
                  Evaluation & Reporting
                </h2>
                <p className="text-slate-500 text-sm md:text-base leading-relaxed mb-8">
                  We believe in continuous assessment to help students track their strengths and areas of growth throughout each semester.
                </p>
              </div>

              {/* Assessment Cards List */}
              <div className="space-y-4">
                {guidelines.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div 
                      key={idx}
                      className="bg-white border border-slate-200 rounded-[24px] p-6 flex gap-5 shadow-[0_4px_25px_rgba(0,28,69,0.01)] hover:shadow-[0_12px_24px_rgba(0,28,69,0.04)] hover:border-[#001c45]/20 transition-all duration-300 items-start"
                    >
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border ${item.color}`}>
                        {Icon && <Icon style={{ fontSize: "18px" }} />}
                      </div>
                      <div>
                        <h3 
                          className="text-[#001c45] font-bold text-base md:text-lg mb-2"
                          style={{ fontFamily: "var(--font-collegiate)" }}
                        >
                          {item.title}
                        </h3>
                        <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Framed Picture of the Classrooms */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/3] rounded-[32px] overflow-hidden border border-slate-100 shadow-[0_15px_30px_rgba(0,28,69,0.08)]">
                <Image
                  src="/images/campus/classrooms.jpg"
                  alt="Students taking model exams in classroom"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                {/* Clean, subtle gold diagonal overlay highlight */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#f6d12e]/25 to-transparent z-15" />
              </div>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}
