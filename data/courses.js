/**
 * data/courses.js
 *
 * Single source of truth for all course data.
 * Replace this file's contents if a CMS is added later — UI stays unchanged.
 *
 * Fields:
 *   id          – unique slug used as React key + HTML id
 *   title       – display name
 *   image       – path relative to /public (used with next/image)
 *   level       – "UG" | "PG"
 *   department  – department label for the dept-band chips
 *   shift       – "Shift I" | "Shift II" | "Both"
 *   href        – link target for the corner arrow button
 */

export const courses = [
  // ── Shift I ─────────────────────────────────────────────────────────────
  {
    id: "ba-english",
    title: "B.A English",
    image: "/images/courses/ba-english.jpg",
    level: "UG",
    department: "English",
    shift: "Shift I",
    href: "/ba-english-course-chennai",
  },
  {
    id: "bsc-physics",
    title: "B.Sc Physics",
    image: "/images/courses/bsc-physics.jpg",
    level: "UG",
    department: "Physics",
    shift: "Shift I",
    href: "/bsc-physics-course-chennai",
  },
  {
    id: "bsc-cs-ai",
    title: "B.Sc Computer Science with AI",
    image: "/images/courses/bsc-cs-ai.jpg",
    level: "UG",
    department: "Computer Science",
    shift: "Shift I",
    href: "/b-sc-computer-science-with-artificial-intelligence",
  },
  {
    id: "bsc-visual-comm",
    title: "B.Sc Visual Communication",
    image: "/images/courses/bsc-visual-comm.png",
    level: "UG",
    department: "Visual Communication",
    shift: "Shift I",
    href: "/bsc-viscom-course-chennai",
  },
  {
    id: "bsc-cs",
    title: "B.Sc Computer Science",
    image: "/images/courses/bsc-cs.jpg",
    level: "UG",
    shift: "Shift I",
    href: "/bsc-computer-science-course-chennai",
  },
  {
    id: "bca",
    title: "BCA",
    image: "/images/courses/bca.jpg",
    level: "UG",
    department: "BCA",
    shift: "Shift I",
    href: "/bca-course-chennai",
  },
  {
    id: "bcom-general-1",
    title: "B.Com General",
    image: "/images/courses/bcom-general.png",
    level: "UG",
    department: "Commerce (UG)",
    shift: "Shift I",
    href: "/bcom-general-course-chennai",
  },
  {
    id: "bcom-af",
    title: "B.Com Accounting & Finance",
    image: "/images/courses/bcom-af.png",
    level: "UG",
    department: "Accounting & Finance",
    shift: "Shift I",
    href: "/bcom-accounting-finance-course-chennai",
  },
  {
    id: "bba-1",
    title: "BBA",
    image: "/images/academics/attendance-img1.jpg",
    level: "UG",
    shift: "Shift I",
    href: "/bba-course-chennai",
  },
  {
    id: "mcom-general-1",
    title: "M.Com General",
    image: "/images/courses/mcom-general.png",
    level: "PG",
    shift: "Shift I",
    href: "/mcom-general-course-chennai",
  },

  // ── Shift II ─────────────────────────────────────────────────────────────
  {
    id: "ba-tamil",
    title: "B.A Tamil",
    image: "/images/courses/ba-tamil.webp",
    level: "UG",
    shift: "Shift II",
    href: "/ba-tamil-college-chennai",
  },
  {
    id: "bcom-general-2",
    title: "B.Com General",
    image: "/images/courses/bcom-general.png",
    level: "UG",
    department: "Commerce (UG)",
    shift: "Shift II",
    href: "/bcom-general-course-chennai",
  },
  {
    id: "bcom-cs",
    title: "B.Com Corporate Secretaryship",
    image: "/images/courses/bcom-cs.png",
    level: "UG",
    department: "Commerce (UG)",
    shift: "Shift II",
    href: "/bcom-corporate-secretaryship-college-chennai",
  },
  {
    id: "bcom-ca",
    title: "B.Com Computer Application",
    image: "/images/courses/bcom-ca.png",
    level: "UG",
    department: "Commerce (UG)",
    shift: "Shift II",
    href: "/bcom-computer-applications-college-chennai",
  },
  {
    id: "bba-2",
    title: "BBA",
    image: "/images/academics/attendance-img1.jpg",
    level: "UG",
    department: "BBA",
    shift: "Shift II",
    href: "/bba-course-chennai",
  },
];

/** All unique departments derived from the data — used for dept-band chips */
export const departments = [
  ...new Set(courses.map((c) => c.department).filter(Boolean)),
];
