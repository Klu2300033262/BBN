import React, { useState, useEffect } from "react";
import axios from "axios";
import "./addteam.css";
import { useNavigate } from "react-router-dom";

const AddTeam = () => {
  const navigate = useNavigate();

  /* =========================
     SCROLL TO TOP ON PAGE LOAD
  ========================= */
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [formData, setFormData] = useState({
    batch: "y23",
    fullName: "",
    designation: "",
    about: "",
    linkedin: "",
    github: "",
    outlook: "",
  });

  const [photo, setPhoto] = useState(null);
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

  const handleFileChange = (e) => {
    setPhoto(e.target.files[0]);
  };

  /* =========================
     SUBMIT TEAM MEMBER (JWT)
  ========================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Session expired. Please login again.");
      navigate("/login");
      return;
    }

    if (!photo) {
      setMessage("Please upload a photo.");
      return;
    }

    setLoading(true);
    setMessage("");

    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) =>
      data.append(key, value)
    );
    data.append("photo", photo);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/addteam",
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setMessage(response.data.message);

      // Reset form
      setFormData({
        batch: "y23",
        fullName: "",
        designation: "",
        about: "",
        linkedin: "",
        github: "",
        outlook: "",
      });
      setPhoto(null);
      e.target.reset();
    } catch (error) {
      if (error.response?.status === 401 || error.response?.status === 403) {
        alert("Session expired. Please login again.");
        localStorage.removeItem("token");
        navigate("/login");
      } else {
        console.error(error);
        setMessage("Error occurred while adding team member.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-team-container">
      <h2>Add Team Member</h2>

      <form className="add-team-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="photo">Profile Photo</label>
          <input type="file" id="photo" onChange={handleFileChange} required />
        </div>

        <div className="form-group">
          <label htmlFor="batch">Batch</label>
          <select
            name="batch"
            id="batch"
            value={formData.batch}
            onChange={handleInputChange}
          >
            <option value="y21">Y21</option>
            <option value="y22">Y22</option>
            <option value="y23">Y23</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="fullName">Full Name</label>
          <input
            type="text"
            name="fullName"
            id="fullName"
            value={formData.fullName}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="designation">Designation</label>
          <input
            type="text"
            name="designation"
            id="designation"
            value={formData.designation}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="about">About</label>
          <textarea
            name="about"
            id="about"
            value={formData.about}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="linkedin">LinkedIn</label>
          <input
            type="url"
            name="linkedin"
            id="linkedin"
            value={formData.linkedin}
            onChange={handleInputChange}
            placeholder="https://linkedin.com/in/username"
          />
        </div>

        <div className="form-group">
          <label htmlFor="github">GitHub</label>
          <input
            type="url"
            name="github"
            id="github"
            value={formData.github}
            onChange={handleInputChange}
            placeholder="https://github.com/username"
          />
        </div>

        <div className="form-group">
          <label htmlFor="outlook">Outlook Email</label>
          <input
            type="email"
            name="outlook"
            id="outlook"
            value={formData.outlook}
            onChange={handleInputChange}
            required
          />
        </div>

        <button className="submit-button" type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Team Member"}
        </button>
      </form>

      {message && <p className="response-message">{message}</p>}
    </div>
  );
};

export default AddTeam;
