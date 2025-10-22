// components/Footer.js
import React from "react";

export default function Footer() {
  return (
    <footer className="footer">
      <p>© 2025 Kapihan Coffee Shop | All Rights Reserved</p>
      <div className="social-icons">
        <a href="#" aria-label="Facebook">
          <i className="fab fa-facebook-f"></i>
        </a>
        <a href="#" aria-label="X (Twitter)">
          <i className="fab fa-x-twitter"></i>
        </a>
        <a href="#" aria-label="YouTube">
          <i className="fab fa-youtube"></i>
        </a>
        <a href="#" aria-label="Instagram">
          <i className="fab fa-instagram"></i>
        </a>
      </div>
    </footer>
  );
}
