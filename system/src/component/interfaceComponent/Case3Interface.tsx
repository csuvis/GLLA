import { Button } from "antd";
import "../css/CasePanel.css";
import GraphComponent from "../GraphComponent";
import CasePanelComponent from "../subComponent/CasePanelComponent";

interface Case3InterfaceProps {
  onBackToCover: () => void;
}

export default function Case3Interface({ onBackToCover }: Case3InterfaceProps) {
  return (
    <div className="case-panel-interface-container">
      <div className="case-panel-interface-header">
        <Button
          type="text"
          onClick={onBackToCover}
          className="case-panel-back-button"
        >
          <b>← Backtrack</b>
        </Button>
        <h2 className="case-panel-interface-title">
          Demo 3 — Local Adjustments on an Author Collaboration Network
        </h2>
      </div>

      <div className="case-panel-interface-content">
        <div className="case-panel-panel-container">
          <div className="case-panel-panel-box">
            <CasePanelComponent caseId={3} />
          </div>
        </div>
        <div className="case-panel-graph-container">
          <GraphComponent activePanel={3} />
        </div>
      </div>
    </div>
  );
}
