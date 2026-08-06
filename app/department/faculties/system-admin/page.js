import FacultyPageTemplate from "../FacultyPageTemplate";

export const metadata = {
  title: "System Admin Staff | Sri Muthukumaran Arts and Science College",
};

export default function SystemAdminPage() {
  return (
    <FacultyPageTemplate
      type="system-admin"
      title="System Admin"
      subtitle="System Admin Staff Directory"
    />
  );
}
