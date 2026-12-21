import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { BrowserRouter as Router } from "react-router-dom";
import { ProductProvider } from "./context";

createRoot(document.getElementById("root")).render(
  <ProductProvider>
    <Router>
      <App />
    </Router>
  </ProductProvider>
);
