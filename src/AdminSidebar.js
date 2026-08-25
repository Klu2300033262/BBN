import React, { useState, useEffect } from "react";
import {
  FiHome,
  FiUser,
  FiFolder,
  FiClipboard,
  FiChevronDown,
  FiMail,
  FiShield,
  FiLogOut,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import "./AdminSidebar.css";

const AdminSidebar = () => {
  const navigate = useNavigate();
   useEffect(() => {
    window.scrollTo(0, 0);
  }, []);


  const [openMenus, setOpenMenus] = useState({
    team: false,
    projects: false,
    activities: false,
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

  const toggleMenu = (menu) => {
    setOpenMenus((prev) => ({ ...prev, [menu]: !prev[menu] }));
  };

  /* =========================
     LOGOUT (JWT)
  ========================= */
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/login");
  };

  // ⛔ Hide sidebar if not logged in
  const token = localStorage.getItem("token");
  if (!token) return null;

  return (
    <aside className="admin-sidebar">
      <h2 className="admin-sidebar-title">
        <FiShield className="admin-sidebar-icon" /> Admin Panel
      </h2>

      <nav className="admin-sidebar-nav">
        <button
          onClick={() => navigate("/adminhome")}
          className="admin-sidebar-item"
        >
          <FiHome />
          <span>Dashboard</span>
        </button>

        {/* Team Submenu */}
        <div className="admin-sidebar-group">
          <button
            onClick={() => toggleMenu("team")}
            className="admin-sidebar-item"
          >
            <FiUser />
            <span>Team</span>
            <FiChevronDown
              className={`chevron ${openMenus.team ? "rotate" : ""}`}
            />
          </button>
          {openMenus.team && (
            <div className="admin-sidebar-submenu">
              <button
                onClick={() => navigate("/adminteam")}
                className="admin-sidebar-subitem"
              >
                View Team
              </button>
              <button
                onClick={() => navigate("/addteam")}
                className="admin-sidebar-subitem"
              >
                Add Team
              </button>
            </div>
          )}
        </div>

        {/* Projects Submenu */}
        <div className="admin-sidebar-group">
          <button
            onClick={() => toggleMenu("projects")}
            className="admin-sidebar-item"
          >
            <FiFolder />
            <span>Projects</span>
            <FiChevronDown
              className={`chevron ${openMenus.projects ? "rotate" : ""}`}
            />
          </button>
          {openMenus.projects && (
            <div className="admin-sidebar-submenu">
              <button
                onClick={() => navigate("/adminprojects")}
                className="admin-sidebar-subitem"
              >
                View Projects
              </button>
              <button
                onClick={() => navigate("/addprojects")}
                className="admin-sidebar-subitem"
              >
                Add Projects
              </button>
            </div>
          )}
        </div>

        {/* Activities Submenu */}
        <div className="admin-sidebar-group">
          <button
            onClick={() => toggleMenu("activities")}
            className="admin-sidebar-item"
          >
            <FiClipboard />
            <span>Activities</span>
            <FiChevronDown
              className={`chevron ${openMenus.activities ? "rotate" : ""}`}
            />
          </button>
          {openMenus.activities && (
            <div className="admin-sidebar-submenu">
              <button
                onClick={() => navigate("/adminactivities")}
                className="admin-sidebar-subitem"
              >
                View Activities
              </button>
              <button
                onClick={() => navigate("/addevent")}
                className="admin-sidebar-subitem"
              >
                Add Event
              </button>
            </div>
          )}
        </div>

        <button
          onClick={() => navigate("/subscribers")}
          className="admin-sidebar-item"
        >
          <FiMail />
          <span>Subscribers</span>
        </button>
      </nav>

      <button onClick={handleLogout} className="admin-sidebar-logout">
        <FiLogOut />
        <span>Logout</span>
      </button>
    </aside>
  );
};

export default AdminSidebar;
