import Image from "next/image";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import CoursesList from "./CoursesList";

export const metadata = {
  title: "Courses Offered | Sri Muthukumaran Arts and Science College",
  description:
    "Explore undergraduate (U.G) and postgraduate (P.G) programs offered under Shift I and Shift II at Sri Muthukumaran Arts and Science College (SMASC).",
};

export default function CoursesOfferedPage() {
  return (
    <main className="text-slate-800 bg-white min-h-screen">
      
      {/* ══ HERO ══ full-bleed courses banner */}
      <section className="relative h-[85vh] min-h-[500px] max-h-[750px] flex items-stretch overflow-hidden">
        <Image
          src="/images/courses/bcom-general.png"
          alt="Courses Offered - Sri Muthukumaran Arts and Science College"
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center 25%" }}
        />
        {/* Modern dark gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#000e23]/95 via-[#000e23]/60 to-[#000e23]/25 z-10" />

        <div className="max-w-[1200px] mx-auto px-6 w-full relative z-20 py-10 flex flex-col justify-between h-full box-border">
          {/* Breadcrumbs Top-Aligned */}
          <div className="flex justify-start w-full mb-7">
            <Breadcrumbs items={[
              { label: "Home", href: "/" },
              { label: "Department" },
              { label: "Courses Offered" }
            ]} />
          </div>

          {/* Hero Content Bottom-Aligned */}
          <div className="w-full pb-16">
            <p className="text-[#f6d12e] text-xs font-extrabold tracking-widest uppercase mb-4 block" style={{ fontFamily: "var(--font-ui)" }}>
              Academic Programs
            </p>
            <h1 className="text-white text-5xl md:text-7xl font-bold mb-5 tracking-tight" style={{ fontFamily: "var(--font-collegiate)" }}>
              Courses Offered
            </h1>
            <p className="text-white/70 text-base md:text-lg max-w-[550px] leading-relaxed">
              Empowering students with industry-relevant undergraduate and postgraduate programs across Shift I and Shift II.
            </p>
          </div>
        </div>
      </section>

      {/* ══ MAIN PROGRAMS LIST SECTION ══ */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <CoursesList />
        </div>
      </section>

    </main>
  );
}
