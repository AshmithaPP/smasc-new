import Image from "next/image";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import GalleryView from "./GalleryView";

export const metadata = {
  title: "Events Gallery | Sri Muthukumaran Arts and Science College",
  description:
    "Explore photo galleries of graduations, culturals, sports days, seminars, and other events celebrated at Sri Muthukumaran Arts and Science College (SMASC).",
};

// Rich nested database representing Albums containing lists of Photos
const galleryAlbums = [
  {
    title: "Muthamizh Vizha",
    cover: "/images/gallery/gallery-tamilvila.png",
    category: "Celebrations",
    photos: [
      "/images/gallery/gallery-tamilvila.png",
      "/images/gallery/gallery1.png",
      "/images/gallery/gallery-culturals.png",
      "/images/gallery/gallery-freshers.png",
    ],
  },
  {
    title: "Convocation Ceremony",
    cover: "/images/gallery/gallery-convocation.png",
    category: "Activities",
    photos: [
      "/images/gallery/gallery-convocation.png",
      "/images/gallery/gallery-graduation.png",
      "/images/gallery/gallery1.png",
    ],
  },
  {
    title: "Sports Day Celebration",
    cover: "/images/gallery/gallery-sportsday.png",
    category: "Sports",
    photos: [
      "/images/gallery/gallery-sportsday.png",
      "/images/gallery/gallery-sports.png",
      "/images/campus/sports.jpg",
    ],
  },
  {
    title: "Pongal Day Celebration 2026",
    cover: "/images/gallery/gallery-pongal.png",
    category: "Celebrations",
    photos: [
      "/images/gallery/gallery-pongal.png",
      "/images/gallery/gallery-tamilvila.png",
      "/images/gallery/gallery-foodcourt.png",
    ],
  },
  {
    title: "Freshers Day Celebration 2025",
    cover: "/images/gallery/gallery-freshers.png",
    category: "Celebrations",
    photos: [
      "/images/gallery/gallery-freshers.png",
      "/images/gallery/gallery-culturals.png",
      "/images/gallery/gallery1.png",
    ],
  },
  {
    title: "Graduation Ceremony",
    cover: "/images/gallery/gallery-graduation.png",
    category: "Activities",
    photos: [
      "/images/gallery/gallery-graduation.png",
      "/images/gallery/gallery-convocation.png",
    ],
  },
  {
    title: "Culturals 2025",
    cover: "/images/gallery/gallery-culturals.png",
    category: "Celebrations",
    photos: [
      "/images/gallery/gallery-culturals.png",
      "/images/gallery/gallery-freshers.png",
      "/images/gallery/gallery-foodcourt.png",
      "/images/gallery/gallery1.png",
    ],
  },
  {
    title: "Food Court Celebration",
    cover: "/images/gallery/gallery-foodcourt.png",
    category: "Celebrations",
    photos: [
      "/images/gallery/gallery-foodcourt.png",
      "/images/gallery/gallery-pongal.png",
      "/images/gallery/gallery1.png",
    ],
  },
  {
    title: "Internet of Things Workshop",
    cover: "/images/gallery/gallery-Iot.png",
    category: "Academic",
    photos: [
      "/images/gallery/gallery-Iot.png",
      "/images/campus/computer-lab.jpg",
      "/images/gallery/gallery-semianr.png",
    ],
  },
  {
    title: "National Seminar",
    cover: "/images/gallery/gallery-semianr.png",
    category: "Academic",
    photos: [
      "/images/gallery/gallery-semianr.png",
      "/images/gallery/gallery-Iot.png",
      "/images/campus/library.jpg",
    ],
  },
  {
    title: "Naan Mudhalvan - Placement Program",
    cover: "/images/gallery/gallery-naanmudhalvan.png",
    category: "Academic",
    photos: [
      "/images/gallery/gallery-naanmudhalvan.png",
      "/images/gallery/gallery-semianr.png",
    ],
  },
  {
    title: "Blood Donation Camp",
    cover: "/images/gallery/g-blooddonation.jpg",
    category: "Activities",
    photos: [
      "/images/gallery/g-blooddonation.jpg",
      "/images/gallery/gallery1.png",
    ],
  },
];

export default function GalleryPage() {
  return (
    <main className="text-slate-800 bg-slate-50/50 min-h-screen">
      
      {/* ══ HERO SECTION ══ h-[85vh] matched to standard layouts */}
      <section className="relative h-[85vh] min-h-[500px] max-h-[750px] flex items-stretch overflow-hidden">
        <Image
          src="/images/campus/our-campus.jpg"
          alt="SMASC Campus Events Gallery"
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
              { label: "Gallery" }
            ]} />
          </div>

          {/* Hero Content Bottom-Aligned */}
          <div className="w-full pb-10">
            <p className="text-[#f6d12e] text-xs font-extrabold tracking-widest uppercase mb-4 block" style={{ fontFamily: "var(--font-ui)" }}>
              Life at SMASC
            </p>
            <h1 className="text-white text-4xl md:text-6xl font-bold mb-4 tracking-tight" style={{ fontFamily: "var(--font-collegiate)" }}>
              Events Gallery
            </h1>
            <p className="text-white/70 text-sm md:text-base max-w-[550px] leading-relaxed">
              Explore vibrant glimpses of student celebrations, academic milestones, workshops, and sports events at Sri Muthukumaran Arts and Science College.
            </p>
          </div>
        </div>
      </section>

      {/* ══ STYLED ALBUMS LIST SECTION ══ */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="inline-block text-[#001c45] text-[10px] font-extrabold tracking-widest uppercase bg-[#001c45]/5 px-3.5 py-1.5 rounded-full mb-3" style={{ fontFamily: "var(--font-ui)" }}>
              Interactive Albums
            </span>
            <h2 className="text-3xl font-extrabold text-[#001c45] tracking-tight mb-4" style={{ fontFamily: "var(--font-collegiate)" }}>
              Vibrant Campus Memories
            </h2>
            <p className="text-slate-500 text-sm md:text-base leading-relaxed">
              Select an event album category to view all of its photo collections, and swipe through the full-resolution preview.
            </p>
          </div>

          {/* Gallery View Client Component */}
          <GalleryView albums={galleryAlbums} />
        </div>
      </section>

    </main>
  );
}
