import { Button } from "antd";
import "../css/CasePanel.css";
import GraphComponent from "../GraphComponent";
import CasePanelComponent from "../subComponent/CasePanelComponent";

interface Case4InterfaceProps {
  onBackToCover: () => void;
}

export default function Case4Interface({ onBackToCover }: Case4InterfaceProps) {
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
          Demo 4 — Relatively Complex Local Adjustments on an Author Collaboration Network
        </h2>
      </div>

      <div className="case-panel-interface-content">
        <div className="case-panel-panel-container">
          <div className="case-panel-panel-box">
            <CasePanelComponent caseId={4} />
          </div>
        </div>
        <div className="case-panel-graph-container">
          <GraphComponent activePanel={4} />
        </div>
      </div>
    </div>
  );
}
