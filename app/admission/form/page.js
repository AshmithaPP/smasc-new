import Image from "next/image";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import AdmissionForm from "@/components/sections/AdmissionForm";

export const metadata = {
  title: "Admission Form | Sri Muthukumaran Arts and Science College",
  description:
    "Fill out and submit the official Sri Muthukumaran Arts and Science College (SMASC) admission form online. Enter your personal, academic, parent, and course details.",
};

export default function AdmissionFormPage() {
  return (
    <main className="text-slate-800 bg-slate-50/50 min-h-screen">
      
      {/* ══ HERO BANNER ══ matches standard h-[85vh] on other pages */}
      <section className="relative h-[85vh] min-h-[500px] max-h-[750px] flex items-stretch overflow-hidden">
        <Image
          src="/images/admissions/A1.jpg"
          alt="SMASC Admissions Banner"
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "center 30%" }}
        />
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#000e23]/95 via-[#000e23]/60 to-[#000e23]/25 z-10" />

        <div className="max-w-[1240px] mx-auto px-6 w-full relative z-20 py-10 flex flex-col justify-between h-full box-border">
          {/* Breadcrumbs Top-Aligned */}
          <div className="flex justify-start w-full mb-7">
            <Breadcrumbs items={[
              { label: "Home", href: "/" },
              { label: "Admission", href: "/admission/procedure" },
              { label: "Admission Form" }
            ]} />
          </div>

          {/* Hero Content Bottom-Aligned */}
          <div className="w-full pb-16">
            <p className="text-[#f6d12e] text-xs font-extrabold tracking-widest uppercase mb-4 block" style={{ fontFamily: "var(--font-ui)" }}>
              Online Registration
            </p>
            <h1 className="text-white text-5xl md:text-7xl font-bold mb-5 tracking-tight uppercase" style={{ fontFamily: "var(--font-collegiate)" }}>
              Admission Form
            </h1>
            <p className="text-white/70 text-base md:text-lg max-w-[550px] leading-relaxed">
              Begin your enrollment process by completing our secure admission form.
            </p>
          </div>
        </div>
      </section>

      {/* ══ FORM CONTENT SECTION ══ */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1240px] mx-auto px-6">
          <AdmissionForm />
        </div>
      </section>

    </main>
  );
}
