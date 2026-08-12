import SyllabusTemplate from "@/components/ui/SyllabusTemplate";

export const metadata = {
  title: "M.Com. Syllabus | Sri Muthukumaran Arts and Science College",
  description:
    "View the semester-wise syllabus structure for Master of Commerce (M.Com - PG) at Sri Muthukumaran Arts and Science College (SMASC).",
};

const syllabusContent = [
  {
    semester: "SEM-I",
    subjects: [
      { name: "ADVANCED CORPORATE ACCOUNTING & ACCOUNTING STANDARDS", code: "KD21A" },
      { name: "FINANCIAL MANAGEMENT", code: "KD21B" },
      { name: "ORGANIZATIONAL BEHAVIOUR", code: "KD21C" },
      { name: "MANAGERIAL ECONOMICS", code: "KD21D" },
      { name: "ACCOUNTING FOR SPECIALIZED INSTITUTIONS", code: "KD41A" },
      { name: "SOFT SKILL - I", code: "PSSEA" },
      { name: "QUANTITATIVE TECHNIQUES FOR BUSINESS DECISIONS", code: "—" },
    ],
  },
  {
    semester: "SEM-II",
    subjects: [
      { name: "CORPORATE LAWS", code: "COM204" },
      { name: "CUSTOMER RELATIONHIP MANAGEMENT", code: "COM206" },
      { name: "TOTAL QUALITY MANAGEMENT ELECTIVE", code: "—" },
      { name: "INTERNSHIP EDE", code: "—" },
      { name: "SOFT SKILLS - II", code: "—" },
    ],
  },
  {
    semester: "SEM-III",
    subjects: [
      { name: "FUNDAMENTALS OF INFORMATION TECHNOLOGY (BCA)", code: "KDA31" },
      { name: "RESEARCH METHODOLOGY", code: "KDA3A" },
      { name: "BUSINESS ETHICS, CORPORATE GOVERNANCE AND SOCIAL RESPONSIBILITY", code: "KDA3B" },
      { name: "CHANGE MANAGEMENT", code: "KDABC" },
      { name: "KNOWLEDGE MANAGEMENT", code: "KDACD" },
      { name: "ADVERTISING AND SALESMANSHIP", code: "KDAXB" },
      { name: "SOFT SKILL - III", code: "PSSEC" },
      { name: "INTERNSHIP TRAINING – PROJECT REPORT", code: "PSSEQ" },
    ],
  },
  {
    semester: "SEM-IV",
    subjects: [
      { name: "MANAGEMENT INFORMATION SYSTEM", code: "KDA4A" },
      { name: "MERCHANT BANKING AND FINANCIAL SERVICES", code: "KDA4C" },
      { name: "SECURITY ANALYSIS AND PORTFOLIO MANAGEMENT (SAPM)", code: "KDA4G" },
      { name: "PROJECT PLUS VIVA VOCE", code: "KDA4Q" },
      { name: "INTERNATIONAL MARKETING", code: "KDACE" },
      { name: "COMPUTING SKILLS", code: "PSSED" },
    ],
  },
];

export default function MComSyllabusPage() {
  return (
    <SyllabusTemplate
      title="M.Com."
      subtitle="Department of Commerce (PG)"
      activeDept="Department of Commerce (PG)"
      syllabusContent={syllabusContent}
      duration="2 Years PG Program"
    />
  );
}
