import Image from "next/image";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import BlogsView from "./BlogsView";

export const metadata = {
  title: "Admissions Blogs & Guides | Sri Muthukumaran Arts and Science College",
  description:
    "Read our admission guides, top course recommendation guides, and commerce career advice articles at Sri Muthukumaran Arts and Science College (SMASC).",
};

const blogArticles = [
  {
    id: 1,
    title: "Top Courses After 12th for Commerce Students in Chennai 2026",
    excerpt: "Top Courses After 12th for Commerce Students in Chennai (2026 Guide) - Explore career options, B.Com variations, and professional accounting pathways.",
    category: "Commerce",
    date: "August 10, 2026",
    readTime: "5 Min Read",
    image: "/images/courses/bcom-general.png",
  },
  {
    id: 2,
    title: "Best Arts College Admission Open in Chennai 2026",
    excerpt: "Best Arts College Admission Open in Chennai 2026 - Find eligibility standards, registration pathways, and highlights of Sri Muthukumaran Arts & Science College.",
    category: "Admissions",
    date: "August 09, 2026",
    readTime: "4 Min Read",
    image: "/images/courses/ba-tamil.webp",
  },
  {
    id: 3,
    title: "UG and PG Admissions Open in Chennai Arts College 2026",
    excerpt: "UG and PG Admissions Open in Chennai Arts College (2026 Guide) - Complete overview of undergraduate and postgraduate courses open for applications.",
    category: "Admissions",
    date: "August 08, 2026",
    readTime: "6 Min Read",
    image: "/images/courses/bcom-ca.png",
  },
  {
    id: 4,
    title: "Apply Now for B.Com and BBA Admissions in Chennai 2026",
    excerpt: "Apply Now for B.Com and BBA Admissions in Chennai (2026) - Secure your seats for Bachelor of Commerce and Business Administration programs.",
    category: "Commerce",
    date: "August 06, 2026",
    readTime: "4 Min Read",
    image: "/images/courses/bba.png",
  },
  {
    id: 5,
    title: "Best College for Commerce Students in Chennai 2026",
    excerpt: "Best College for Commerce Students in Chennai (2026 Guide) - Why Sri Muthukumaran College offers top-tier placement preparation for commerce streams.",
    category: "Commerce",
    date: "August 05, 2026",
    readTime: "5 Min Read",
    image: "/images/courses/bcom-af.png",
  },
  {
    id: 6,
    title: "Study B.Sc Mathematics in Chennai With Placement 2026",
    excerpt: "Study B.Sc Mathematics in Chennai With Placement (2026 Guide) - Core syllabus details, higher education opportunities, and corporate placement partners.",
    category: "Science & Humanities",
    date: "August 03, 2026",
    readTime: "5 Min Read",
    image: "/images/courses/bsc-physics.jpg",
  },
  {
    id: 7,
    title: "Top B.Com Accounting and Finance Course in Chennai 2026",
    excerpt: "Top B.Com Accounting and Finance Course in Chennai (2026 Guide) - Specialization breakdown, professional scope, and career placement insights.",
    category: "Commerce",
    date: "August 02, 2026",
    readTime: "6 Min Read",
    image: "/images/courses/bcom-cs.png",
  },
  {
    id: 8,
    title: "Apply Online for Chennai Arts College Admissions 2026",
    excerpt: "Apply Online for Chennai Arts College Admissions (2026 Guide) - Follow our step-by-step digital application guide to register for courses.",
    category: "Admissions",
    date: "August 01, 2026",
    readTime: "4 Min Read",
    image: "/images/gallery/gallery1.png",
  },
  {
    id: 9,
    title: "M.Com Admission Open in Chennai Arts College 2026",
    excerpt: "M.Com Admission Open in Chennai Arts College (2026 Guide) - Advance your career in trade, accounting, and taxation with postgraduate admissions.",
    category: "Commerce",
    date: "July 28, 2026",
    readTime: "5 Min Read",
    image: "/images/courses/mcom-general.png",
  },
  {
    id: 10,
    title: "BA English Admission Guide for Chennai Students 2026",
    excerpt: "BA English Admission Guide for Chennai Students (2026) - Scope of English literature courses, soft skills training, and creative writing programs.",
    category: "Science & Humanities",
    date: "July 25, 2026",
    readTime: "4 Min Read",
    image: "/images/courses/ba-english.jpg",
  },
];

export default function BlogsPage() {
  return (
    <main className="text-slate-800 bg-slate-50/50 min-h-screen">
      
      {/* ══ HERO SECTION ══ h-[85vh] matched to other pages */}
      <section className="relative h-[85vh] min-h-[500px] max-h-[750px] flex items-stretch overflow-hidden">
        <Image
          src="/images/campus/library.jpg"
          alt="SMASC College Library and Reading Blogs"
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "center 40%" }}
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#000e23]/95 via-[#000e23]/60 to-[#000e23]/25 z-10" />

        <div className="max-w-[1200px] mx-auto px-6 w-full relative z-20 py-10 flex flex-col justify-between h-full box-border">
          {/* Breadcrumbs Top-Aligned */}
          <div className="flex justify-start w-full mb-7">
            <Breadcrumbs items={[
              { label: "Home", href: "/" },
              { label: "Blogs" }
            ]} />
          </div>

          {/* Hero Content Bottom-Aligned */}
          <div className="w-full pb-10">
            <p className="text-[#f6d12e] text-xs font-extrabold tracking-widest uppercase mb-4 block" style={{ fontFamily: "var(--font-ui)" }}>
              Student Guides
            </p>
            <h1 className="text-white text-4xl md:text-6xl font-bold mb-4 tracking-tight" style={{ fontFamily: "var(--font-collegiate)" }}>
              Admissions Blog
            </h1>
            <p className="text-white/70 text-sm md:text-base max-w-[550px] leading-relaxed">
              Read course guides, career selection tips, and application walkthroughs written by our academic counselors at Sri Muthukumaran Arts and Science College.
            </p>
          </div>
        </div>
      </section>

      {/* ══ CONTENT SECTION ══ */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="inline-block text-[#001c45] text-[10px] font-extrabold tracking-widest uppercase bg-[#001c45]/5 px-3.5 py-1.5 rounded-full mb-3" style={{ fontFamily: "var(--font-ui)" }}>
              Articles & Resources
            </span>
            <h2 className="text-3xl font-extrabold text-[#001c45] tracking-tight mb-4" style={{ fontFamily: "var(--font-collegiate)" }}>
              Explore Career Guides
            </h2>
            <p className="text-slate-500 text-sm md:text-base leading-relaxed">
              Find articles related to admissions open, B.Com streams, and career opportunities at Chennai's leading arts and science colleges.
            </p>
          </div>

          {/* Blogs list view client component */}
          <BlogsView blogs={blogArticles} />
        </div>
      </section>

    </main>
  );
}
