// Sidebar.jsx
import { Link, NavLink } from "react-router-dom";
import "./Sidebar.scss";

const Sidebar = () => {
  return (
    <aside className="sidebar">

      <div className="menu-section">
        <h1 style={{color:"green",fontFamily:"monospace"}}> Amrutam</h1>
        <p className="menu-title">Main</p>

        <NavLink to="/" className="menu-item">
          <span className="icon">🏠</span> Dashboard
        </NavLink>

        <NavLink to="/patients" className="menu-item">
          <span className="icon">👤</span> Patients
        </NavLink>

        <NavLink to="/doctor-schedule" className="menu-item">
          <span className="icon">📅</span> Doctor Schedule
        </NavLink>

        <NavLink to="/appointments" className="menu-item">
          <span className="icon">🗓️</span> Appointments
        </NavLink>

        <NavLink to="/chat" className="menu-item">
          <span className="icon">💬</span> Chat
        </NavLink>

        <NavLink to="/consultation" className="menu-item">
          <span className="icon">📘</span> Consultation
        </NavLink>

        <p className="menu-title">Affiliate</p>

        <NavLink to="/affiliate/dashboard" className="submenu-item">
          Dashboard
        </NavLink>

        <NavLink to="/affiliate/referral-tool" className="submenu-item">
          Referral Tool
        </NavLink>

        <NavLink to="/affiliate/earning-history" className="submenu-item">
          Earning History
        </NavLink>
      </div>

    </aside>
  );
};

export default Sidebar;
