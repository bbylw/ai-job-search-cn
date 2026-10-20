import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "../styles/fonts.css";
import "../styles/tokens.css";
import "../styles/base.css";
import "../styles/docs.css";

import DocsApp from "./DocsApp.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <DocsApp />
  </StrictMode>,
);
