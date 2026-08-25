import { useState, useEffect } from "react";
import axios from "axios";
import "./EmailSender.css";
import { useNavigate } from "react-router-dom";

export default function EmailSender() {
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const navigate = useNavigate();
   useEffect(() => {
    window.scrollTo(0, 0);
  }, []);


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
     SEND EMAIL (JWT)
  ========================= */
  const sendEmail = async () => {
    if (!subject || !body) {
      setMessage("Subject and body are required");
      setIsSuccess(false);
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Session expired. Please login again.");
      navigate("/login");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await axios.post(
        "http://localhost:5000/api/send-email",
        { subject, body },
        {
          headers: {
            Authorization: `Bearer ${token}`, // 🔐 JWT
          },
        }
      );

      setMessage(response.data.message);
      setIsSuccess(true);
      setSubject("");
      setBody("");
    } catch (error) {
      if (error.response?.status === 401 || error.response?.status === 403) {
        alert("Session expired. Please login again.");
        localStorage.removeItem("token");
        navigate("/login");
      } else {
        setMessage("Failed to send emails");
        setIsSuccess(false);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="email-container">
      <h2>Send Email to Subscribers</h2>

      <input
        type="text"
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        className="email-input"
      />

      <textarea
        placeholder="Email Body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        className="email-textarea"
      />

      <button
        onClick={sendEmail}
        disabled={loading}
        className="email-button"
      >
        {loading ? "Sending..." : "Send"}
      </button>

      {message && (
        <p className={`email-message ${isSuccess ? "success" : "error"}`}>
          {message}
        </p>
      )}
    </div>
  );
}
