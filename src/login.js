import axios from "axios";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  /* =========================
     AUTO REDIRECT IF LOGGED IN
  ========================= */
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/adminhome");
    }
  }, [navigate]);

  /* =========================
     LOGIN SUBMIT
  ========================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    try {
      const response = await axios.post(
        "http://localhost:5000/api/login",
        { username, password }
      );

      if (response.data.token) {
        // 🔐 Store JWT
        localStorage.setItem("token", response.data.token);

        // Optional (for display purpose)
        localStorage.setItem("username", username);

        navigate("/adminhome");
      } else {
        setErrorMessage("Invalid login response");
      }
    } catch (error) {
      setErrorMessage("Invalid username or password");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.formContainer}>
        <h2 style={styles.heading}>Login</h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={styles.input}
            />
          </div>

          {errorMessage && (
            <div style={styles.error}>{errorMessage}</div>
          )}

          <button type="submit" style={styles.button}>
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

/* =========================
   STYLES (UNCHANGED)
========================= */
const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    background: "linear-gradient(to bottom, #e3f2fd, #bbdefb)",
    fontFamily: "'Roboto', sans-serif",
  },
  formContainer: {
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    padding: "40px 50px",
    boxShadow: "0 8px 16px rgba(0, 0, 0, 0.2)",
    width: "450px",
    textAlign: "center",
  },
  heading: {
    fontSize: "30px",
    fontWeight: "600",
    color: "#333333",
    marginBottom: "20px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  formGroup: {
    width: "100%",
  },
  label: {
    fontSize: "16px",
    fontWeight: "500",
    color: "#666666",
    marginBottom: "8px",
    textAlign: "left",
  },
  input: {
    width: "100%",
    padding: "15px",
    borderRadius: "8px",
    border: "2px solid #ddd",
    fontSize: "16px",
    color: "#444444",
    backgroundColor: "#f9f9f9",
    outline: "none",
    boxSizing: "border-box",
  },
  error: {
    color: "#ff4d4d",
    fontSize: "14px",
    marginTop: "10px",
    textAlign: "left",
  },
  button: {
    padding: "15px",
    backgroundColor: "#0072ff",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "18px",
    cursor: "pointer",
    letterSpacing: "1px",
  },
};

export default Login;
