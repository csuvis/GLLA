import { useState } from "react";
import CoverComponent from "./CoverComponent version 1";
import NewLayoutComponent from "./NewLayoutComponent";
import NewCaseComponent from "./NewCaseComponent";
import graphStore from "../store";

export default function Cover() {
  const [currentInterface, setCurrentInterface] = useState<
    "cover" | "layout" | "case"
  >("cover");

  const handleNavigate = (route: string) => {
    graphStore.clearAllConstraints();
    graphStore.clearData();
    setCurrentInterface(route as "cover" | "layout" | "case");
  };

  switch (currentInterface) {
    case "cover":
      return <CoverComponent onNavigate={handleNavigate} />;
    case "layout":
      return <NewLayoutComponent onNavigate={handleNavigate} />;
    case "case":
      return <NewCaseComponent onNavigate={handleNavigate} />;
    default:
      return <CoverComponent onNavigate={handleNavigate} />;
  }
}
