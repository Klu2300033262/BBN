import React, { useEffect, useState } from "react";
import axios from "axios";
import "./activities.css";
import { useNavigate } from "react-router-dom";

const AdminActivities = () => {
  const navigate = useNavigate();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [events, setEvents] = useState([]);
  const [editingEvent, setEditingEvent] = useState(null);
  const [formData, setFormData] = useState({
    event_name: "",
    description: "",
    event_date: "",
    event_time: "",
    venue: "",
  });

  /* =========================
     AUTH CHECK (JWT)
  ========================= */
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);

  /* =========================
     FETCH EVENTS (PUBLIC)
  ========================= */
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/events");
        setEvents(response.data.events);
      } catch (error) {
        console.error("Error fetching events:", error);
      }
    };

    fetchEvents();
  }, []);

  /* =========================
     DELETE EVENT (JWT)
  ========================= */
  const deleteEvent = async (eventId) => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Session expired. Please login again.");
      navigate("/login");
      return;
    }

    try {
      await axios.delete(
        `http://localhost:5000/api/events/${eventId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setEvents(events.filter((event) => event.id !== eventId));
      alert("Event deleted successfully");
    } catch (error) {
      if (error.response?.status === 401 || error.response?.status === 403) {
        alert("Session expired. Please login again.");
        localStorage.removeItem("token");
        navigate("/login");
      } else {
        console.error("Error deleting event:", error);
        alert("Failed to delete the event");
      }
    }
  };

  /* =========================
     EDIT EVENT
  ========================= */
  const handleEditClick = (event) => {
    setEditingEvent(event);
    setFormData({
      event_name: event.event_name,
      description: event.description,
      event_date: event.event_date.slice(0, 10),
      event_time: event.event_time,
      venue: event.venue,
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  /* =========================
     SAVE EVENT (JWT)
  ========================= */
  const handleSave = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Session expired. Please login again.");
      navigate("/login");
      return;
    }

    try {
      const response = await axios.put(
        `http://localhost:5000/api/events/${editingEvent.id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 200) {
        const updatedEvents = events.map((event) =>
          event.id === editingEvent.id
            ? { ...event, ...formData }
            : event
        );

        setEvents(updatedEvents);
        setEditingEvent(null);
        alert("Event updated successfully");
      }
    } catch (error) {
      if (error.response?.status === 401 || error.response?.status === 403) {
        alert("Session expired. Please login again.");
        localStorage.removeItem("token");
        navigate("/login");
      } else {
        console.error("Error updating event:", error);
        alert("Failed to update event");
      }
    }
  };

  const handleCancel = () => {
    setEditingEvent(null);
  };

  return (
    <div className="activities-container">
      <h1 className="activities-heading">Admin - Manage Activities</h1>

      <div className="events-grid">
        {events.map((event) => (
          <div key={event.id} className="event-card">
            <div className="event-image">
              {event.image_url ? (
                <img src={event.image_url} alt={event.event_name} />
              ) : (
                <div className="no-image">No Image</div>
              )}
            </div>

            <div className="event-details">
              <h2 className="event-name">{event.event_name}</h2>
              <p className="event-description">{event.description}</p>
              <p className="event-date-time">
                {new Date(event.event_date).toLocaleDateString()} |{" "}
                {event.event_time}
              </p>
              <p className="event-venue">{event.venue}</p>
            </div>

            <div className="register-btn-container">
              <button
                className="edit-btn"
                onClick={() => handleEditClick(event)}
              >
                Edit
              </button>
              <button
                className="register-btn"
                onClick={() => deleteEvent(event.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {editingEvent && (
        <div className="edit-modal">
          <div className="edit-modal-content">
            <h2>Edit Event</h2>

            <input
              type="text"
              name="event_name"
              value={formData.event_name}
              onChange={handleChange}
            />

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
            />

            <input
              type="date"
              name="event_date"
              value={formData.event_date}
              onChange={handleChange}
            />

            <input
              type="time"
              name="event_time"
              value={formData.event_time}
              onChange={handleChange}
            />

            <input
              type="text"
              name="venue"
              value={formData.venue}
              onChange={handleChange}
            />

            <div className="edit-buttons">
              <button className="save-button" onClick={handleSave}>
                Save
              </button>
              <button className="cancel-button" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminActivities;
