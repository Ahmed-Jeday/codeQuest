import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./components/sites/codedex/codedex.css";
import "./components/sites/codedex/custom.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error('Unable to mount the application: missing "#root" element.');
}

createRoot(rootElement).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
