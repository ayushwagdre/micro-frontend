import React from "react";
import Navbar from "navbarApp/Navbar"; // consumed from remote

export default function App() {
  return (
    <div>
      <Navbar />
      <main style={{ padding: 24 }}>
        <section className="card" style={{ background: "#fff", marginBottom: 24 }}>
          <h1>Welcome to Little Steps Academy 🎉</h1>
          <p>This is the <strong>home-app</strong> consuming the <code>Navbar</code> via Module Federation.</p>
        </section>
        <section style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
          {["Play-based Learning", "Safe & Caring Staff", "Colorful Classrooms", "Outdoor Activities"].map((x) => (
            <div key={x} className="card" style={{ background: "linear-gradient(180deg, #fdf2f8, #eef2ff)" }}>
              <h3 style={{ marginTop: 0 }}>✨ {x}</h3>
              <p>Engaging, hands-on experiences that make learning fun for kids.</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
