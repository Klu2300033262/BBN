import React, { useState, useEffect } from "react";
import axios from "axios";
import "./addevent.css";
import { useNavigate } from "react-router-dom";

const AddEvent = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    event_name: "",
    description: "",
    event_date: "",
    event_time: "",
    venue: "",
  });

  const [image, setImage] = useState(null);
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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setImage(e.target.files[0]);
  };

  /* =========================
     SUBMIT EVENT (JWT PROTECTED)
  ========================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Session expired. Please login again.");
      navigate("/login");
      return;
    }

    const data = new FormData();
    Object.keys(formData).forEach((key) => data.append(key, formData[key]));
    if (image) data.append("image", image);

    try {
      setLoading(true);

      await axios.post("http://localhost:5000/api/events", data, {
        headers: {
          Authorization: `Bearer ${token}`, // 🔐 JWT
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Event added successfully!");

      setFormData({
        event_name: "",
        description: "",
        event_date: "",
        event_time: "",
        venue: "",
      });
      setImage(null);
    } catch (error) {
      if (error.response?.status === 401 || error.response?.status === 403) {
        alert("Session expired. Please login again.");
        localStorage.removeItem("token");
        navigate("/login");
      } else {
        alert("Error adding event.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="addEventContainer">
      <h1 className="addEventHeader">Add Event</h1>

      <form className="addEventForm" onSubmit={handleSubmit}>
        <div className="addEventFormGroup">
          <label htmlFor="event_name">Event Name</label>
          <input
            id="event_name"
            className="addEventInput"
            type="text"
            name="event_name"
            value={formData.event_name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="addEventFormGroup">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            className="addEventTextarea"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>

        <div className="addEventFormGroup">
          <label htmlFor="event_date">Event Date</label>
          <input
            id="event_date"
            className="addEventInput"
            type="date"
            name="event_date"
            value={formData.event_date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="addEventFormGroup">
          <label htmlFor="event_time">Event Time</label>
          <input
            id="event_time"
            className="addEventInput"
            type="time"
            name="event_time"
            value={formData.event_time}
            onChange={handleChange}
            required
          />
        </div>

        <div className="addEventFormGroup">
          <label htmlFor="venue">Venue</label>
          <input
            id="venue"
            className="addEventInput"
            type="text"
            name="venue"
            value={formData.venue}
            onChange={handleChange}
            required
          />
        </div>

        <div className="addEventFormGroup">
          <label htmlFor="image">Upload Image</label>
          <input
            id="image"
            className="addEventFileInput"
            type="file"
            onChange={handleFileChange}
            required
          />
        </div>

        <button className="addEventButton" type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Event"}
        </button>
      </form>
    </div>
  );
};

export default AddEvent;
