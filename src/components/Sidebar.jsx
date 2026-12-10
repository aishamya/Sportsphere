import {
  LayoutDashboard,
  Users,
  Shield,
  CalendarDays,
  Trophy,
  Megaphone,
  UserCircle,
  Settings,
  LogOut,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { supabase } from "../services/supabase";

const menuItems = [
  { name: "Overview", icon: LayoutDashboard, path: "/dashboard" },
  { name: "Members", icon: Users, path: "/dashboard/members" },
  { name: "Teams", icon: Shield, path: "/dashboard/teams" },
  { name: "Training", icon: CalendarDays, path: "/dashboard/training" },
  { name: "Events & Matches", icon: Trophy, path: "/dashboard/events" },
  { name: "Announcements", icon: Megaphone, path: "/dashboard/announcements" },
];

function Sidebar() {
  const navigate = useNavigate();

  const logout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <Trophy size={25} />
        <h2>SPORT<span>SPHERE</span></h2>
      </div>

      <p className="sidebar-label">MENU</p>

      <nav className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/dashboard"}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <NavLink to="/dashboard/profile" className="sidebar-link">
          <UserCircle size={19} />
          <span>My Profile</span>
        </NavLink>

        <NavLink to="/dashboard/settings" className="sidebar-link">
          <Settings size={19} />
          <span>Settings</span>
        </NavLink>

        <button className="sidebar-link logout-button" onClick={logout}>
          <LogOut size={19} />
          <span>Sign Out</span>
        </button>
      </div>

      <div className="sidebar-footer">
        <span className="status-dot"></span>
        <span>System Operational</span>
      </div>
    </aside>
  );
}

export default Sidebar;