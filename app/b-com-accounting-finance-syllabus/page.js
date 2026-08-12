import SyllabusTemplate from "@/components/ui/SyllabusTemplate";

export const metadata = {
  title: "B.Com Accounting & Finance Syllabus | Sri Muthukumaran Arts and Science College",
  description:
    "View the semester-wise syllabus structure for B.Com Accounting and Finance at Sri Muthukumaran Arts and Science College (SMASC).",
};

const syllabusContent = [
  {
    semester: "SEM-I",
    subjects: [
      { name: "TAMIL -I", code: "LA11A" },
      { name: "COMMUNICATIVE ENGLISH-1", code: "LZ11A" },
      { name: "FINANCIAL ACCOUNTING", code: "CZ21A" },
      { name: "FINANCLAL PLANNING AND PERFORMANCE", code: "CA21A" },
      { name: "BUSINESS MATHEMATICS-1", code: "CA31C" },
      { name: "BUSINESS COMMUNICATION", code: "CA31B" },
      { name: "AN OVERVIEW OF ISO", code: "CC5AA" },
      { name: "PROFESSIONAL ENGLISH FOR COMMERCE AND MANAGEMENT-1", code: "PZ1CA" },
    ],
  },
  {
    semester: "SEM-II",
    subjects: [
      { name: "TAMIL-II", code: "LA12A" },
      { name: "COMMUNICATIVE ENGLISH-II", code: "LZ12A" },
      { name: "ADVANCED FINANCIAL ACCOUNTS", code: "CZ22A" },
      { name: "PRINCIPLES OF MANAGEMENT", code: "CA32D" },
      { name: "BUSINESS MATHEMATICS-II", code: "CA32A" },
      { name: "FINANCIAL ANALYTICS AND CONTROL", code: "CZ22B" },
      { name: "DISASTER MANAGEMENT", code: "CC5AH" },
      { name: "PROFESSIONAL ENGLISH FOR COMMERCE AND MANAGEMENT-II", code: "P2ICB" },
    ],
  },
  {
    semester: "SEM-III",
    subjects: [
      { name: "CORPORATE ACCOUNTING", code: "CZ23A" },
      { name: "FINANCIAL REPORTING", code: "CA23A" },
      { name: "BANKING THEORY LAW AND PRACTICE", code: "CZ23C" },
      { name: "MARKETING", code: "CZ23D" },
      { name: "BUSINESS STATISTICS", code: "CZ33A" },
      { name: "RURAL ECONOMICS", code: "CZ33B" },
      { name: "PERSONALITY ENRICHMENT LEVEL-1", code: "TSSEG" },
    ],
  },
  {
    semester: "SEM-IV",
    subjects: [
      { name: "ADVANCED CORPORATE ACCOUNTIG", code: "CZ24A" },
      { name: "CORPORATE &BUSINESS LAW", code: "CA24A" },
      { name: "WORKING CAPITAL MANAGEMENT", code: "CA24B" },
      { name: "INDIRECT TAXATION", code: "CZ24D" },
      { name: "OPERATION RESEARCH", code: "CZ34A" },
      { name: "INTERNATIONAL ECONOMICS", code: "CZ34B" },
      { name: "ENVIRONMENTAL STUDIES", code: "ENV4B" },
      { name: "PERSONALITY ENRICHMENT LEVEL-II", code: "TSSEH" },
    ],
  },
  {
    semester: "SEM-V",
    subjects: [
      { name: "INCOME TAX LAW AND PRACTICE-I", code: "CA25A" },
      { name: "ELEMENTS OF COST ACCOUNTING", code: "CZ25A" },
      { name: "PRACTICAL AUDITING", code: "CZ25B" },
      { name: "FINANCIAL MANAGEMENT", code: "CZ25D" },
      { name: "PORTFOLIO MANAGEMENT", code: "CA45A" },
      { name: "VALUE EDUCATION", code: "VAE5Q" },
    ],
  },
  {
    semester: "SEM-VI",
    subjects: [
      { name: "ADVANCE COST ACCOUNTING", code: "CZ26A" },
      { name: "MANAGEMENT ACCOUNTING", code: "CZ26B" },
      { name: "INCOME TAX LAW & PRACTICE -II", code: "CA26A" },
      { name: "ENTERPRENEURIAL DEVELOPMENT", code: "—" },
      { name: "CAPITAL MARKETS", code: "CZ46A" },
      { name: "HUMAN RESOURCE MANAGEMENT", code: "CZ46B" },
    ],
  },
];

export default function BComAccountingFinanceSyllabusPage() {
  return (
    <SyllabusTemplate
      title="B.Com A&F"
      subtitle="Department of Accounting and Finance"
      activeDept="Department of Accounting and Finance"
      syllabusContent={syllabusContent}
    />
  );
}
