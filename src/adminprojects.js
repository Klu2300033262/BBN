import React, { useEffect, useState } from "react";
import axios from "axios";
import "./projects.css";
import { useNavigate } from "react-router-dom";

const AdminProjects = () => {
   useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [projects, setProjects] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});
  const navigate = useNavigate();

  const formatDate = (date) => {
    if (!date) return "";
    return new Date(date).toISOString().split("T")[0];
  };

  /* =========================
     AUTH CHECK (JWT)
  ========================= */
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/login");
  }, [navigate]);

  /* =========================
     FETCH PROJECTS (PUBLIC)
  ========================= */
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/projects"
        );
        setProjects(response.data.projects);
      } catch (error) {
        console.error("Error fetching projects:", error);
      }
    };
    fetchProjects();
  }, []);

  /* =========================
     DELETE PROJECT (JWT)
  ========================= */
  const deleteProject = async (projectId) => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Session expired. Please login again.");
      navigate("/login");
      return;
    }

    if (window.confirm("Are you sure you want to delete this project?")) {
      try {
        await axios.delete(
          `http://localhost:5000/api/projects/${projectId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setProjects(projects.filter((p) => p.id !== projectId));
        alert("Project deleted successfully.");
      } catch (error) {
        if (error.response?.status === 401 || error.response?.status === 403) {
          alert("Session expired. Please login again.");
          localStorage.removeItem("token");
          navigate("/login");
        } else {
          console.error("Error deleting project:", error);
          alert("Failed to delete the project.");
        }
      }
    }
  };

  /* =========================
     EDIT PROJECT
  ========================= */
  const startEdit = (project) => {
    setEditingId(project.id);
    setEditData({
      id: project.id,
      title: project.title || "",
      description: project.description || "",
      status: project.status || "",
      deadline: formatDate(project.deadline),
      teamMembers: project.teamMembers.map((m) => ({
        name: m.name || "",
        regNo: m.reg_no || "",
      })),
    });
  };

  const handleChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const handleTeamMemberChange = (index, field, value) => {
    const updatedTeam = [...editData.teamMembers];
    updatedTeam[index][field] = value;
    setEditData({ ...editData, teamMembers: updatedTeam });
  };

  const addTeamMember = () => {
    setEditData({
      ...editData,
      teamMembers: [...editData.teamMembers, { name: "", regNo: "" }],
    });
  };

  const removeTeamMember = (index) => {
    const updatedTeam = [...editData.teamMembers];
    updatedTeam.splice(index, 1);
    setEditData({ ...editData, teamMembers: updatedTeam });
  };

  /* =========================
     SAVE PROJECT (JWT)
  ========================= */
  const saveEdit = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Session expired. Please login again.");
      navigate("/login");
      return;
    }

    try {
      const { title, description, status, deadline, teamMembers } = editData;

      await axios.put(
        `http://localhost:5000/api/projects/${editingId}`,
        {
          title,
          description,
          status,
          deadline,
          team: teamMembers,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const response = await axios.get(
        "http://localhost:5000/api/projects"
      );
      setProjects(response.data.projects);
      setEditingId(null);
    } catch (error) {
      if (error.response?.status === 401 || error.response?.status === 403) {
        alert("Session expired. Please login again.");
        localStorage.removeItem("token");
        navigate("/login");
      } else {
        console.error("Error updating project:", error);
        alert("Failed to update the project.");
      }
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditData({});
  };

  return (
    <div className="projects-container">
      <h1 className="projects-heading">Admin: Manage Projects</h1>

      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            {editingId === project.id ? (
              <div className="project-details edit-fields">
                <input
                  name="title"
                  value={editData.title}
                  onChange={handleChange}
                  placeholder="Title"
                />
                <textarea
                  name="description"
                  value={editData.description}
                  onChange={handleChange}
                  placeholder="Description"
                />
                <select
                  name="status"
                  value={editData.status}
                  onChange={handleChange}
                  className="status-dropdown"
                >
                  <option value="">Select Status</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
                <input
                  name="deadline"
                  type="date"
                  value={editData.deadline}
                  onChange={handleChange}
                />

                <h4>Team Members:</h4>
                {editData.teamMembers.map((member, idx) => (
                  <div key={idx} className="team-edit-row">
                    <input
                      value={member.name}
                      onChange={(e) =>
                        handleTeamMemberChange(idx, "name", e.target.value)
                      }
                      placeholder="Name"
                    />
                    <input
                      value={member.regNo}
                      onChange={(e) =>
                        handleTeamMemberChange(idx, "regNo", e.target.value)
                      }
                      placeholder="Reg No"
                    />
                    <button
                      className="remove-btn"
                      onClick={() => removeTeamMember(idx)}
                    >
                      X
                    </button>
                  </div>
                ))}
                <button className="add-btn" onClick={addTeamMember}>
                  + Add Member
                </button>

                <div className="button-group">
                  <button className="save-button" onClick={saveEdit}>
                    Save
                  </button>
                  <button className="cancel-button" onClick={cancelEdit}>
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="project-details">
                  <h2 className="project-title">{project.title}</h2>
                  <p className="project-description">
                    {project.description}
                  </p>
                  <p className="project-status">
                    <strong>Status:</strong> {project.status}
                  </p>
                  <p className="project-deadline">
                    <strong>Deadline:</strong>{" "}
                    {new Date(project.deadline).toLocaleDateString()}
                  </p>
                </div>

                <div className="project-team">
                  <h3>Team Members:</h3>
                  <ul className="team-list">
                    {project.teamMembers.map((member, idx) => (
                      <li key={idx} className="team-member">
                        <p>
                          <strong>Name:</strong>&nbsp;{member.name}
                          &nbsp;&nbsp;&nbsp;&nbsp;
                          <strong>Reg No:</strong>&nbsp;{member.reg_no}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="button-group">
                  <button
                    className="edit-project-button"
                    onClick={() => startEdit(project)}
                  >
                    Edit
                  </button>
                  <button
                    className="delete-project-button"
                    onClick={() => deleteProject(project.id)}
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminProjects;
