import SyllabusTemplate from "@/components/ui/SyllabusTemplate";

export const metadata = {
  title: "B.Sc. Mathematics Syllabus | Sri Muthukumaran Arts and Science College",
  description:
    "View the semester-wise syllabus structure for B.Sc. Mathematics at Sri Muthukumaran Arts and Science College (SMASC).",
};

const syllabusContent = [
  {
    semester: "SEM-I",
    subjects: [
      { name: "TAMIL – I", code: "LA11A" },
      { name: "COMMUNICATIVE ENGLISH –I", code: "LZ11A" },
      { name: "SOFT SKILL-PROFESSIONAL ENGLISH FOR PHYSICAL SCIENCE -I", code: "PZ1SA" },
      { name: "ALGEBRA", code: "SM21A" },
      { name: "DIFFERENTIAL CALCULUS", code: "SM21B" },
      { name: "CALCULUS OF FINITE DIFFERENCES AND NUMERICAL ANALYSIS - I", code: "SM3AB" },
      { name: "NME- PHYSICS IN DAILY LIFE", code: "SR5AA" },
    ],
  },
  {
    semester: "SEM-II",
    subjects: [
      { name: "TAMIL - II", code: "LA12A" },
      { name: "COMMUNICATIVE ENGLISH -II", code: "LZ12A" },
      { name: "SOFT SKILL-PROFESSIONAL ENGLISH FOR PHYSICAL SCIENCE -II", code: "PZ1SC" },
      { name: "TRIGONOMETRY", code: "SM22A" },
      { name: "INTEGRAL CALCULUS &VECTOR ANALYSIS", code: "SM22B" },
      { name: "CALCULUS OF FINITE DIFFERENCES AND NUMERICAL ANALYSIS- II", code: "SM3AF" },
      { name: "NME-PHYSICS OF EVERY DAY LIFE LEVEL -II", code: "SR5AB" },
    ],
  },
  {
    semester: "SEM-III",
    subjects: [
      { name: "TAMIL -III", code: "LA13A" },
      { name: "ENGLISH- III", code: "LZ13B" },
      { name: "ANALYTICAL GEOMETRY", code: "SM23A" },
      { name: "DIFFERENTIAL EQUATIONS", code: "SM23B" },
      { name: "MATHEMATICAL STATISTICS – I", code: "SM3AC" },
    ],
  },
  {
    semester: "SEM-IV",
    subjects: [
      { name: "SOFT SKILL-PERSONALITY ENRICHMENT – LEVEL I", code: "TSSEG" },
      { name: "TAMIL -IV", code: "LA14A" },
      { name: "ENGLISH- IV", code: "LZ14B" },
      { name: "TRANSFORM TECHNIQUES", code: "SM24A" },
      { name: "STATICS", code: "SM24B" },
      { name: "MATHEMATICAL STATISTICS-II & PRACTICAL I & II", code: "SM3AG & SM3A1" },
      { name: "EVS", code: "ENV4B" },
      { name: "SOFT SKILL-PERSONALITY ENRICHMENT LEVEL -II", code: "TSSEH" },
    ],
  },
  {
    semester: "SEM-V",
    subjects: [
      { name: "ALGEBRAIC STRUCTURES - I", code: "SM25A" },
      { name: "REAL ANALYSIS-I", code: "SM25B" },
      { name: "DYNAMICS", code: "SM25C" },
      { name: "DISCRETE MATHEMATICS", code: "SM25D" },
      { name: "NUMERICAL METHODS", code: "SM45D" },
      { name: "VALUE EDUCATION", code: "VAE5Q" },
    ],
  },
  {
    semester: "SEM-VI",
    subjects: [
      { name: "ALGEBRAIC STRUCTURES - II", code: "—" },
      { name: "REAL ANALYSIS-II", code: "—" },
      { name: "COMPLEX ANALYSIS", code: "—" },
      { name: "GRAPH THEORY", code: "—" },
      { name: "OPERATIONS RESEARCH", code: "—" },
    ],
  },
];

export default function BScMathematicsSyllabusPage() {
  return (
    <SyllabusTemplate
      title="B.Sc. Mathematics"
      subtitle="Department of Mathematics"
      activeDept="Department of Mathematics"
      syllabusContent={syllabusContent}
    />
  );
}
