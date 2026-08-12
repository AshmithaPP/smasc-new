import SyllabusTemplate from "@/components/ui/SyllabusTemplate";

export const metadata = {
  title: "B.Com Computer Applications Syllabus | Sri Muthukumaran Arts and Science College",
  description:
    "View the semester-wise syllabus structure for B.Com Computer Applications (Shift-II) at Sri Muthukumaran Arts and Science College (SMASC).",
};

const syllabusContent = [
  {
    semester: "SEM-I",
    subjects: [
      { name: "TAMIL – I", code: "LA11A" },
      { name: "COMMUNICATIVE ENGLISH – I", code: "LZ11A" },
      { name: "FINANCIAL ACCOUNTING", code: "CZ21A" },
      { name: "OFFICE AUTOMATION (THEORY AND PRACTICAL)", code: "CP21A" },
      { name: "BUSINESS ECONOMICS", code: "CZ31A" },
      { name: "NME-BASICS OF BUSINESS INSURANCE", code: "CC5AB" },
      { name: "PROFESSIONAL ENGLISH FOR COMMERCE AND MANAGEMENT-I", code: "PZ1CA" },
    ],
  },
  {
    semester: "SEM-II",
    subjects: [
      { name: "TAMIL – II", code: "LA12A" },
      { name: "COMMUNICATIVE ENGLISH - II", code: "LZ12A" },
      { name: "ADVANCED FINANCIAL ACCOUNTING", code: "CZ22A" },
      { name: "PYTHON PROGRAMMING (THEORY AND PRACTICAL)", code: "CP22A" },
      { name: "INDIAN ECONOMY", code: "CZ32A" },
      { name: "NME", code: "—" },
      { name: "PROFESSIONAL ENGLISH FOR COMMERCE AND MANAGEMENT-II", code: "PZ1CB" },
    ],
  },
  {
    semester: "SEM-III",
    subjects: [
      { name: "TAMIL – III", code: "LA13A" },
      { name: "CORPORATE ACCOUNTING", code: "CZ23A" },
      { name: "BUSINESS LAWS", code: "CZ23B" },
      { name: "OBJECT ORIENTED PROGRAMMING WITH C++", code: "PZ23A" },
      { name: "COMPUTERIZED ACCOUNTING-PRACTICALS BUSINESS STATISTICS", code: "CZ33A" },
      { name: "SOFT SKILL- COMPUTING SKILL-I", code: "TSEE1" },
    ],
  },
  {
    semester: "SEM-IV",
    subjects: [
      { name: "ADVANCED CORPORATE ACCOUNTING", code: "CZ24A" },
      { name: "PRINCIPLES OF MANAGEMENT", code: "CZ22B" },
      { name: "E-COMMERCE", code: "CP24B" },
      { name: "JAVA PROGRAMMING – (THEORY& PRACTICAL)", code: "CP241" },
      { name: "ELEMENTS OF OPERATIONS RESEARCH", code: "CZ34A" },
      { name: "EVS", code: "ENV4B" },
      { name: "SOFT SKILLS-COMPUTING SKILL-II", code: "TSSE2" },
    ],
  },
  {
    semester: "SEM-V",
    subjects: [
      { name: "ELEMENTS OF COST ACCOUNTING", code: "CZ25A" },
      { name: "PRACTICAL AUDITING", code: "CZ25B" },
      { name: "STATISTICAL PACKAGE FOR SOCIAL SCIENCE (THEORY& PRACTICAL)", code: "CP251" },
      { name: "FINANCIAL MANAGEMENT", code: "CZ25D" },
      { name: "INCOME TAX LAW AND PRACTICE – I", code: "CZ45A" },
      { name: "VALUE EDUCATION", code: "VAE5Q" },
    ],
  },
  {
    semester: "SEM-VI",
    subjects: [
      { name: "FINANCIAL SERVICES", code: "—" },
      { name: "MANAGEMENT ACCOUNTING", code: "—" },
      { name: "HUMAN RESOURCE MANAGEMENT", code: "—" },
      { name: "WEB TECHNOLOGY-THEORY AND PRACTICALS", code: "—" },
      { name: "INCOME TAX LAW AND PRACTICE – II", code: "—" },
    ],
  },
];

export default function BComComputerApplicationsSyllabusPage() {
  return (
    <SyllabusTemplate
      title="B.Com C.A."
      subtitle="Department of Computer Application SHIFT-II"
      activeDept="Department of Computer Application"
      syllabusContent={syllabusContent}
    />
  );
}
