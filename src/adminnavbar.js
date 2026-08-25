import { Link, useLocation, useNavigate } from "react-router-dom";
import "./navbar.css";
import React, { useEffect } from 'react';
import logo1 from "./images/bbn.jpg";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // ✅ Check JWT
  const token = localStorage.getItem("token");
  if (!token) return null; // ⛔ Hide navbar if not logged in

  // Active route helper
  const isActive = (path) =>
    location.pathname === path ? "active" : "";

  // 🔐 Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <img src={logo1} alt="Logo" className="navbar-logo" />
      </div>

      <ul className="navbar-nav">
        <li className={`nav-item ${isActive("/activities")}`}>
          <Link to="/activities" className="nav-link">
            All Activities
          </Link>
        </li>

        <li className={`nav-item ${isActive("/adminprojects")}`}>
          <Link to="/adminprojects" className="nav-link">
            All Projects
          </Link>
        </li>

        <li className={`nav-item ${isActive("/adminteam")}`}>
          <Link to="/adminteam" className="nav-link">
            All Teams
          </Link>
        </li>

        <li className={`nav-item ${isActive("/addevent")}`}>
          <Link to="/addevent" className="nav-link">
            Add Activities
          </Link>
        </li>

        <li className={`nav-item ${isActive("/addprojects")}`}>
          <Link to="/addprojects" className="nav-link">
            Add Projects
          </Link>
        </li>

        <li className={`nav-item ${isActive("/addteam")}`}>
          <Link to="/addteam" className="nav-link">
            Add Teams
          </Link>
        </li>

        {/* 🔴 Logout Button */}
        <li className="nav-item">
          <button className="nav-link logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
