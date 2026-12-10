import { useEffect, useState } from "react";
import { Search, Users, RefreshCw } from "lucide-react";
import { supabase } from "../services/supabase";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import "../styles/dashboard.css";

function Members() {
  const [members, setMembers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchMembers() {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .order("created_at", { ascending: false });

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

  const filteredMembers = members.filter((member) =>
    `${member.full_name} ${member.email} ${member.role}`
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

            <button className="refresh-btn" onClick={fetchMembers}>
              <RefreshCw size={17} /> Refresh
            </button>
          </div>

          <div className="members-summary">
            <div className="members-summary-icon">
              <Users size={25} />
            </div>
            <div>
              <h2>{members.length}</h2>
              <p>Total Registered Members</p>
            </div>
          </div>

          <div className="members-toolbar">
            <Search size={19} />
            <input
              type="text"
              placeholder="Search members by name, email or role..."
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
                  <th>ROLE</th>
                  <th>JOINED</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="4">Loading members...</td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td colSpan="4">{error}</td>
                  </tr>
                ) : filteredMembers.length === 0 ? (
                  <tr>
                    <td colSpan="4">No members found.</td>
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

                      <td>
                        <span className={`role-badge ${member.role}`}>
                          {member.role}
                        </span>
                      </td>

                      <td>
                        {new Date(member.created_at).toLocaleDateString()}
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