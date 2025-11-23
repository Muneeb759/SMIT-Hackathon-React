// src/components/Sidebar.jsx
import React from "react";
import { NavLink } from "react-router-dom";

const NavItem = ({ to, icon, children }) => (
  <NavLink
    to={to}
    className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
  >
    <span style={{ fontSize: 18 }}>{icon}</span>
    {children}
  </NavLink>
);

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="logo">SM</div>
        <div className="brand-text">StudentMS</div>
      </div>

      <nav className="nav">
        <NavItem to="/" icon="📊">
          Dashboard
        </NavItem>
        <NavItem to="/students" icon="👥">
          Students
        </NavItem>
        <NavItem to="/about" icon="ℹ️">
          About
        </NavItem>
      </nav>

      <div className="sidebar-bottom">
        <small className="muted">v1.0.0 • SMIT Hackathon</small>
      </div>
    </aside>
  );
}
