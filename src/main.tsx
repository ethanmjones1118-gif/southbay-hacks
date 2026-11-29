import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import "./index.css";
import App from "./App.tsx";

// Wait (briefly) for the display fonts so the intro animation never plays on
// fallback type and then reflows mid-motion. The page background is already
// dark, so this wait is invisible.
const fontsReady = Promise.race([
  Promise.all([
    document.fonts.load('800 1em "Plus Jakarta Sans Variable"'),
    document.fonts.load('400 1em "Plus Jakarta Sans Variable"'),
    document.fonts.load('700 1em "JetBrains Mono Variable"'),
  ]),
  new Promise((resolve) => setTimeout(resolve, 1200)),
]).catch(() => undefined);

void fontsReady.then(() => {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
});
