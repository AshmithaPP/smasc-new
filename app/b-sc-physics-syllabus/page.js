import SyllabusTemplate from "@/components/ui/SyllabusTemplate";

export const metadata = {
  title: "B.Sc. Physics Syllabus | Sri Muthukumaran Arts and Science College",
  description:
    "View the semester-wise syllabus structure for B.Sc. Physics at Sri Muthukumaran Arts and Science College (SMASC).",
};

const syllabusContent = [
  {
    semester: "SEM-I",
    subjects: [
      { name: "TAMIL-I", code: "LA11A" },
      { name: "COMMUNICATIVE ENGLISH-I", code: "LZ11A" },
      { name: "PROPERTIES OF MATTER AND SOUND", code: "SR21A" },
      { name: "ALLIED MATHS-I", code: "SM3AA" },
      { name: "NME- FUNCTIONAL MATHEMATICS-I", code: "SM5AA" },
      { name: "PROFESSIONAL ENGLISH FOR PHYSICAL SCIENCES-I", code: "PZ1SA" },
    ],
  },
  {
    semester: "SEM-II",
    subjects: [
      { name: "TAMIL –II", code: "LA12A" },
      { name: "COMMUNICATIVE ENGLISH-II", code: "LZ12A" },
      { name: "THERMAL PHYSICS", code: "SR22A" },
      { name: "ALLIED MATHS-II", code: "SM3AE" },
      { name: "PHYSICS PRACTICAL-I", code: "SR221" },
      { name: "NME-FUNCTIONAL MATHEMATICS-II", code: "SM5AB" },
      { name: "PROFESSIONAL ENGLISH FOR PHYSICAL SCIENCES-II", code: "PZ1SC" },
    ],
  },
  {
    semester: "SEM-III",
    subjects: [
      { name: "TAMIL-III", code: "LA13A" },
      { name: "ENGLISH (LANGUAGE THROUGH LITERATURE-I)", code: "LZ13B" },
      { name: "MATHEMATICAL METHODS IN PHYSICS", code: "SR23A" },
      { name: "ALLIED CHEMISTRY-I", code: "SD3AB" },
      { name: "SOFT SKILL-PERSONLITY ENRICHMENT LEVEL-I", code: "TSSEG" },
    ],
  },
  {
    semester: "SEM-IV",
    subjects: [
      { name: "TAMIL –IV", code: "LA14A" },
      { name: "ENGLISH (LANGUAGE THROUGH LITERATURE-II)", code: "LZ14B" },
      { name: "MECHANICS", code: "SR24A" },
      { name: "ALLIED CHEMISTRY-II", code: "SD3AD" },
      { name: "PHYSICS PRACTICAL-I", code: "SR241" },
      { name: "ALLIED CHEMISTRY PRACTICAL", code: "SD3A1" },
      { name: "SOFT SKILL-PERSONLITY ENRICHMENT LEVEL-II", code: "TSSEH" },
      { name: "EVS", code: "—" },
    ],
  },
  {
    semester: "SEM-V",
    subjects: [
      { name: "OPTICS & SPECTROSCOPY", code: "SR25A" },
      { name: "ELECTRICITY AND ELECTROMAGNETISM", code: "SR25B" },
      { name: "QUANTUM MECHANICS", code: "SR25C" },
      { name: "BASIC ELECTRONICS", code: "SR25D" },
      { name: "NUMERICAL METHODS", code: "SR45A" },
      { name: "VALUE EDUCATION", code: "VAE5Q" },
      { name: "ATOMIC PHYSICS & LASERS", code: "—" },
      { name: "NUCLEAR AND RADIATION PHYSICS", code: "—" },
    ],
  },
  {
    semester: "SEM-VI",
    subjects: [
      { name: "SOLID STATE PHYSICS", code: "—" },
      { name: "INTEGRATED ELECTRONICS", code: "—" },
      { name: "MICROPROCESSOR 8085 AND MICROCONTROLLER", code: "—" },
      { name: "PHYSICS PRACTICAL-III (GENERAL LAB)", code: "—" },
      { name: "PHYSICS PRACTICAL-IV (ELECTRONICS LAB)", code: "—" },
      { name: "PHYSICS PRACTICAL-V (APPLIED ELECTRONICS LAB)", code: "—" },
      { name: "EXTENSION ACTIVITY", code: "—" },
    ],
  },
];

export default function BScPhysicsSyllabusPage() {
  return (
    <SyllabusTemplate
      title="B.Sc. Physics"
      subtitle="DEPARTMENT OF PHYSICS"
      activeDept="Department of Physics"
      syllabusContent={syllabusContent}
    />
  );
}
