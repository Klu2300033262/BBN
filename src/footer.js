import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";
import "./footer.css"; // Ensure styles are imported

const Footer = () => {
   useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const location = useLocation();
  const [formData, setFormData] = useState({ fullName: "", email: "" });
  const [message, setMessage] = useState("");

  const isActive = (path) => {
    return location.pathname === path ? "active-footer-link" : "";
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/api/subscribe", formData);
      if (response.data.message) {
        setMessage(response.data.message);
        setFormData({ fullName: "", email: "" });
      }
    } catch (error) {
      console.error("Error submitting subscription:", error);
      setMessage("An error occurred. Please try again later.");
    }
  };

  return (
    <div className="footer-section">
      <div className="footer-content">
        {/* Navigation Links */}
        <div className="footer-nav">
          <ul className="footer-nav-list">
            <li className={`footer-nav-item ${isActive("/")}`}>
              <Link to="/" className="footer-nav-link">Home</Link>
            </li>
            <li className={`footer-nav-item ${isActive("/about")}`}>
              <Link to="/about" className="footer-nav-link">About</Link>
            </li>
            <li className={`footer-nav-item ${isActive("/activities")}`}>
              <Link to="/activities" className="footer-nav-link">Activities</Link>
            </li>
            <li className={`footer-nav-item ${isActive("/projects")}`}>
              <Link to="/projects" className="footer-nav-link">Projects</Link>
            </li>
            <li className={`footer-nav-item ${isActive("/team")}`}>
              <Link to="/team" className="footer-nav-link">Team</Link>
            </li>
           
          </ul>
        </div>

        {/* Subscription Box */}
        <div className="subscription-box">
          <h3>Subscribe to our Newsletter</h3>
          <form onSubmit={handleSubmit} className="subscription-form">
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              required
              className="subscription-input"
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
              className="subscription-input"
            />
            <button type="submit" className="subscription-button">Subscribe</button>
          </form>
          {message && <p className="subscription-message">{message}</p>}
        </div>

        {/* Social Media Icons */}
        <div className="social-media-icons">
          <a href="https://www.linkedin.com/company/broad-band-networks-club" target="_blank" rel="noopener noreferrer">
            <i className="bi bi-linkedin social-icon"></i>
          </a>
          <a href="https://t.me/+Llkx_dcc43piNTQ1" target="_blank" rel="noopener noreferrer">
            <i className="bi bi-telegram social-icon"></i>
          </a>
          <a href="https://www.instagram.com/broadband_networks.klef/" target="_blank" rel="noopener noreferrer">
            <i className="bi bi-instagram social-icon"></i>
          </a>
          
          <a href="https://outlook.live.com/mail/0/deeplink/compose?to=broadbandnetworks.techclub@kluniversity.in" target="_blank" rel="noopener noreferrer">
            <i className="bi bi-envelope social-icon"></i>
          </a>
        </div>
        <br />
        <p>&copy; 2026 BROADBAND NETWORKS-KLEF. All rights reserved.</p>
      </div>
    </div>
  );
};

export default Footer;
