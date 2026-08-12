import SyllabusTemplate from "@/components/ui/SyllabusTemplate";

export const metadata = {
  title: "B.C.A. Syllabus | Sri Muthukumaran Arts and Science College",
  description:
    "View the semester-wise syllabus structure for Bachelor of Computer Applications (BCA) at Sri Muthukumaran Arts and Science College (SMASC).",
};

const syllabusContent = [
  {
    semester: "SEM-I",
    subjects: [
      { name: "TAMIL - I", code: "LA11A" },
      { name: "ENGLISH - I", code: "LZ11A" },
      { name: "MATHS - I", code: "SM3AA" },
      { name: "PROBLEM SOLVING USING PYTHON", code: "SE21A" },
      { name: "PROBLEM SOLVING USING PYTHON LAB", code: "SE211" },
      { name: "ENGLISH FOR PHYSICAL SCIENCES", code: "PZ1SA" },
      { name: "EVERYDAY BANKING", code: "AY52A" },
    ],
  },
  {
    semester: "SEM-II",
    subjects: [
      { name: "TAMIL - II", code: "LA12A" },
      { name: "ENGLISH - II", code: "LZ12A" },
      { name: "MATHS - II", code: "SM3AE" },
      { name: "OBJECT ORIENTED PROGRAMMING CONCEPTS USING C++", code: "SU22A" },
      { name: "OBJECT ORIENTED PROGRAMMING CONCEPTS USING C++ LAB", code: "SU221" },
      { name: "PROFESSIONAL ENGLISH LEVEL-II", code: "PZ1SC" },
      { name: "BASICS OF INSURANCE", code: "CC5AB" },
    ],
  },
  {
    semester: "SEM-III",
    subjects: [
      { name: "DATA STRUCTURES", code: "SZ23A" },
      { name: "JAVA PROGRAMMING", code: "SZ23B" },
      { name: "COMPUTER ORGANISATION", code: "SZ23C" },
      { name: "FINANCIAL ACCOUNTING", code: "SZ33A" },
      { name: "DATA STRUCTURES USING JAVA LAB", code: "SZ231" },
      { name: "PERSONALITY ENRICHMENT LEVEL-I", code: "TSSEG" },
    ],
  },
  {
    semester: "SEM-IV",
    subjects: [
      { name: "COMPUTER NETWORK", code: "SZ24A" },
      { name: "OPEN SOURCE TECHNOLOGIES", code: "SZ24B" },
      { name: "E-COMMERCE TECHNOLOGIES", code: "SZ24C" },
      { name: "COST AND MANAGEMENT ACCOUNTING", code: "SZ34A" },
      { name: "OPEN SOURCE TECHNOLOGIES - LAB", code: "SZ241" },
      { name: "ENVIRONMENTAL STUDIES", code: "ENV4B" },
      { name: "PERSONALITY ENRICHMENT LEVEL-II", code: "TSSEH" },
    ],
  },
  {
    semester: "SEM-V",
    subjects: [
      { name: "SOFTWARE ENGINEERING", code: "SU25A" },
      { name: "OPERATING SYSTEM", code: "SE25B" },
      { name: "RELATIONAL DATABASE MANAGEMENT SYSTEM", code: "SE25C" },
      { name: "RESOURCE MANAGEMENT TECHNIQUES", code: "SZ45C" },
      { name: "OPERATING SYSTEM LAB", code: "SE251" },
      { name: "PL/SQL LAB", code: "SE252" },
      { name: "VALUE EDUCATION", code: "VAE5Q" },
    ],
  },
  {
    semester: "SEM-VI",
    subjects: [
      { name: "WEB DESIGN AND DEVELOPMENT", code: "—" },
      { name: "DATA MINING", code: "—" },
      { name: "IOT AND ITS APPLICATIONS", code: "—" },
      { name: "MOBILE APPLICATION DEVELOPMENT", code: "—" },
      { name: "MOBILE APPLICATION DEVELOPMENT - LAB", code: "—" },
      { name: "MINI PROJECT", code: "—" },
    ],
  },
];

export default function BCASyllabusPage() {
  return (
    <SyllabusTemplate
      title="B.C.A."
      subtitle="Department of BCA"
      activeDept="Department of BCA"
      syllabusContent={syllabusContent}
    />
  );
}
