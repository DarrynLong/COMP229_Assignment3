// main.jsx - entry point that renders the React app into the page
// Author: Darryn
// Centennial College - Fall 2026

//=============================================================
//                          IMPORTS
//=============================================================

// import React, ReactDOM, the App component & the global styles
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";


//=============================================================
//                           RENDER
//=============================================================

// render the App component into the root element
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);