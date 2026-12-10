import { Search, Bell, ChevronDown } from "lucide-react";

function Topbar() {
  return (
    <header className="topbar">
      <div>
        <p className="topbar-date">SPORTS CLUB MANAGEMENT</p>
        <h2>Dashboard Overview</h2>
      </div>

      <div className="topbar-actions">
        <div className="search-box">
          <Search size={17} />
          <input type="text" placeholder="Search anything..." />
          <span>⌘ K</span>
        </div>

        <button className="notification-button">
          <Bell size={19} />
          <span className="notification-dot"></span>
        </button>

        <div className="topbar-profile">
          <div className="profile-avatar">S</div>
          <div className="profile-info">
            <strong>SportSphere</strong>
            <span>Club Member</span>
          </div>
          <ChevronDown size={16} />
        </div>
      </div>
    </header>
  );
}

export default Topbar;