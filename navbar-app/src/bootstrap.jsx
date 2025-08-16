import React from "react";
import { createRoot } from "react-dom/client";
import Navbar from "./Navbar";

const root = createRoot(document.getElementById("root"));
root.render(
  <div>
    <Navbar />
    <div style={{ padding: 24 }}>
      <p>This is the <strong>navbar-app</strong> running standalone on port 3001.</p>
      <p>The <code>Navbar</code> component is exposed via Module Federation at <code>./Navbar</code>.</p>
    </div>
  </div>
);
