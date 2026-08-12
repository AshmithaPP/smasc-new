import SyllabusTemplate from "@/components/ui/SyllabusTemplate";

export const metadata = {
  title: "B.A. English Syllabus | Sri Muthukumaran Arts and Science College",
  description:
    "View the semester-wise syllabus structure for B.A. English (Shift-I) at Sri Muthukumaran Arts and Science College (SMASC).",
};

const syllabusContent = [
  {
    semester: "SEM-I",
    subjects: [
      { name: "TAMIL - I", code: "LA11A" },
      { name: "COMMUNICATIVE ENGLISH - I", code: "LZ11A" },
      { name: "BRITISH LITERATURE - I", code: "AG21A" },
      { name: "SHAKESPEARE", code: "AG21B" },
      { name: "BACKGROUND OF ENGLISH LITERATURE", code: "AG31A" },
      { name: "SOCIAL LEGISLATION FOR WOMEN", code: "AH5AC" },
      { name: "PROFESSIONAL ENGLISH FOR ARTS AND SOCIAL SCIENCE - I", code: "PZ1AA" },
    ],
  },
  {
    semester: "SEM-II",
    subjects: [
      { name: "TAMIL - II", code: "LA12A" },
      { name: "COMMUNICATIVE ENGLISH - II", code: "LZ12A" },
      { name: "BRITISH LITERATURE - II", code: "AG22A" },
      { name: "INDIAN WRITING IN ENGLISH", code: "AG22B" },
      { name: "BACKGROUND OF ENGLISH LITERATURE", code: "AG32A" },
      { name: "PERFORMING ARTS IN TAMILNADU", code: "AH5AD" },
      { name: "PROFESSIONAL ENGLISH FOR ARTS AND SOCIAL SCIENCE - II", code: "PZ1AB" },
    ],
  },
  {
    semester: "SEM-III",
    subjects: [
      { name: "TAMIL - III", code: "LA13A" },
      { name: "LITERARY APPRECIATION", code: "LZ13C" },
      { name: "BRITISH LITERATURE - III", code: "AG23A" },
      { name: "ASPECTS OF ENGLISH LANGUAGE - I", code: "AG23B" },
      { name: "BACKGROUND OF ENGLISH LITERATURE", code: "AG33A" },
      { name: "PERSONALITY ENRICHMENT - I", code: "TSSEG" },
    ],
  },
  {
    semester: "SEM-IV",
    subjects: [
      { name: "TAMIL - IV", code: "LA14A" },
      { name: "ACADEMIC WRITING", code: "LZ14C" },
      { name: "AMERICAN LITERATURE", code: "AG24A" },
      { name: "ASPECTS OF ENGLISH LANGUAGE - II", code: "—" },
      { name: "BACKGROUND TO EUROPEAN AND AMERICAN LITERATURE", code: "AG34A" },
      { name: "PERSONALITY ENRICHMENT - II", code: "TSSEH" },
      { name: "ENVIRONMENTAL STUDIES", code: "ENV4B" },
    ],
  },
  {
    semester: "SEM-V",
    subjects: [
      { name: "AMERICAN LITERATURE - II", code: "AG25A" },
      { name: "WORLD CLASSICS IN TRANSLATION", code: "AG25B" },
      { name: "ASPECTS OF ENGLISH LANGUAGE - III", code: "AG25C" },
      { name: "INTRODUCTION TO LITERARY THEORY AND CRITICISM", code: "AG25D" },
      { name: "JOURNALISM", code: "AG45A" },
      { name: "VALUE EDUCATION", code: "VAE5Q" },
    ],
  },
  {
    semester: "SEM-VI",
    subjects: [
      { name: "POST COLONIAL LITERATURE", code: "AG26A" },
      { name: "CONTEMPORARY LITERATURE", code: "AG26B" },
      { name: "INDIAN LITERATUTRE IN ENGLISH", code: "AG26C" },
      { name: "WOMEN'S WRITING", code: "—" },
      { name: "INDIAN LITERATURE IN TRANSLATION", code: "—" },
    ],
  },
];

export default function BAEnglishSyllabusPage() {
  return (
    <SyllabusTemplate
      title="B.A. English"
      subtitle="DEPARTMENT OF ENGLISH • SHIFT I"
      activeDept="Department of English"
      syllabusContent={syllabusContent}
    />
  );
}
