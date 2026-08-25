import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./team.css";
import axios from "axios";

const AdminTeam = () => {
   useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [teamMembers, setTeamMembers] = useState([]);
  const [filteredMembers, setFilteredMembers] = useState([]);
  const [selectedBatch, setSelectedBatch] = useState("y23");
  const [editingMember, setEditingMember] = useState(null);

  const [formData, setFormData] = useState({
    full_name: "",
    designation: "",
    about: "",
    linkedin_link: "",
    github_link: "",
    outlook_email: "",
  });

  const navigate = useNavigate();

  /* =========================
     AUTH CHECK (JWT)
  ========================= */
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/login");
  }, [navigate]);

  /* =========================
     FETCH TEAM (PUBLIC)
  ========================= */
  useEffect(() => {
    const fetchTeamMembers = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/team");
        setTeamMembers(response.data.team);
        setFilteredMembers(
          response.data.team.filter(
            (member) => member.batch === selectedBatch
          )
        );
      } catch (error) {
        console.error("Error fetching team members:", error);
      }
    };

    fetchTeamMembers();
  }, [selectedBatch]);

  const handleBatchChange = (batch) => {
    setSelectedBatch(batch);
    setFilteredMembers(teamMembers.filter((m) => m.batch === batch));
  };

  /* =========================
     DELETE TEAM MEMBER (JWT)
  ========================= */
  const handleDelete = async (id) => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Session expired. Please login again.");
      navigate("/login");
      return;
    }

    if (!window.confirm("Are you sure you want to delete this member?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/team/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const updated = teamMembers.filter((m) => m.id !== id);
      setTeamMembers(updated);
      setFilteredMembers(updated.filter((m) => m.batch === selectedBatch));
    } catch (error) {
      if (error.response?.status === 401 || error.response?.status === 403) {
        alert("Session expired. Please login again.");
        localStorage.removeItem("token");
        navigate("/login");
      } else {
        console.error("Error deleting team member:", error);
      }
    }
  };

  /* =========================
     EDIT TEAM MEMBER
  ========================= */
  const handleEditClick = (member) => {
    setEditingMember(member);
    setFormData({
      full_name: member.full_name,
      designation: member.designation,
      about: member.about,
      linkedin_link: member.linkedin_link,
      github_link: member.github_link,
      outlook_email: member.outlook_email,
    });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  /* =========================
     SAVE TEAM MEMBER (JWT)
  ========================= */
  const handleEditSave = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Session expired. Please login again.");
      navigate("/login");
      return;
    }

    try {
      await axios.put(
        `http://localhost:5000/api/team/${editingMember.id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const updatedMembers = teamMembers.map((m) =>
        m.id === editingMember.id ? { ...m, ...formData } : m
      );

      setTeamMembers(updatedMembers);
      setFilteredMembers(
        updatedMembers.filter((m) => m.batch === selectedBatch)
      );
      setEditingMember(null);
    } catch (error) {
      if (error.response?.status === 401 || error.response?.status === 403) {
        alert("Session expired. Please login again.");
        localStorage.removeItem("token");
        navigate("/login");
      } else {
        console.error("Error updating team member:", error);
      }
    }
  };

  const handleEditCancel = () => {
    setEditingMember(null);
  };

  return (
    <div className="team-container">
      <h1 className="team-heading">Admin Panel - Manage Team</h1>

      <div className="batch-filter">
        {["y22", "y23", "y24"].map((batch) => (
          <button
            key={batch}
            className={selectedBatch === batch ? "active" : ""}
            onClick={() => handleBatchChange(batch)}
          >
            {batch.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="team-grid">
        {filteredMembers.map((member) => (
          <div key={member.id} className="team-card">
            <div className="team-photo">
              {member.photo ? (
                <img src={member.photo} alt={member.full_name} />
              ) : (
                <div className="no-photo">No Photo</div>
              )}
            </div>

            <div className="team-details">
              <h2 className="team-name">{member.full_name}</h2>
              <p className="team-designation">{member.designation}</p>
              <p className="team-about">{member.about}</p>
            </div>

            <div className="team-actions">
              <button
                className="delete-button"
                onClick={() => handleDelete(member.id)}
              >
                Delete
              </button>
              <button
                className="edit-button"
                onClick={() => handleEditClick(member)}
              >
                Edit
              </button>
            </div>
          </div>
        ))}
      </div>

      {editingMember && (
        <div className="edit-modal">
          <div className="edit-modal-content">
            <h2>Edit Team Member</h2>

            <input
              type="text"
              name="full_name"
              value={formData.full_name}
              onChange={handleEditChange}
              placeholder="Full Name"
            />
            <input
              type="text"
              name="designation"
              value={formData.designation}
              onChange={handleEditChange}
              placeholder="Designation"
            />
            <textarea
              name="about"
              value={formData.about}
              onChange={handleEditChange}
              placeholder="About"
            />
            <input
              type="text"
              name="linkedin_link"
              value={formData.linkedin_link}
              onChange={handleEditChange}
              placeholder="LinkedIn"
            />
            <input
              type="text"
              name="github_link"
              value={formData.github_link}
              onChange={handleEditChange}
              placeholder="GitHub"
            />
            <input
              type="email"
              name="outlook_email"
              value={formData.outlook_email}
              onChange={handleEditChange}
              placeholder="Outlook Email"
            />

            <div className="edit-actions">
              <button className="save-button" onClick={handleEditSave}>
                Save
              </button>
              <button className="cancel-button" onClick={handleEditCancel}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminTeam;
