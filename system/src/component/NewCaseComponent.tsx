import { useState } from "react";
import { Button } from "antd";
import "./css/new-LayoutInterface.css";
import GraphComponent from "./GraphComponent";
import PanelComponent from "./PanelComponent";
import CasePanelComponent from "./subComponent/CasePanelComponent";
import graphStore from "../store";
import logo from "./assert/logo.png";

interface NewCaseComponentProps {
  onNavigate: (route: "cover" | "layout" | "case") => void; 
}

export default function NewCaseComponent({
  onNavigate,
}: NewCaseComponentProps) {
  const [activeInterface, setActiveInterface] = useState<0 | 1 | 2 | 3 | 4>(1);

  const handleInterfaceChange = (interfaceId: 0 | 1 | 2 | 3 | 4) => {
    graphStore.clearAllConstraints();
    graphStore.clearData();

    setActiveInterface(interfaceId);
  };

  const handleBack = () => {
    onNavigate("cover");
  };

  const renderActivePanel = () => {
    graphStore.Type = 1;
    if (activeInterface === 0) {
      return <PanelComponent />;
    } else {
      return <CasePanelComponent caseId={activeInterface} />;
    }
  };

  return (
    <div className="layout-interface-container">
      <div className="layout-interface-header" style={{justifyContent: "space-between"}}>
        <div className="usecase-buttons">
          <Button
          type="text"
          onClick={() => handleInterfaceChange(1)}
          className={`layout-back-button ${activeInterface === 1 ? "active" : ""
            }`}
        >
          Use Case 1
        </Button>
        <Button
          type="text"
          onClick={() => handleInterfaceChange(2)}
          className={`layout-back-button ${activeInterface === 2 ? "active" : ""
            }`}
        >
          Use Case 2
        </Button>
        <Button
          type="text"
          onClick={() => handleInterfaceChange(3)}
          className={`layout-back-button ${activeInterface === 3 ? "active" : ""
            }`}
        >
          Use Case 3
        </Button>
        <Button
          type="text"
          onClick={() => handleInterfaceChange(4)}
          className={`layout-back-button ${activeInterface === 4 ? "active" : ""
            }`}
        >
          Use Case 4
        </Button>
        </div>
        
        <Button
          type="text"
          onClick={handleBack}
          className="layout-back-button"
          style={{ marginRight: "10px", width: "80px", fontWeight: "bold", fontFamily: "Arial" }}
        >
          Back
        </Button>
        {/* <img src={logo} alt="Logo" className="layout-interface-logo" />
        <h2 className="layout-interface-title">Select Interface :</h2> */}

        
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
