// Navbar.js
import {React, useEffect} from 'react';
import { Link, useLocation } from 'react-router-dom';
import './navbar.css';
import logo1 from './images/bbn.jpg';

const Navbar = () => {
  const location = useLocation();  // To get the current route
  
 useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  // Function to determine if a link is active
  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar">
        <div className="navbar-left">
        <img src={logo1} alt="Logo" className="navbar-logo" />
      </div>
      <ul className="navbar-nav">
        
        <li className={`nav-item ${isActive('/')}`}>
          <Link to="/" className="nav-link">Home</Link>
        </li>
        <li className={`nav-item ${isActive('/about')}`}>
          <Link to="/about" className="nav-link">About</Link>
        </li>
        <li className={`nav-item ${isActive('/activities')}`}>
          <Link to="/activities" className="nav-link">Activities</Link>
        </li>
        <li className={`nav-item ${isActive('/projects')}`}>
          <Link to="/projects" className="nav-link">Projects</Link>
        </li>
        <li className={`nav-item ${isActive('/team')}`}>
          <Link to="/team" className="nav-link">Team</Link>
        </li>
        
      </ul>
    </nav>
  );
};

export default Navbar;
