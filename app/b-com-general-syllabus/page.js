import SyllabusTemplate from "@/components/ui/SyllabusTemplate";

export const metadata = {
  title: "B.Com General Syllabus | Sri Muthukumaran Arts and Science College",
  description:
    "View the semester-wise syllabus structure for B.Com General (Shift I & II) at Sri Muthukumaran Arts and Science College (SMASC).",
};

const syllabusContent = [
  {
    semester: "SEM-I",
    subjects: [
      { name: "TAMIL -I", code: "LA11A" },
      { name: "COMMUNICATIVE ENGLISH - I", code: "LZ11A" },
      { name: "FINANCIAL ACCOUNTING - I", code: "CZ21A" },
      { name: "BUSINESS COMMUNICATION", code: "CZ21B" },
      { name: "BUSINESS ECONOMICS", code: "CZ31A" },
      { name: "SSK–PROFESSIONAL ENGLISH FOR COMMERCE & MANAGEMENT - I", code: "PZ1CA" },
      { name: "NME – OFFICE AUTOMATION (THEORY)", code: "SE51B" },
    ],
  },
  {
    semester: "SEM-II",
    subjects: [
      { name: "TAMIL – II", code: "LA12A" },
      { name: "COMMUNICATIVE ENGLISH - II", code: "LZ12A" },
      { name: "ADVANCED FINANCIAL ACCOUNTING – II", code: "CZ22A" },
      { name: "PRINCIPLES OF MANAGEMENT", code: "CZ22B" },
      { name: "INDIAN ECONOMY", code: "CZ32A" },
      { name: "SSK–PROFESSIONAL ENGLISH FOR COMMERCE & MANAGEMENT – II", code: "PZ2CA" },
      { name: "NME – OFFICE AUTOMATION (LAB)", code: "SE52B" },
    ],
  },
  {
    semester: "SEM-III",
    subjects: [
      { name: "CORPORATE ACCOUNTING", code: "CZ23A" },
      { name: "BUSINESS LAW", code: "CZ23B" },
      { name: "BANKING THEORY OF LAW & PRACTICE", code: "CZ23C" },
      { name: "MARKETING", code: "CZ23D" },
      { name: "BUSINESS STATISTICS", code: "CZ33A" },
      { name: "PERSONALITIES ENRICHMENT - I", code: "TSSEG" },
    ],
  },
  {
    semester: "SEM-IV",
    subjects: [
      { name: "ADVANCED CORPORATE ACCOUNTING", code: "CZ24A" },
      { name: "COMPANY LAW", code: "CZ24B" },
      { name: "FINANCIAL SERVICES", code: "CZ24C" },
      { name: "INDIRECT TAXATION", code: "CZ24D" },
      { name: "ELEMENTS OF OPERATIONS RESEARCH", code: "CZ34A" },
      { name: "PERSONALITIES ENRICHNMENT –II", code: "TSSEH" },
      { name: "ENVIRONMENTAL STUDIES", code: "ENV4B" },
    ],
  },
  {
    semester: "SEM-V",
    subjects: [
      { name: "ELEMENTS OF COST ACCOUNTING", code: "CZ25A" },
      { name: "PRACTICAL AUDITING", code: "CZ25B" },
      { name: "LOGISTICS AND SUPPLY CHAIN MANAGEMENT", code: "CZ25C" },
      { name: "FINANCIAL MANAGEMENT", code: "CZ25D" },
      { name: "INCOME TAX LAW AND PRACTICE - I", code: "CZ45A" },
      { name: "VALUE EDUCATION", code: "VAE5Q" },
    ],
  },
  {
    semester: "SEM-VI",
    subjects: [
      { name: "ADVANCED COST ACCOUNTING", code: "CZ26A" },
      { name: "MANAGEMENT ACCOUNTING", code: "CZ26B" },
      { name: "ENTREPRENEURIAL DEVELOPMENT", code: "CZ26C" },
      { name: "INCOME TAX LAW AND PRACTICE - II", code: "CZ46A" },
      { name: "HUMAN RESOURCE MANAGEMENT", code: "CZ46B" },
      { name: "EXTERNAL ACTIVITIES", code: "CES6Q" },
    ],
  },
];

export default function BComGeneralSyllabusPage() {
  return (
    <SyllabusTemplate
      title="B.Com General"
      subtitle="Department of Commerce (UG) • SHIFT I & SHIFT-II"
      activeDept="Department of Commerce (UG)"
      syllabusContent={syllabusContent}
    />
  );
}
