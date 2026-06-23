import { Button } from "antd";
import "../css/CasePanel.css";
import GraphComponent from "../GraphComponent";
import CasePanelComponent from "../subComponent/CasePanelComponent";

interface Case2InterfaceProps {
  onBackToCover: () => void;
}

export default function Case2Interface({ onBackToCover }: Case2InterfaceProps) {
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
         Demo 2 — Local Adjustments on a Multi-Connected Graph
        </h2>
      </div>

      <div className="case-panel-interface-content">
        <div className="case-panel-panel-container">
          <div className="case-panel-panel-box">
            <CasePanelComponent caseId={2} />
          </div>
        </div>
        <div className="case-panel-graph-container">
          <GraphComponent activePanel={2} />
        </div>
      </div>
    </div>
  );
}
