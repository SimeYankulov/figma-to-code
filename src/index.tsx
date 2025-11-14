import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { PricingCard } from "./screens/PricingCard";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <PricingCard />
  </StrictMode>
);
