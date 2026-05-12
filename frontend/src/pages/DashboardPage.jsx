import AdminDashboardPage from "./AdminDashboardPage";
import UserDashboardPage from "./UserDashboardPage";
import VolunteerDashboardPage from "./VolunteerDashboardPage";

function DashboardPage({ user }) {
  if (!user) return <p>Please login to access dashboard.</p>;
  if (user.role === "admin") return <AdminDashboardPage />;
  if (user.role === "volunteer") return <VolunteerDashboardPage />;
  return <UserDashboardPage />;
}

export default DashboardPage;
