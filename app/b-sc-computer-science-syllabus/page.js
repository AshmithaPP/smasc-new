import SyllabusTemplate from "@/components/ui/SyllabusTemplate";

export const metadata = {
  title: "B.Sc. Computer Science Syllabus | Sri Muthukumaran Arts and Science College",
  description:
    "View the semester-wise syllabus structure for B.Sc. Computer Science at Sri Muthukumaran Arts and Science College (SMASC).",
};

const syllabusContent = [
  {
    semester: "SEM-I",
    subjects: [
      { name: "TAMIL - I", code: "LA11A" },
      { name: "COMMUNICATIVE ENGLISH - I", code: "LZ11A" },
      { name: "PROBLEM SOLVING USING PYTHON", code: "SE21A" },
      { name: "PROBLEM SOLVING USING PYTHON LAB", code: "SE211" },
      { name: "MATHEMATICS-I", code: "SM3AA" },
      { name: "FRENCH-I", code: "LK11A / CLK1S" },
      { name: "BANKING THEORY (NME)", code: "AY52A" },
      { name: "ENGLISH FOR PHYSICAL SCIENCE- I (SOFT SKILL)", code: "PZ1SA" },
      { name: "BASIC TAMIL", code: "—" },
    ],
  },
  {
    semester: "SEM-II",
    subjects: [
      { name: "TAMIL- II", code: "LA12A" },
      { name: "COMMUNICATIVE ENGLISH - II", code: "LZ12A" },
      { name: "COMPUTER ORGANIZATION", code: "SE22A" },
      { name: "COMPUTER ORGANIZATION PRACTICAL", code: "SE221" },
      { name: "MATHEMATICS-II", code: "SM3AE" },
      { name: "FRENCH", code: "CLK2T" },
      { name: "BASICS OF BUSINESS INSURANCE (NME)", code: "CC5AB" },
      { name: "ENGLISH FOR PHYSICAL SCIENCE- II (SOFT SKILL)", code: "PZ1SC" },
      { name: "BASIC TAMIL", code: "—" },
    ],
  },
  {
    semester: "SEM-III",
    subjects: [
      { name: "TAMIL - III", code: "LA13A" },
      { name: "LANGUAGE THROUGH LITERATURE - I", code: "LZ13B" },
      { name: "JAVA AND DATA STRUCTURES", code: "SE23A" },
      { name: "DATA STRUCTURES USING JAVA LAB", code: "SE231" },
      { name: "STATISTICS - I", code: "SP3AA" },
      { name: "FRENCH-III", code: "CLK3V" },
      { name: "PERSONALITY ENRICHMENT-LEVEL I", code: "TSSEG" },
    ],
  },
  {
    semester: "SEM-IV",
    subjects: [
      { name: "TAMIL - IV", code: "LA13A" },
      { name: "LANGUAGE THROUGH LITERATURE - II", code: "LZ13B" },
      { name: "WEB TECHNOLOGY", code: "SE24A" },
      { name: "WEB TECHNOLOGY LAB", code: "SE241" },
      { name: "STATISTICS - I", code: "SP3AB" },
      { name: "FRENCH-IV", code: "CLK4W" },
      { name: "PERSONALITY ENRICHMENT-LEVEL II", code: "TSSEH" },
      { name: "HINDI-IV", code: "—" },
    ],
  },
  {
    semester: "SEM-V",
    subjects: [
      { name: "COMPUTER NETWORK", code: "SE25A" },
      { name: "OPERATING SYSTEM", code: "SE25B" },
      { name: "RELATIONAL DATABASE MANAGEMENT SYSTEM", code: "SE25C" },
      { name: "ARTIFICIAL INTELLIGENCE & EXPERT SYSTEM", code: "SE45A" },
      { name: "PL/SQL LAB", code: "SE251" },
      { name: "OPERATING SYSTEM LAB", code: "SE252" },
    ],
  },
  {
    semester: "SEM-VI",
    subjects: [
      { name: "SOFTWARE ENGINEERING", code: "—" },
      { name: "INTRODUCTION TO DATA SCIENCE", code: "—" },
      { name: "INTRODUCTION TO CLOUD COMPUTING", code: "—" },
      { name: "IOT AND ITS APPLICATIONS", code: "—" },
      { name: "CASE TOOLS AND TESTING TOOLS LAB", code: "—" },
      { name: "MINI PROJECT", code: "—" },
    ],
  },
];

export default function BScComputerScienceSyllabusPage() {
  return (
    <SyllabusTemplate
      title="B.Sc. CS"
      subtitle="Department of Computer Science"
      activeDept="Department of Computer Science"
      syllabusContent={syllabusContent}
    />
  );
}
