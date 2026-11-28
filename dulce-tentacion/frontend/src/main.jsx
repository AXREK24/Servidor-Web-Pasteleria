import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
// Tipografías alojadas en la propia web (sin peticiones a Google Fonts)
import "@fontsource-variable/source-serif-4/wght.css";
import "@fontsource-variable/libre-franklin/wght.css";
import "./styles/global.css";
import "./styles/pages.css";

document.documentElement.classList.remove("no-js");

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
