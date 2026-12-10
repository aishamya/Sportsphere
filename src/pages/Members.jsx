import { useEffect, useState } from "react";
import {
  Search,
  Users,
  RefreshCw,
  Plus,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

import { supabase } from "../services/supabase";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import "../styles/dashboard.css";

function Members() {
  const [members, setMembers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    sport: "",
    status: "Active",
  });

  async function fetchMembers() {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("members")
      .select("*")
      .order("joined_at", { ascending: false });

    if (error) {
      setError(error.message);
    } else {
      setMembers(data || []);
    }

    setLoading(false);
  }

  useEffect(() => {
    fetchMembers();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function openAddForm() {
    setEditId(null);
    setForm({
      full_name: "",
      email: "",
      phone: "",
      sport: "",
      status: "Active",
    });
    setShowForm(true);
  }

  function openEditForm(member) {
    setEditId(member.id);
    setForm({
      full_name: member.full_name || "",
      email: member.email || "",
      phone: member.phone || "",
      sport: member.sport || "",
      status: member.status || "Active",
    });
    setShowForm(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");

    const result = editId
      ? await supabase
          .from("members")
          .update(form)
          .eq("id", editId)
      : await supabase.from("members").insert([form]);

    if (result.error) {
      setError(result.error.message);
    } else {
      setShowForm(false);
      setEditId(null);
      await fetchMembers();
    }

    setSaving(false);
  }

  async function deleteMember(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this member?"
    );

    if (!confirmDelete) return;

    const { error } = await supabase
      .from("members")
      .delete()
      .eq("id", id);

    if (error) {
      setError(error.message);
    } else {
      await fetchMembers();
    }
  }

  const filteredMembers = members.filter((member) =>
    `${member.full_name} ${member.email} ${member.sport} ${member.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="dashboard-main">
        <Topbar />

        <div className="dashboard-content members-page">
          <div className="members-heading">
            <div>
              <p className="section-label">SPORTSPHERE / MANAGEMENT</p>
              <h1>Members</h1>
              <p>Manage and view your sports club members.</p>
            </div>

            <div className="members-actions">
              <button className="refresh-btn" onClick={fetchMembers}>
                <RefreshCw size={17} /> Refresh
              </button>

              <button className="add-member-btn" onClick={openAddForm}>
                <Plus size={17} /> Add Member
              </button>
            </div>
          </div>

          {error && <p className="members-error">{error}</p>}

          <div className="members-summary">
            <div className="members-summary-icon">
              <Users size={25} />
            </div>
            <div>
              <h2>{members.length}</h2>
              <p>Total Registered Members</p>
            </div>
          </div>

          {showForm && (
            <div className="member-form-card">
              <div className="member-form-heading">
                <h2>{editId ? "Edit Member" : "Add New Member"}</h2>
                <button
                  type="button"
                  className="close-form-btn"
                  onClick={() => setShowForm(false)}
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="member-form">
                <input
                  name="full_name"
                  placeholder="Full Name"
                  value={form.full_name}
                  onChange={handleChange}
                  required
                />

                <input
                  name="email"
                  type="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={handleChange}
                  required
                />

                <input
                  name="phone"
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={handleChange}
                />

                <input
                  name="sport"
                  placeholder="Sport (Football, Basketball...)"
                  value={form.sport}
                  onChange={handleChange}
                />

                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>

                <button type="submit" disabled={saving}>
                  {saving
                    ? "Saving..."
                    : editId
                    ? "Update Member"
                    : "Add Member"}
                </button>
              </form>
            </div>
          )}

          <div className="members-toolbar">
            <Search size={19} />
            <input
              type="text"
              placeholder="Search by name, email, sport or status..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="members-table-wrapper">
            <table className="members-table">
              <thead>
                <tr>
                  <th>MEMBER</th>
                  <th>EMAIL</th>
                  <th>SPORT</th>
                  <th>PHONE</th>
                  <th>STATUS</th>
                  <th>JOINED</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="7">Loading members...</td>
                  </tr>
                ) : filteredMembers.length === 0 ? (
                  <tr>
                    <td colSpan="7">No members found.</td>
                  </tr>
                ) : (
                  filteredMembers.map((member) => (
                    <tr key={member.id}>
                      <td>
                        <div className="member-name">
                          <div className="member-avatar">
                            {member.full_name?.charAt(0).toUpperCase()}
                          </div>
                          {member.full_name}
                        </div>
                      </td>

                      <td>{member.email}</td>
                      <td>{member.sport || "—"}</td>
                      <td>{member.phone || "—"}</td>

                      <td>
                        <span
                          className={`role-badge ${
                            member.status === "Active"
                              ? "active"
                              : "inactive"
                          }`}
                        >
                          {member.status}
                        </span>
                      </td>

                      <td>
                        {member.joined_at
                          ? new Date(member.joined_at).toLocaleDateString()
                          : "—"}
                      </td>

                      <td>
                        <div className="member-row-actions">
                          <button
                            onClick={() => openEditForm(member)}
                            title="Edit member"
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            onClick={() => deleteMember(member.id)}
                            title="Delete member"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Members;