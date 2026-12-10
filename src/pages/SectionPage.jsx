import { useParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import "../styles/dashboard.css";

const sections = {
  members: {
    title: "Members",
    description: "Manage and view your sports club members.",
  },
  teams: {
    title: "Teams",
    description: "Manage your club teams and team information.",
  },
  training: {
    title: "Training",
    description: "View and manage training schedules.",
  },
  events: {
    title: "Events & Matches",
    description: "Manage upcoming events and match schedules.",
  },
  announcements: {
    title: "Announcements",
    description: "Stay updated with the latest club announcements.",
  },
  profile: {
    title: "My Profile",
    description: "View and manage your profile information.",
  },
  settings: {
    title: "Settings",
    description: "Manage your account settings.",
  },
};

function SectionPage() {
  const { section } = useParams();
  const page = sections[section];

  if (!page) {
    return <h2>Page not found</h2>;
  }

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="dashboard-main">
        <Topbar />

        <div className="dashboard-content">
          <p className="section-label">SPORTS CLUB MANAGEMENT</p>
          <h1>{page.title}</h1>
          <p>{page.description}</p>

          <div className="dashboard-panel" style={{ marginTop: "30px" }}>
            <h2>{page.title}</h2>
            <p>
              This section is ready for development. We'll connect it
              to Supabase and add its features next.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SectionPage;