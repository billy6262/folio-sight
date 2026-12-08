import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Ships every subset, but each @font-face carries a unicode-range, so a browser
// only ever fetches the latin files for this site's content.
import "@fontsource-variable/inter";
import "./index.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
