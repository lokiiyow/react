import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div style={{ textAlign: "center", padding: "60px" }}>
      <h2>404 — Page Not Found</h2>
      <p>The page you’re looking for doesn’t exist.</p>
      <Link to="/" className="order-btn">
        <button>Back to Home</button>
      </Link>
    </div>
  );
}
