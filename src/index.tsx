import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import AboutPage from "./screens/about/AboutPage";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <AboutPage />
  </StrictMode>
);
