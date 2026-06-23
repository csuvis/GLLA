import { Button } from "antd";
import "../css/CasePanel.css";
import GraphComponent from "../GraphComponent";
import CasePanelComponent from "../subComponent/CasePanelComponent";

interface Case1InterfaceProps {
  onBackToCover: () => void;
}

export default function Case1Interface({ onBackToCover }: Case1InterfaceProps) {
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
          Demo 1 — Local Adjustments on an Entity-Relationship Graph
        </h2>
      </div>

      <div className="case-panel-interface-content">
        <div className="case-panel-panel-container">
          <div className="case-panel-panel-box">
            <CasePanelComponent caseId={1} />
          </div>
        </div>
        <div className="case-panel-graph-container">
          <GraphComponent activePanel={1} />
        </div>
      </div>
    </div>
  );
}
