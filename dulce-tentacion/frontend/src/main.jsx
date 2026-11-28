import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
// Tipografías alojadas en la propia web (sin peticiones a Google Fonts)
import "@fontsource-variable/fraunces/soft.css";
import "@fontsource-variable/fraunces/wght-italic.css"; // cursiva más ligera (45 KB frente a 76 KB)
import "@fontsource-variable/figtree/wght.css";
import "./styles/global.css";
import "./styles/pages.css";

document.documentElement.classList.remove("no-js");

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
