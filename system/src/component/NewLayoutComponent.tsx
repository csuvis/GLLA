import { useState } from "react";
import { Button } from "antd";
import "./css/new-LayoutInterface.css";
import GraphComponent from "./GraphComponent";
import PanelComponent from "./PanelComponent";
import CasePanelComponent from "./subComponent/CasePanelComponent";
import graphStore from "../store";
import logo from "./assert/logo.png";
import { color } from "d3";

interface NewLayoutComponentProps {
  onNavigate: (route: "cover" | "layout" | "case") => void; 
}

export default function NewLayoutComponent({
  onNavigate,
}: NewLayoutComponentProps) {
  const [activeInterface, setActiveInterface] = useState<0 | 1 | 2 | 3 | 4>(0);

  const handleInterfaceChange = (interfaceId: 0 | 1 | 2 | 3 | 4) => {
    graphStore.clearAllConstraints();
    graphStore.clearData();

    setActiveInterface(interfaceId);
  };

  const handleBack = () => {
    onNavigate("cover");
  };

  const renderActivePanel = () => {
    graphStore.Type = 0;
    if (activeInterface === 0) {
      return <PanelComponent />;
    } else {
      return <CasePanelComponent caseId={activeInterface} />;
    }
  };

  return (
    <div className="layout-interface-container">
      <div className="layout-interface-header" style={{justifyContent: "space-between"}}>
       <b style={{color: "white", marginLeft:"12px"}}>GLLA Interactive Tool v1.3</b>
        <Button
          type="text"
          onClick={handleBack}
          className="layout-back-button"
          style={{marginRight: "10px", width: "80px", fontWeight: "bold" }}
        >
          Back
        </Button>

      
        {/* <Button
          type="text"
          onClick={() => handleInterfaceChange(0)}
          className={`layout-back-button ${
            activeInterface === 0 ? "active" : ""
          }`}
        >
          
        </Button> */}
      </div>

      <div className="layout-interface-content">
        <div className="layout-panel-container">
          <div className="layout-panel-box">{renderActivePanel()}</div>
        </div>
        <div className="layout-graph-container">
          <GraphComponent activePanel={activeInterface} />
        </div>
      </div>
    </div>
  );
}
