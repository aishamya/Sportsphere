import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import {
  Users,
  Shield,
  CalendarDays,
  Trophy,
  ArrowUpRight,
  Clock,
  MapPin,
} from "lucide-react";
import "../styles/dashboard.css";

const stats = [
  { title: "Total Members", value: "248", change: "+12.5%", icon: Users },
  { title: "Active Teams", value: "12", change: "+2 this month", icon: Shield },
  { title: "Upcoming Events", value: "08", change: "Next 7 days", icon: CalendarDays },
  { title: "Matches Played", value: "36", change: "+8 this month", icon: Trophy },
];

const activities = [
  { title: "Football Training", type: "Training", date: "Today, 4:30 PM", location: "Main Ground", color: "green" },
  { title: "Basketball Practice", type: "Practice", date: "Today, 6:00 PM", location: "Indoor Court", color: "blue" },
  { title: "Inter-Club Tournament", type: "Tournament", date: "Tomorrow, 10:00 AM", location: "Sports Complex", color: "orange" },
];

function Dashboard() {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <Topbar />

        <section className="dashboard-content">
          <div className="welcome-section">
            <div>
              <p className="section-eyebrow">YOUR CLUB AT A GLANCE</p>
              <h1>Good to see you back.</h1>
              <p>Here's what's happening across your sports club.</p>
            </div>

            <button className="primary-action">
              + Explore Club
            </button>
          </div>

          <div className="stats-grid">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div className="stat-card" key={stat.title}>
                  <div className="stat-top">
                    <div className="stat-icon">
                      <Icon size={21} />
                    </div>
                    <ArrowUpRight size={18} className="stat-arrow" />
                  </div>

                  <p>{stat.title}</p>
                  <h2>{stat.value}</h2>
                  <span>{stat.change}</span>
                </div>
              );
            })}
          </div>

          <div className="dashboard-lower">
            <section className="panel activity-panel">
              <div className="panel-heading">
                <div>
                  <p className="section-eyebrow">YOUR SCHEDULE</p>
                  <h3>Upcoming Activities</h3>
                </div>
                <button>View All <ArrowUpRight size={15} /></button>
              </div>

              <div className="activity-list">
                {activities.map((activity) => (
                  <div className="activity-item" key={activity.title}>
                    <div className={`activity-icon ${activity.color}`}>
                      <CalendarDays size={20} />
                    </div>

                    <div className="activity-details">
                      <h4>{activity.title}</h4>
                      <span>{activity.type}</span>
                      <div className="activity-meta">
                        <Clock size={13} /> {activity.date}
                        <MapPin size={13} /> {activity.location}
                      </div>
                    </div>

                    <ArrowUpRight size={17} />
                  </div>
                ))}
              </div>
            </section>

            <section className="panel announcement-panel">
              <p className="section-eyebrow">CLUB UPDATES</p>
              <h3>Latest Announcements</h3>

              <div className="announcement-item">
                <span className="announcement-tag">IMPORTANT</span>
                <h4>New training schedule released</h4>
                <p>Check your updated weekly practice timings.</p>
                <span className="announcement-date">Today · 9:00 AM</span>
              </div>

              <div className="announcement-item">
                <span className="announcement-tag">EVENT</span>
                <h4>Inter-Club Championship</h4>
                <p>Registrations are now open for all members.</p>
                <span className="announcement-date">Yesterday · 3:30 PM</span>
              </div>
            </section>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;