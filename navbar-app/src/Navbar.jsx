import React from "react";

export default function Navbar() {
  return (
    <nav style={{
      background: "linear-gradient(90deg, #60a5fa, #a78bfa)",
      color: "white",
      padding: "16px 24px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      borderRadius: "0 0 16px 16px",
      boxShadow: "0 8px 24px rgba(0,0,0,0.15)"
    }}>
      <div style={{ fontSize: 22, fontWeight: 800 }}>🌈 Little Steps Academy</div>
      <ul style={{ listStyle: "none", display: "flex", gap: 16, margin: 0 }}>
        {["Home", "Programs", "Gallery", "Admissions", "Contact"].map((item) => (
          <li key={item} style={{ cursor: "pointer", fontWeight: 600 }}>{item}</li>
        ))}
      </ul>
    </nav>
  );
}
