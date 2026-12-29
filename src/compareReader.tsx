import { createRoot, hydrateRoot } from "react-dom/client";
import type { Reader } from "./content/compare.ts";
import { CompareReader } from "./pages/CompareReader.tsx";
import "./styles.css";

const root = document.getElementById("root")!;
// One bundle for the three pages: /compare/<reader>/ says which
const reader = location.pathname.split("/")[2] as Reader;

if (root.firstChild) hydrateRoot(root, <CompareReader reader={reader} />);
else createRoot(root).render(<CompareReader reader={reader} />);
