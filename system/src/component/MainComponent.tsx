import { useState } from "react";
import CoverComponent from "./CoverComponent version 2";
import LayoutInterface from "./interfaceComponent/LayoutInterface";
import Case1Interface from "./interfaceComponent/Case1Interface";
import Case2Interface from "./interfaceComponent/Case2Interface";
import Case3Interface from "./interfaceComponent/Case3Interface";
import Case4Interface from "./interfaceComponent/Case4Interface";
import graphStore from "../store";

export default function MainComponent() {
  const [currentInterface, setCurrentInterface] = useState<
    "cover" | "layout" | "demo1" | "demo2" | "demo3" | "demo4"
  >("cover");

  const handleNavigate = (panelId: number) => {
    graphStore.clearAllConstraints();
    graphStore.clearData();

    switch (panelId) {
      case 0:
        setCurrentInterface("layout");
        break;
      case 1:
        setCurrentInterface("demo1");
        break;
      case 2:
        setCurrentInterface("demo2");
        break;
      case 3:
        setCurrentInterface("demo3");
        break;
      case 4:
        setCurrentInterface("demo4");
        break;
      default:
        setCurrentInterface("layout");
    }
  };

  const handleBackToCover = () => {
    setCurrentInterface("cover");
  };
  switch (currentInterface) {
    case "cover":
      return <CoverComponent onNavigate={handleNavigate} />;
    case "layout":
      return <LayoutInterface onBackToCover={handleBackToCover} />;
    case "demo1":
      return <Case1Interface onBackToCover={handleBackToCover} />;
    case "demo2":
      return <Case2Interface onBackToCover={handleBackToCover} />;
    case "demo3":
      return <Case3Interface onBackToCover={handleBackToCover} />;
    case "demo4":
      return <Case4Interface onBackToCover={handleBackToCover} />;
    default:
      return <CoverComponent onNavigate={handleNavigate} />;
  }
}
