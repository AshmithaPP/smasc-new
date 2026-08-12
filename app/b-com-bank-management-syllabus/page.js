import SyllabusTemplate from "@/components/ui/SyllabusTemplate";

export const metadata = {
  title: "B.Com Bank Management Syllabus | Sri Muthukumaran Arts and Science College",
  description:
    "View the semester-wise syllabus structure for B.Com Bank Management (Shift-II) at Sri Muthukumaran Arts and Science College (SMASC).",
};

const syllabusContent = [
  {
    semester: "SEM-I",
    subjects: [
      { name: "TAMIL-I", code: "LA11A" },
      { name: "COMMUNICATIVE ENGLISH –I", code: "LZ11A" },
      { name: "FINANCIAL ACCOUNTING", code: "CZ21A" },
      { name: "BUSINESS COMMUNICATON", code: "CZ21B" },
      { name: "BUSINESS ECONOMICS", code: "CZ31A" },
      { name: "BASICS OF RETAIL MARKETING", code: "CC5AD" },
      { name: "PROFESSIONAL ENGLISH FOR COMMERCE AND MANAGEMENT", code: "PZ1CA" },
    ],
  },
  {
    semester: "SEM-II",
    subjects: [
      { name: "TAMIL-II", code: "LA12A" },
      { name: "COMMUNICATIVE ENGLISH –II", code: "LZ12A" },
      { name: "TREASURY MANAGEMENT", code: "CZ22A" },
      { name: "PRINCIPLES OF MANAGEMENT", code: "CZ22B" },
      { name: "INDIAN ECONOMY", code: "CB22A" },
      { name: "BASICS OF CAPITAL MARKETING", code: "—" },
      { name: "PROFESSIONAL ENGLISH FOR COMMERCE AND MANAGEMENT", code: "PZ1CB" },
    ],
  },
  {
    semester: "SEM-III",
    subjects: [
      { name: "CORPORATE ACCOUNTING", code: "CZ23A" },
      { name: "BUSINESS LAWS", code: "CZ23B" },
      { name: "BANKING THEORY LAW AND PRACTICES", code: "CZ23C" },
      { name: "MARKETING OF BANKING SERVICES", code: "CB23D" },
      { name: "BUSINESS STATISTICS", code: "CZ33A" },
      { name: "COMPUTING SKILL-I", code: "TSSE1" },
    ],
  },
  {
    semester: "SEM-IV",
    subjects: [
      { name: "ADVANCED CORPORATE ACCOUNTING", code: "CZ24A" },
      { name: "CUSTOMER RELATION SHIP MANAGEMENT IN BANKS", code: "CB24B" },
      { name: "FINANCIAL SERVICES", code: "CZ24C" },
      { name: "INDIRECT TAXATATION", code: "CZ24D" },
      { name: "INTERNATIONAL ECONOMICS", code: "CZ34B" },
      { name: "EVS", code: "ENV4B" },
      { name: "COMPUTING SKILL –II", code: "TSSE2" },
    ],
  },
  {
    semester: "SEM-V",
    subjects: [
      { name: "COST ACCOUNTING", code: "CZ25E" },
      { name: "PRACTICAL AUDITING", code: "CZ25B" },
      { name: "INTERNATIONAL BANKING", code: "CB25A" },
      { name: "FINANCIAL MANAGEMENT", code: "CZ25D" },
      { name: "INCOMETAX LAW AND PRACTICES-I", code: "CZ45A" },
      { name: "VALUE EDUCATION", code: "VAE5Q" },
    ],
  },
  {
    semester: "SEM-VI",
    subjects: [
      { name: "TECHNOLOGY IN BANKING", code: "—" },
      { name: "MANAGEMENT ACCOUNTING", code: "—" },
      { name: "ENTERPRENEURIAL DEVELOPMENT", code: "—" },
      { name: "INCOMETAX LAW AND PRACTICES-II", code: "—" },
      { name: "PORTFOLIO MANAGEMENT", code: "—" },
    ],
  },
];

export default function BComBankManagementSyllabusPage() {
  return (
    <SyllabusTemplate
      title="B.Com Bank Management"
      subtitle="Department of Bank Management SHIFT-II"
      activeDept="Department of Bank Management"
      syllabusContent={syllabusContent}
    />
  );
}
