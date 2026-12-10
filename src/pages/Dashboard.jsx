import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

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

import { supabase } from "../services/supabase";
import "../styles/dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState([
    { title: "Total Members", value: 0, change: "Registered members", icon: Users },
    { title: "Active Teams", value: 0, change: "Club teams", icon: Shield },
    { title: "Upcoming Events", value: 0, change: "Scheduled events", icon: CalendarDays },
    { title: "Matches Played", value: 0, change: "Past matches", icon: Trophy },
  ]);

  const [activities, setActivities] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  async function fetchDashboardData() {
    setLoading(true);

    try {
      const today = new Date().toISOString().split("T")[0];

      const [
        membersResult,
        teamsResult,
        eventsResult,
        trainingResult,
        announcementsResult,
      ] = await Promise.all([
        supabase.from("members").select("*", { count: "exact", head: true }),
        supabase.from("teams").select("*", { count: "exact", head: true }),
        supabase.from("events").select("*"),
        supabase.from("training_sessions").select("*"),
        supabase
          .from("announcements")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(3),
      ]);

      const errors = [
        membersResult.error,
        teamsResult.error,
        eventsResult.error,
        trainingResult.error,
        announcementsResult.error,
      ].filter(Boolean);

      if (errors.length) {
        console.error("Dashboard data error:", errors);
      }

      const events = eventsResult.data || [];
      const training = trainingResult.data || [];

      const upcomingEvents = events.filter(
        (event) => event.event_date >= today
      );

      const playedMatches = events.filter(
        (event) =>
          event.event_type?.toLowerCase().includes("match") &&
          event.event_date < today
      );

      setStats([
        {
          title: "Total Members",
          value: membersResult.count ?? 0,
          change: "Registered members",
          icon: Users,
        },
        {
          title: "Active Teams",
          value: teamsResult.count ?? 0,
          change: "Club teams",
          icon: Shield,
        },
        {
          title: "Upcoming Events",
          value: upcomingEvents.length,
          change: "Scheduled events",
          icon: CalendarDays,
        },
        {
          title: "Matches Played",
          value: playedMatches.length,
          change: "Past matches",
          icon: Trophy,
        },
      ]);

      const combinedActivities = [
        ...training.map((item) => ({
          ...item,
          type: "Training",
          date: item.session_date,
          time: item.start_time,
          location: item.location,
          route: "/dashboard/training",
        })),

        ...events.map((item) => ({
          ...item,
          type: item.event_type || "Event",
          date: item.event_date,
          time: "",
          location: item.location,
          route: "/dashboard/events",
        })),
      ]
        .filter((item) => item.date >= today)
        .sort((a, b) => a.date.localeCompare(b.date))
        .slice(0, 5);

      setActivities(combinedActivities);
      setAnnouncements(announcementsResult.data || []);
    } catch (error) {
      console.error("Dashboard error:", error);
    }

    setLoading(false);
  }

  function formatDate(date, time) {
    if (!date) return "";

    const [year, month, day] = date.split("-");
    const formatted = new Date(
      Number(year),
      Number(month) - 1,
      Number(day)
    ).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

    return time ? `${formatted} · ${time.slice(0, 5)}` : formatted;
  }

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <Topbar />

        <section className="dashboard-content">

          <div className="welcome-section">
            <div>
              <p className="section-eyebrow">
                YOUR CLUB AT A GLANCE
              </p>

              <h1>Good to see you back.</h1>

              <p>
                Here's what's happening across your sports club.
              </p>
            </div>

            <button
              className="primary-action"
              onClick={() => navigate("/dashboard/teams")}
            >
              + Explore Club
            </button>
          </div>

          {/* STATISTICS */}

          <div className="stats-grid">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div className="stat-card" key={stat.title}>
                  <div className="stat-top">
                    <div className="stat-icon">
                      <Icon size={21} />
                    </div>

                    <ArrowUpRight
                      size={18}
                      className="stat-arrow"
                    />
                  </div>

                  <p>{stat.title}</p>

                  <h2>{loading ? "..." : stat.value}</h2>

                  <span>{stat.change}</span>
                </div>
              );
            })}
          </div>

          {/* LOWER DASHBOARD */}

          <div className="dashboard-lower">

            {/* UPCOMING ACTIVITIES */}

            <section className="panel activity-panel">
              <div className="panel-heading">
                <div>
                  <p className="section-eyebrow">
                    YOUR SCHEDULE
                  </p>

                  <h3>Upcoming Activities</h3>
                </div>

                <button
                  onClick={() => navigate("/dashboard/training")}
                >
                  View All <ArrowUpRight size={15} />
                </button>
              </div>

              <div className="activity-list">
                {loading ? (
                  <p>Loading activities...</p>
                ) : activities.length === 0 ? (
                  <p>No upcoming activities scheduled.</p>
                ) : (
                  activities.map((activity) => (
                    <div
                      className="activity-item"
                      key={`${activity.type}-${activity.id}`}
                      onClick={() => navigate(activity.route)}
                      style={{ cursor: "pointer" }}
                    >
                      <div className="activity-icon green">
                        <CalendarDays size={20} />
                      </div>

                      <div className="activity-details">
                        <h4>{activity.title}</h4>

                        <span>{activity.type}</span>

                        <div className="activity-meta">
                          <Clock size={13} />
                          {formatDate(activity.date, activity.time)}

                          {activity.location && (
                            <>
                              <MapPin size={13} />
                              {activity.location}
                            </>
                          )}
                        </div>
                      </div>

                      <ArrowUpRight size={17} />
                    </div>
                  ))
                )}
              </div>
            </section>

            {/* ANNOUNCEMENTS */}

            <section className="panel announcement-panel">
              <p className="section-eyebrow">
                CLUB UPDATES
              </p>

              <h3>Latest Announcements</h3>

              {loading ? (
                <p>Loading announcements...</p>
              ) : announcements.length === 0 ? (
                <p>No announcements available.</p>
              ) : (
                announcements.map((item) => (
                  <div
                    className="announcement-item"
                    key={item.id}
                  >
                    <span className="announcement-tag">
                      CLUB UPDATE
                    </span>

                    <h4>{item.title}</h4>

                    <p>{item.message}</p>

                    <span className="announcement-date">
                      {new Date(item.created_at).toLocaleDateString(
                        "en-IN"
                      )}
                    </span>
                  </div>
                ))
              )}

              <button
                onClick={() => navigate("/dashboard/announcements")}
                style={{ marginTop: "15px" }}
              >
                View All <ArrowUpRight size={15} />
              </button>
            </section>

          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;