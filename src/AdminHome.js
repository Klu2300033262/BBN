import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import "./AdminHome.css";

const AdminHome = () => {
  const navigate = useNavigate();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const [username, setUsername] = useState("Admin");
  const [text, setText] = useState("");

  const greeting = `Welcome, ${username}`;

  /* =========================
     AUTH CHECK (JWT)
  ========================= */
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    // Optional: Extract username if stored separately
    const storedUsername = localStorage.getItem("username");
    if (storedUsername) {
      setUsername(storedUsername);
    }
  }, [navigate]);

  /* =========================
     TYPEWRITER EFFECT
  ========================= */
  useEffect(() => {
    let i = 0;
    setText("");

    const interval = setInterval(() => {
      if (i < greeting.length) {
        setText((prev) => prev + greeting[i]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 75);

    return () => clearInterval(interval);
  }, [greeting]);

  return (
    <div className="admin-home">
      {/* Floating Background Elements */}
      <div className="floating-orbs">
        <div className="orb blue"></div>
        <div className="orb pink"></div>
        <div className="orb purple"></div>
      </div>

      {/* Main Glassmorphism Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="dashboard-card"
      >
        <h1 className="welcome-text">{text || "Welcome Admin"}</h1>
        <p className="sub-text">
          Manage your team, projects, and activities like a pro.
        </p>
      </motion.div>

      {/* Floating Particles */}
      <div className="floating-particles">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="particle"></div>
        ))}
      </div>
    </div>
  );
};

export default AdminHome;
