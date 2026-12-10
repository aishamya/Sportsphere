import { useEffect, useState } from "react";
import {
  Search,
  Plus,
  Shield,
  Users,
  X,
  RefreshCw,
  Trash2,
  Trophy,
} from "lucide-react";

import { supabase } from "../services/supabase";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import "../styles/dashboard.css";

function Teams() {
  const [teams, setTeams] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    sport: "",
    description: "",
  });

  // FETCH TEAMS
  async function fetchTeams() {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("teams")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
    } else {
      setTeams(data || []);
    }

    setLoading(false);
  }

  useEffect(() => {
    fetchTeams();
  }, []);

  // CREATE TEAM
  async function createTeam(e) {
    e.preventDefault();

    setSaving(true);
    setError("");

    const { error } = await supabase
      .from("teams")
      .insert([
        {
          name: form.name.trim(),
          sport: form.sport,
          description: form.description.trim(),
        },
      ]);

    if (error) {
      setError(error.message);
    } else {
      setForm({
        name: "",
        sport: "",
        description: "",
      });

      setShowForm(false);
      await fetchTeams();
    }

    setSaving(false);
  }

  // DELETE TEAM
  async function deleteTeam(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this team?"
    );

    if (!confirmDelete) return;

    const { error } = await supabase
      .from("teams")
      .delete()
      .eq("id", id);

    if (error) {
      setError(error.message);
    } else {
      fetchTeams();
    }
  }

  // SEARCH
  const filteredTeams = teams.filter((team) =>
    `${team.name} ${team.sport}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="dashboard-main">
        <Topbar />

        <div className="dashboard-content teams-page">

          {/* HEADER */}
          <div className="teams-heading">
            <div>
              <p className="section-label">
                SPORTSPHERE / MANAGEMENT
              </p>

              <h1>Teams</h1>

              <p>
                Create, organise and manage your sports teams.
              </p>
            </div>

            <button
              className="create-team-btn"
              onClick={() => setShowForm(true)}
            >
              <Plus size={18} />
              Create Team
            </button>
          </div>

          {/* STATS */}
          <div className="teams-stats">
            <div className="teams-stat-icon">
              <Shield size={25} />
            </div>

            <div>
              <h2>{teams.length}</h2>
              <p>Total Teams</p>
            </div>
          </div>

          {/* SEARCH */}
          <div className="teams-toolbar">
            <Search size={19} />

            <input
              type="text"
              placeholder="Search teams or sports..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button
              onClick={fetchTeams}
              title="Refresh teams"
              disabled={loading}
            >
              <RefreshCw size={18} />
            </button>
          </div>

          {/* ERROR */}
          {error && (
            <div className="teams-error">
              {error}
            </div>
          )}

          {/* TEAM LIST */}
          {loading ? (
            <div className="teams-empty">
              Loading teams...
            </div>
          ) : filteredTeams.length === 0 ? (
            <div className="teams-empty">
              <Trophy size={42} />

              <h3>No teams found</h3>

              <p>
                Create your first sports team to get started.
              </p>

              {!search && (
                <button
                  className="create-team-btn"
                  onClick={() => setShowForm(true)}
                >
                  <Plus size={17} />
                  Create First Team
                </button>
              )}
            </div>
          ) : (
            <div className="teams-grid">
              {filteredTeams.map((team) => (
                <div className="team-card" key={team.id}>

                  <div className="team-card-top">
                    <div className="team-icon">
                      <Shield size={24} />
                    </div>

                    <span className="team-status">
                      Active
                    </span>
                  </div>

                  <h2>{team.name}</h2>

                  <p className="team-sport">
                    {team.sport}
                  </p>

                  <p className="team-description">
                    {team.description || "No description added."}
                  </p>

                  <div className="team-card-footer">
                    <Users size={16} />
                    <span>Sports team</span>

                    <button
                      className="delete-team-btn"
                      onClick={() => deleteTeam(team.id)}
                      title="Delete team"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>

                </div>
              ))}
            </div>
          )}

          {/* CREATE TEAM MODAL */}
          {showForm && (
            <div className="team-modal-overlay">
              <form
                className="team-modal"
                onSubmit={createTeam}
              >

                <div className="team-modal-heading">
                  <div>
                    <p className="section-label">
                      SPORTSPHERE / NEW TEAM
                    </p>

                    <h2>Create a Team</h2>
                  </div>

                  <button
                    type="button"
                    className="modal-close"
                    onClick={() => setShowForm(false)}
                  >
                    <X size={22} />
                  </button>
                </div>

                <label>Team Name</label>

                <input
                  type="text"
                  placeholder="e.g. Thunder FC"
                  value={form.name}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      name: e.target.value,
                    })
                  }
                  required
                />

                <label>Select Sport</label>

                <select
                  value={form.sport}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      sport: e.target.value,
                    })
                  }
                  required
                >
                  <option value="">Choose a sport</option>
                  <option value="Football">Football</option>
                  <option value="Cricket">Cricket</option>
                  <option value="Basketball">Basketball</option>
                  <option value="Volleyball">Volleyball</option>
                  <option value="Badminton">Badminton</option>
                  <option value="Tennis">Tennis</option>
                  <option value="Hockey">Hockey</option>
                  <option value="Athletics">Athletics</option>
                  <option value="Other">Other</option>
                </select>

                <label>Description</label>

                <textarea
                  placeholder="Describe your team..."
                  value={form.description}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      description: e.target.value,
                    })
                  }
                />

                <button
                  type="submit"
                  className="create-team-btn modal-submit"
                  disabled={saving}
                >
                  {saving ? "Creating..." : "Create Team"}
                </button>

              </form>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default Teams;