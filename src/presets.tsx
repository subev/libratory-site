import { createRoot, hydrateRoot } from "react-dom/client";
import { pageLanguage } from "./languages.ts";
import { Presets } from "./pages/Presets.tsx";
import "./styles.css";

const root = document.getElementById("root")!;
const page = <Presets language={pageLanguage()} />;

// The built page is prerendered; the dev server serves the empty shell
if (root.firstChild) hydrateRoot(root, page);
else createRoot(root).render(page);
