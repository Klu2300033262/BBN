import React, { useState, useEffect } from "react";
import axios from "axios";
import "./addprojects.css";
import { useNavigate } from "react-router-dom";

const AddProjects = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "In Progress",
    team: [{ name: "", regNo: "" }],
    deadline: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  /* =========================
     AUTH CHECK (JWT)
  ========================= */
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleTeamChange = (index, e) => {
    const updatedTeam = [...formData.team];
    updatedTeam[index][e.target.name] = e.target.value;
    setFormData({ ...formData, team: updatedTeam });
  };

  const addTeamMember = () => {
    setFormData({
      ...formData,
      team: [...formData.team, { name: "", regNo: "" }],
    });
  };

  const removeTeamMember = (index) => {
    const updatedTeam = formData.team.filter((_, i) => i !== index);
    setFormData({ ...formData, team: updatedTeam });
  };

  /* =========================
     SUBMIT PROJECT (JWT)
  ========================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Session expired. Please login again.");
      navigate("/login");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const response = await axios.post(
        "http://localhost:5000/api/addprojects",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`, // 🔐 JWT
          },
        }
      );

      setMessage(response.data.message);

      // Reset form after success
      setFormData({
        title: "",
        description: "",
        status: "In Progress",
        team: [{ name: "", regNo: "" }],
        deadline: "",
      });
    } catch (error) {
      if (error.response?.status === 401 || error.response?.status === 403) {
        alert("Session expired. Please login again.");
        localStorage.removeItem("token");
        navigate("/login");
      } else {
        console.error("Error adding project:", error);
        setMessage("Error occurred while adding the project.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-projects-container">
      <h2>Add Project</h2>

      <form className="add-projects-form" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Project Title:</label>
          <input
            type="text"
            name="title"
            id="title"
            value={formData.title}
            onChange={handleInputChange}
            required
          />
        </div>

        <div>
          <label htmlFor="description">Description:</label>
          <textarea
            name="description"
            id="description"
            value={formData.description}
            onChange={handleInputChange}
            required
          />
        </div>

        <div>
          <label htmlFor="status">Status:</label>
          <select
            name="status"
            id="status"
            value={formData.status}
            onChange={handleInputChange}
          >
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div className="team-section">
          <h4>Team Members:</h4>

          {formData.team.map((member, index) => (
            <div key={index} className="team-member">
              <label htmlFor={`name-${index}`}>Name:</label>
              <input
                type="text"
                name="name"
                id={`name-${index}`}
                value={member.name}
                onChange={(e) => handleTeamChange(index, e)}
                required
              />

              <label htmlFor={`regNo-${index}`} style={{ marginLeft: "10px" }}>
                Reg. No:
              </label>
              <input
                type="text"
                name="regNo"
                id={`regNo-${index}`}
                value={member.regNo}
                onChange={(e) => handleTeamChange(index, e)}
                required
              />

              {formData.team.length > 1 && (
                <button type="button" onClick={() => removeTeamMember(index)}>
                  Remove
                </button>
              )}
            </div>
          ))}

          <button type="button" onClick={addTeamMember}>
            Add Team Member
          </button>
        </div>

        <div>
          <label htmlFor="deadline">Deadline:</label>
          <input
            type="date"
            name="deadline"
            id="deadline"
            value={formData.deadline}
            onChange={handleInputChange}
            required
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Project"}
        </button>
      </form>

      {message && (
        <p className={`message ${message.includes("Error") ? "error" : ""}`}>
          {message}
        </p>
      )}
    </div>
  );
};

export default AddProjects;
