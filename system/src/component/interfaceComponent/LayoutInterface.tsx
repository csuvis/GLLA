import { Button } from "antd";
import "../css/newLayoutInterface.css";
import GraphComponent from "../GraphComponent";
import PanelComponent from "../PanelComponent";
import graphStore from "../../store";

interface LayoutInterfaceProps {
  onBackToCover: () => void;
}

export default function LayoutInterface({
  onBackToCover,
}: LayoutInterfaceProps) {
  return (
    <div className="layout-interface-container">
      <div className="layout-interface-header">
        <Button
          type="text"
          onClick={onBackToCover}
          className="layout-back-button"
        >
          <b>← Backtrack</b>
        </Button>
        <h2 className="layout-interface-title">
          Main Interface — Generate Specific Graph Layouts with Local
          Adjustments
        </h2>
      </div>

      <div className="layout-interface-content">
        <div className="layout-panel-container">
          <div className="layout-panel-box">
            <PanelComponent />
          </div>
        </div>
        <div className="layout-graph-container">
          <GraphComponent activePanel={0} />
        </div>
      </div>
    </div>
  );
}
