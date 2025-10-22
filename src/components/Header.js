// components/Header.js
import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const location = useLocation();

  return (
    <header className="navbar">
      <h1 className="logo">Kapihan</h1>
      <nav className="nav-links">
        <Link to="/" className={location.pathname === "/" ? "active" : ""}>
          Home
        </Link>
        <Link to="/coffee" className={location.pathname === "/coffee" ? "active" : ""}>
          Coffee
        </Link>
        <Link to="/about" className={location.pathname === "/about" ? "active" : ""}>
          About
        </Link>
        <Link to="/contact" className={location.pathname === "/contact" ? "active" : ""}>
          Contact
        </Link>
        <Link to="/myorder" className={location.pathname === "/myorder" ? "active" : ""}>
          My Order
        </Link>
      </nav>
    </header>
  );
}
