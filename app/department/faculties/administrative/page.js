import FacultyPageTemplate from "../FacultyPageTemplate";

export const metadata = {
  title: "Administrative Staff | Sri Muthukumaran Arts and Science College",
};

export default function AdministrativePage() {
  return (
    <FacultyPageTemplate
      type="administrative"
      title="Administrative"
      subtitle="Administrative Staff Directory"
    />
  );
}
