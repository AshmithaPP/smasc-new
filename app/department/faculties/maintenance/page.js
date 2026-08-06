import FacultyPageTemplate from "../FacultyPageTemplate";

export const metadata = {
  title: "Maintenance Staff | Sri Muthukumaran Arts and Science College",
};

export default function MaintenancePage() {
  return (
    <FacultyPageTemplate
      type="maintenance"
      title="Maintenance"
      subtitle="Maintenance Staff Directory"
    />
  );
}
