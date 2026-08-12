import SyllabusTemplate from "@/components/ui/SyllabusTemplate";

export const metadata = {
  title: "B.B.A. Syllabus | Sri Muthukumaran Arts and Science College",
  description:
    "View the semester-wise syllabus structure for Bachelor of Business Administration (BBA - Shift I & II) at Sri Muthukumaran Arts and Science College (SMASC).",
};

const syllabusContent = [
  {
    semester: "SEM-I",
    subjects: [
      { name: "TAMIL-I", code: "LA11A" },
      { name: "ENGLISH-I", code: "LZ11A" },
      { name: "PRINCIPLES OF MANAGEMENT", code: "BB21A" },
      { name: "FINANCIAL ACCOUNTING", code: "BB21B" },
      { name: "MANAGERIAL ECONOMICS", code: "BB31A" },
      { name: "CONSUMER PROTECTION AND CONSUMER RIGHTS", code: "CC5AF" },
      { name: "ESSENTIALS OF LANGUAGE COMMERCE AND MANAGEMENT-I", code: "PZ1CA" },
    ],
  },
  {
    semester: "SEM-II",
    subjects: [
      { name: "TAMIL –II", code: "LA12A" },
      { name: "ENGLISH-II", code: "LZ12A" },
      { name: "BUSINESS COMMUNICATION", code: "BB22A" },
      { name: "MANAGEMENT ACCOUNTING", code: "BB22B" },
      { name: "INTERNATIONAL TRADE", code: "BB32A" },
      { name: "CONCEPT OF SELF GROUP", code: "CC5AE" },
      { name: "ESSENTIALS OF LANGUAGE COMMERCE AND MANAGEMENT-II", code: "PZ1CB" },
    ],
  },
  {
    semester: "SEM-III",
    subjects: [
      { name: "ORGANIZATIONAL BEHAVIOR", code: "BB23B" },
      { name: "MARKETING MANAGEMENT", code: "BB23D" },
      { name: "BUSINESS STATISTICS", code: "BB33A" },
      { name: "FINANCIAL MANAGEMENT", code: "BB23A" },
      { name: "COMPUTER BUSINESS APPLICATION", code: "BB23C" },
      { name: "PERSONALITY ENRICHMENT LEVEL-I", code: "TSSEG" },
    ],
  },
  {
    semester: "SEM-IV",
    subjects: [
      { name: "MANAGEMENT INFORMATION SYSTEM", code: "BB24D" },
      { name: "BUSINESS REGULATORY FRAMEWORK", code: "BB24B" },
      { name: "HUMAN RESOURCES MANAGEMENT", code: "BB24A" },
      { name: "OPERATION RESEARCH", code: "BB34A" },
      { name: "FINANCIAL SERVICE", code: "BB24C" },
      { name: "PERSONALITY ENRICHMENT LEVEL-II", code: "TSSEH" },
      { name: "EVS", code: "ENV4B" },
    ],
  },
  {
    semester: "SEM-V",
    subjects: [
      { name: "OPERATION MANAGEMENT", code: "BB25C" },
      { name: "MATERIAL MANAGEMENT", code: "BB25D" },
      { name: "ENTREPRENEURIAL DEVELOPMENT", code: "BB45A" },
      { name: "ADVERTISING AND SALES PROMOTION", code: "BB25A" },
      { name: "RESEARCH METHODOLOGY", code: "BB25B" },
      { name: "VALUE EDUCATION", code: "VAE5Q" },
    ],
  },
  {
    semester: "SEM-VI",
    subjects: [
      { name: "BUSINESS TAXATION", code: "—" },
      { name: "CUSTOMER RELATIONSHIP MANAGEMENT", code: "—" },
      { name: "BUSINESS ENVIRONMENT", code: "—" },
      { name: "SERVICE MARKETING", code: "—" },
      { name: "PROJECT (VIVA VOCE)", code: "—" },
      { name: "EXTENSION ACTIVITY", code: "—" },
    ],
  },
];

export default function BBASyllabusPage() {
  return (
    <SyllabusTemplate
      title="B.B.A."
      subtitle="Department of BBA • SHIFT I & SHIFT-II"
      activeDept="Department of BBA"
      syllabusContent={syllabusContent}
    />
  );
}
