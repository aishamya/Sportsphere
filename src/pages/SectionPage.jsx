import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Plus,
  Trash2,
  RefreshCw,
  UserCircle,
  Lock,
  Mail,
  ShieldCheck,
  KeyRound,
  Eye,
  EyeOff,
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { supabase } from "../services/supabase";

import "../styles/dashboard.css";

const pageConfig = {
  training: {
    title: "Training Sessions",
    description: "Schedule and manage sports training sessions.",
    table: "training_sessions",
    order: "session_date",
    fields: [
      { name: "title", label: "Session Name", type: "text" },
      { name: "sport", label: "Sport", type: "text" },
      { name: "session_date", label: "Date", type: "date" },
      { name: "start_time", label: "Start Time", type: "time" },
      { name: "end_time", label: "End Time", type: "time" },
      { name: "location", label: "Location", type: "text" },
    ],
  },

  events: {
    title: "Events & Matches",
    description: "Organise upcoming sports events and matches.",
    table: "events",
    order: "event_date",
    fields: [
      { name: "title", label: "Event Name", type: "text" },
      { name: "event_type", label: "Type (Event/Match)", type: "text" },
      { name: "sport", label: "Sport", type: "text" },
      { name: "event_date", label: "Date", type: "date" },
      { name: "location", label: "Location", type: "text" },
      { name: "description", label: "Description", type: "text" },
    ],
  },

  announcements: {
    title: "Announcements",
    description: "Publish important updates for club members.",
    table: "announcements",
    order: "created_at",
    fields: [
      { name: "title", label: "Announcement Title", type: "text" },
      { name: "message", label: "Message", type: "text" },
    ],
  },
};

function SectionPage() {
  const { section } = useParams();
  const config = pageConfig[section];

  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({});
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [user, setUser] = useState(null);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  async function fetchRecords() {
    if (!config) return;

    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from(config.table)
      .select("*")
      .order(config.order, { ascending: false });

    if (error) {
      setError(error.message);
      setRecords([]);
    } else {
      setRecords(data || []);
    }

    setLoading(false);
  }

  async function fetchUser() {
    const { data, error } = await supabase.auth.getUser();

    if (error) {
      setError(error.message);
      return;
    }

    setUser(data.user);
  }

  useEffect(() => {
    setRecords([]);
    setForm({});
    setShowForm(false);
    setError("");
    setMessage("");

    if (config) {
      fetchRecords();
    } else if (section === "profile" || section === "settings") {
      setLoading(true);
      fetchUser().finally(() => setLoading(false));
    }
  }, [section]);

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const { error } = await supabase
      .from(config.table)
      .insert([form]);

    if (error) {
      setError(error.message);
      return;
    }

    setForm({});
    setShowForm(false);
    fetchRecords();
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this record?")) return;

    const { error } = await supabase
      .from(config.table)
      .delete()
      .eq("id", id);

    if (error) {
      setError(error.message);
      return;
    }

    fetchRecords();
  }

  async function updatePassword(e) {
    e.preventDefault();
    setError("");
    setMessage("");

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSaving(true);

    const { error } = await supabase.auth.updateUser({
      password,
    });

    if (error) {
      setError(error.message);
    } else {
      setMessage("Your password has been updated successfully!");
      setPassword("");
      setConfirmPassword("");
    }

    setSaving(false);
  }

  const accountName =
    user?.user_metadata?.full_name ||
    user?.email?.split("@")[0] ||
    "Club Member";

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="dashboard-main">
        <Topbar />

        <div className="dashboard-content">
          <p className="section-label">SPORTS CLUB MANAGEMENT</p>

          {loading ? (
            <p>Loading...</p>
          ) : section === "profile" ? (
            <>
              <div className="module-header">
                <div>
                  <h1>My Profile</h1>
                  <p>Your personal SportSphere account overview.</p>
                </div>
              </div>

              <div className="profile-hero">
                <div className="profile-avatar">
                  {accountName.charAt(0).toUpperCase()}
                </div>

                <div className="profile-hero-info">
                  <span className="profile-badge">
                    <span className="status-dot"></span>
                    Active Member
                  </span>

                  <h2>{accountName}</h2>
                  <p>{user?.email}</p>
                </div>

                <ShieldCheck size={34} className="profile-shield" />
              </div>

              <div className="profile-grid">
                <div className="profile-info-card">
                  <div className="profile-card-heading">
                    <UserCircle size={21} />
                    <h3>Personal Information</h3>
                  </div>

                  <div className="profile-detail">
                    <span>Full Name</span>
                    <strong>{accountName}</strong>
                  </div>

                  <div className="profile-detail">
                    <span>Email Address</span>
                    <strong>{user?.email}</strong>
                  </div>

                  <div className="profile-detail">
                    <span>Account Type</span>
                    <strong>Registered Member</strong>
                  </div>
                </div>

                <div className="profile-info-card">
                  <div className="profile-card-heading">
                    <ShieldCheck size={21} />
                    <h3>Account Overview</h3>
                  </div>

                  <div className="profile-detail">
                    <span>Account Status</span>
                    <strong className="profile-active">Active</strong>
                  </div>

                  <div className="profile-detail">
                    <span>Member Since</span>
                    <strong>
                      {user?.created_at
                        ? new Date(user.created_at).toLocaleDateString()
                        : "Not available"}
                    </strong>
                  </div>

                  <div className="profile-detail">
                    <span>Email Verification</span>
                    <strong className="profile-active">
                      {user?.email_confirmed_at ? "Verified" : "Pending"}
                    </strong>
                  </div>
                </div>
              </div>
            </>
          ) : section === "settings" ? (
            <>
              <div className="module-header">
                <div>
                  <h1>Settings</h1>
                  <p>Manage your account and keep it secure.</p>
                </div>
              </div>

              <div className="settings-layout">
                <div className="settings-info">
                  <div className="settings-icon">
                    <ShieldCheck size={27} />
                  </div>

                  <h2>Account Security</h2>

                  <p>
                    Your SportSphere account is protected with secure
                    authentication. Keep your password updated.
                  </p>

                  <div className="settings-security-item">
                    <Mail size={18} />
                    <div>
                      <strong>Email Address</strong>
                      <span>{user?.email}</span>
                    </div>
                  </div>

                  <div className="settings-security-item">
                    <Lock size={18} />
                    <div>
                      <strong>Password Protection</strong>
                      <span>
                        Update your password whenever required.
                      </span>
                    </div>
                  </div>
                </div>

                <div className="settings-form-card">
                  <div className="profile-card-heading">
                    <KeyRound size={22} />
                    <h3>Change Password</h3>
                  </div>

                  <p>
                    Choose a strong password with at least 8 characters.
                  </p>

                  <form
                    className="settings-password-form"
                    onSubmit={updatePassword}
                  >
                    <label>
                      New Password

                      <div className="password-input-wrap">
                        <input
                          type={showPassword ? "text" : "password"}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Enter new password"
                          minLength="8"
                          required
                        />

                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="password-toggle"
                        >
                          {showPassword ? (
                            <EyeOff size={18} />
                          ) : (
                            <Eye size={18} />
                          )}
                        </button>
                      </div>
                    </label>

                    <label>
                      Confirm New Password

                      <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Re-enter new password"
                        required
                      />
                    </label>

                    <button
                      type="submit"
                      className="module-add settings-submit"
                      disabled={saving}
                    >
                      <Lock size={17} />
                      {saving ? "Updating..." : "Update Password"}
                    </button>
                  </form>

                  {message && (
                    <div className="settings-success">{message}</div>
                  )}

                  {error && (
                    <div className="module-error">{error}</div>
                  )}
                </div>
              </div>
            </>
          ) : config ? (
            <>
              <div className="module-header">
                <div>
                  <h1>{config.title}</h1>
                  <p>{config.description}</p>
                </div>

                <div className="module-buttons">
                  <button
                    className="module-refresh"
                    onClick={fetchRecords}
                    type="button"
                  >
                    <RefreshCw size={16} />
                    Refresh
                  </button>

                  <button
                    className="module-add"
                    onClick={() => setShowForm(!showForm)}
                    type="button"
                  >
                    <Plus size={17} />
                    Add New
                  </button>
                </div>
              </div>

              {error && <div className="module-error">{error}</div>}

              {showForm && (
                <form className="module-form" onSubmit={handleSubmit}>
                  <h2>Add New {config.title}</h2>

                  <div className="module-fields">
                    {config.fields.map((field) => (
                      <label key={field.name}>
                        {field.label}

                        <input
                          type={field.type}
                          name={field.name}
                          value={form[field.name] || ""}
                          onChange={handleChange}
                          required
                        />
                      </label>
                    ))}
                  </div>

                  <div className="module-buttons">
                    <button type="submit" className="module-add">
                      Save
                    </button>

                    <button
                      type="button"
                      className="module-refresh"
                      onClick={() => setShowForm(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="module-records">
                {records.length === 0 ? (
                  <div className="dashboard-panel">
                    <h3>No records found</h3>
                    <p>Click Add New to create your first record.</p>
                  </div>
                ) : (
                  records.map((record) => (
                    <div className="module-record" key={record.id}>
                      <div>
                        <h3>{record.title}</h3>

                        {section === "training" && (
                          <p>
                            {record.sport} · {record.session_date} ·{" "}
                            {record.start_time}
                            {record.end_time && ` - ${record.end_time}`}
                            {record.location && ` · ${record.location}`}
                          </p>
                        )}

                        {section === "events" && (
                          <>
                            <p>
                              {record.event_type} · {record.sport || "General"} ·{" "}
                              {record.event_date}
                            </p>
                            <p>{record.location}</p>
                            <p>{record.description}</p>
                          </>
                        )}

                        {section === "announcements" && (
                          <>
                            <p>{record.message}</p>
                            <small>
                              {new Date(record.created_at).toLocaleDateString()}
                            </small>
                          </>
                        )}
                      </div>

                      <button
                        className="module-delete"
                        onClick={() => handleDelete(record.id)}
                        type="button"
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </>
          ) : (
            <h2>Page not found</h2>
          )}
        </div>
      </div>
    </div>
  );
}

export default SectionPage;