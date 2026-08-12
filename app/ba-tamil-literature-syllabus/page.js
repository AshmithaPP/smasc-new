import SyllabusTemplate from "@/components/ui/SyllabusTemplate";

export const metadata = {
  title: "B.A. Tamil Literature Syllabus | Sri Muthukumaran Arts and Science College",
  description:
    "View the semester-wise syllabus structure for B.A. Tamil Literature (Shift-II) at Sri Muthukumaran Arts and Science College (SMASC).",
};

const syllabusContent = [
  {
    semester: "SEM-I",
    subjects: [
      { name: "TAMIL – I", code: "LA11A" },
      { name: "COMMUNICATIVE ENGLISH -I", code: "LZ11A" },
      { name: "IKKALA ELAKKIYAM", code: "AT21A" },
      { name: "PURA PORUL VENBA MALAI", code: "AT21B" },
      { name: "THAMIZHAGA VARALARUM PANPADUM", code: "AT31A" },
      { name: "OFFICE AUTOMATION", code: "SE51B" },
      { name: "PROFESSIONAL ENGLISH FOR COMMERCE AND MANAGEMENT", code: "PZ1CA" },
    ],
  },
  {
    semester: "SEM-II",
    subjects: [
      { name: "TAMIL – II", code: "LA12A" },
      { name: "ENGLISH -II", code: "LZ12A" },
      { name: "ARA ELAKKIYANGAL", code: "AT22A" },
      { name: "NAMBIYAGAPORUL", code: "AT22B" },
      { name: "TAMIZH ELAKKIYA VARALARU", code: "AT32A" },
      { name: "PROFESSIONAL ENGLISH FOR COMMERCE AND MANAGEMENT", code: "PZ1CB" },
    ],
  },
  {
    semester: "SEM-III",
    subjects: [
      { name: "TAMIL – III", code: "LA13A" },
      { name: "ENGLISH -III", code: "LZ13A" },
      { name: "NANNUL EZHUTHADHIGARAM", code: "AT23A" },
      { name: "KAPPIYANGAL", code: "AT23B" },
      { name: "NAATTUPURAVIYAL", code: "AT33A" },
    ],
  },
  {
    semester: "SEM-IV",
    subjects: [
      { name: "TAMIL – IV", code: "LA14A" },
      { name: "ENGLISH -IIII", code: "LZ14A" },
      { name: "NANNUL – CHOL", code: "AT24A" },
      { name: "BAKTHI ILAKKIYANGAL", code: "AT24B" },
      { name: "THAGAVAL THODARBIYAL", code: "AT34A" },
    ],
  },
  {
    semester: "SEM-V",
    subjects: [
      { name: "SITTRILAKKIANGAL", code: "AT25A" },
      { name: "YAPARUNGALAKARIGAI", code: "AT25B" },
      { name: "DRAVIDA MOZHIGAL IN OPPILAKKANAM", code: "AT25C" },
      { name: "ILLAKKIAYA THIRNAIVU", code: "AT25D" },
      { name: "AGARAADHIYIYAL", code: "AT45AM" },
    ],
  },
  {
    semester: "SEM-VI",
    subjects: [
      { name: "SANGA ILAKKIAM", code: "—" },
      { name: "THANDI ALANGARAM", code: "—" },
      { name: "PADAIPPILAKKIYAMUM MOZHIPEYARPPUM", code: "—" },
      { name: "THAMIZHAR AZHAKU KALAIKAL", code: "—" },
      { name: "KANINIYUM INAIYAMUM", code: "—" },
    ],
  },
];

export default function BATamilLiteratureSyllabusPage() {
  return (
    <SyllabusTemplate
      title="B.A. Tamil Literature"
      subtitle="Department of Tamil • SHIFT-II"
      activeDept="Department of Tamil"
      syllabusContent={syllabusContent}
    />
  );
}
