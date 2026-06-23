import "./css/GraphComponent.css";
import NodeComponent from "./subComponent/NodeComponent";
import LinkComponent from "./subComponent/LinkComponent";
import { useEffect, useRef, useState } from "react";
import graphStore from "../store";
import { observer } from "mobx-react";
import GraphInfoComponent from "./subComponent/GraphInfoComponent";
import LassoParamPopup from "./subComponent/LassoParamPopup";
import LocalConstraintsPanel from "./subComponent/LocalConstraintsPanel";
import MeasureInfoComponent from "./subComponent/MeasureInfoComponent";
import HelpInfoComponent from "./subComponent/HelpInfoComponent";
import {
  Spin
} from "antd";
declare const d3: typeof import("d3");

function GraphComponent({ activePanel }: { activePanel: number }) {
  const svgRef = useRef<SVGSVGElement>(null);

  const showGraphParts = activePanel === 0;

  const [lassoPopup, setLassoPopup] = useState<{
    show: boolean;
    x: number;
    y: number;
    ids: number[];
  }>({ show: false, x: 0, y: 0, ids: [] });

  useEffect(() => {
    if (svgRef.current) {
      const svg = d3.select(svgRef.current);
      const zoom = d3
        .zoom<SVGSVGElement, unknown>()
        .scaleExtent([0.1, 5])
        .on("zoom", () => {
          svg.select(".svg-container").attr("transform", d3.event.transform);
        });

      const { width, height } = svgRef.current.getBoundingClientRect();
      const initialTransform = d3.zoomIdentity
        .translate((width / 3) * 0.65, (height / 5) * 0.5)
        .scale(0.58);
      svg.call(zoom.transform, initialTransform);


      const lasso = (d3 as any)
        .lasso()
        .closePathSelect(true)
        .closePathDistance(100)
        .items(d3.selectAll(".svg-node"))
        .targetArea(svg)
        .on("start", () => {
          svg
            .selectAll(".svg-node")
            .classed("selected", false)
            .classed("not_possible", true);
        })
        .on("draw", () => {
          lasso
            .possibleItems()
            .classed("not_possible", false)
            .classed("possible", true);
          lasso
            .notPossibleItems()
            .classed("not_possible", true)
            .classed("possible", false);
        })
        .on("end", () => {
          const ids = lasso
            .selectedItems()
            ._groups?.[0].map((d: any) =>
              Number(d3.select(d).attr("data-index"))
            );
          if (ids.length > 1) {
            setLassoPopup({
              show: true,
              x: d3.event.sourceEvent.clientX,
              y: d3.event.sourceEvent.clientY,
              ids: ids,
            });
          } else {
            setLassoPopup((p) => ({ ...p, show: false }));
            lasso
              .items()
              .classed("not_possible", false)
              .classed("possible", false);
          }
        });

      const updateMode = () => {
        if (graphStore.isDragMode) {
          svg.on(".drag", null);
          svg.call(zoom);
        } else {
          svg.on("mousedown.zoom", null);
          svg.call(lasso);
        }
      };

      updateMode();

      return () => {
        svg.on(".mousedown", null).on(".drag", null);
        svg.selectAll("g.lasso").remove();
      };
    }
  }, [graphStore.isDragMode, graphStore.nodes]);

  return (
    // <div className="graph-box">
    //   {lassoPopup.show && (
    //     <LassoParamPopup
    //       x={lassoPopup.x}
    //       y={lassoPopup.y}
    //       selectedIds={lassoPopup.ids}
    //       onClose={() => setLassoPopup((p) => ({ ...p, show: false }))}
    //       onConfirm={() => {
    //         setLassoPopup((p) => ({ ...p, show: false }));

    //         d3.selectAll(".svg-node")
    //           .classed("not_possible", false)
    //           .classed("possible", false);
    //       }}
    //     />
    //   )}
    //   {showGraphParts && <HelpInfoComponent />}
    //   <GraphInfoComponent />

    //   {showGraphParts && <LocalConstraintsPanel />}
    //   <MeasureInfoComponent />

    //   <svg ref={svgRef} width="100%" height="100%">
    //     <g className="svg-container">
    //       <LinkComponent />
    //       <NodeComponent />
    //     </g>
    //   </svg>
    // </div>
    
<div className="graph-box">
      {lassoPopup.show && (
        <LassoParamPopup
          x={lassoPopup.x}
          y={lassoPopup.y}
          selectedIds={lassoPopup.ids}
          onClose={() => setLassoPopup((p) => ({ ...p, show: false }))}
          onConfirm={() => {
            setLassoPopup((p) => ({ ...p, show: false }));

            d3.selectAll(".svg-node")
              .classed("not_possible", false)
              .classed("possible", false);
          }}
        />
      )}
      {showGraphParts && <HelpInfoComponent />}
      <GraphInfoComponent />

      {showGraphParts && <LocalConstraintsPanel />}
      <MeasureInfoComponent />

      <svg ref={svgRef} width="100%" height="100%">
        <g className="svg-container">
          <LinkComponent />
          <NodeComponent />
        </g>
      </svg>
    </div>


  );
}

export default observer(GraphComponent);
