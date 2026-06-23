import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import MainComponent from "./component/MainComponent";
import NewMainComponent from "./component/NewLayoutComponent";
import "katex/dist/katex.min.css";
import Cover from "./component/Cover";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* <MainComponent /> */}
    {/* <NewMainComponent /> */}
    {/* <CoverComponent /> */}
    <Cover />
  </StrictMode>
);
