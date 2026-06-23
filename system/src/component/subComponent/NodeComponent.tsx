import { observer } from "mobx-react-lite";
import graphStore from "./../../store/index";
import { useEffect, useMemo, useRef } from "react";
import { schemeCategory10, schemePaired } from "d3";
declare const d3: typeof import("d3");

function NodeComponent() {
  // console.log(graphStore.nodes);
  const ref = useRef<SVGGElement>(null);

  const colorScale = useMemo(() => {
    const validLabels = graphStore.nodes
      .map((n) => n.label)
      .filter((l): l is number => typeof l === "number");

    const extendedColors = [
      ...schemeCategory10,
      ...schemePaired.slice(0, 5),
      ...schemePaired.slice(6, 10),
    ];

    return d3
      .scaleOrdinal<number, string>()
      .domain([...new Set(validLabels)])
      .range(extendedColors);
  }, [graphStore.nodes]);

  useEffect(() => {
    if (ref.current) {
      const svg = d3.select(ref.current);

      const drag = d3
        .drag<SVGCircleElement, any>()
        // .on("start", function () {
        // 	// d3.select(this).raise().attr("stroke", "black");
        // })
        .on("drag", function () {
          if (!graphStore.calculateStatus) {
            const index = Number(d3.select(this).attr("data-index"));
            const x = d3.event.x;
            const y = d3.event.y;
            d3.select(this).attr("cx", x).attr("cy", y);
            graphStore.setNodePosition(index, x, y);
          }
        });
      // .on("end", function () {
      // 	d3.select(this).attr("stroke", null);
      // });

      svg.selectAll<SVGCircleElement, any>("circle").call(drag);
    }
  }, [graphStore.nodes]);

  let case01 = 20;
  let case02 = 20;
  let case03 = 25;
  let case04 = 18;

  return (
        <g className="svg-node-g" ref={ref}>
      {graphStore.nodes.map((node, index) =>
        graphStore.caseType == 1 && graphStore.Type &&
        (node.id == 0 || node.id == 23 || node.id == 34 || node.id == 14) ? (
          <rect
            key={`node_${node.id}`}
            className="svg-node"
            id={`node_${index}`}
            data-index={index}
            name={node.name}
            width={case01}
            height={case01}
            fill={
              typeof node.label === "number"
                ? // ? colorScale(node.label)
                  "#42d4f4"
                : graphStore.highlightedIds.includes(index)
                  ? "#FF6E83"
                  : typeof node.color === "string"
                    ? node.color
                    : "#42d4f4"
            }
            x={node.x - case01 / 2}
            y={node.y - case01 / 2}
          />
        ) : graphStore.caseType == 1 && graphStore.Type &&
          (node.id == 1 || node.id == 2 || node.id == 3) ? (
          <polygon
            key={`node_${node.id}`}
            className="svg-node"
            id={`node_${index}`}
            points={`${node.x},${node.y - case01 / 1.5} ${node.x + case01 / 1.5},${node.y} ${
              node.x
            },${node.y + case01 / 1.5} ${node.x - case01 / 1.5},${node.y}`}
            data-index={index}
            name={node.name}
            fill={
              typeof node.label === "number"
                ? // ? colorScale(node.label)
                  "#42d4f4"
                : graphStore.highlightedIds.includes(index)
                  ? "#FF6E83"
                  : typeof node.color === "string"
                    ? node.color
                    : "#42d4f4"
            }
            // x={node.x - 10}
            // y={node.y - 10}
          />
        ) : (
          <circle
            key={`node_${node.id}`}
            className="svg-node"
            id={`node_${index}`}
            data-index={index}
            name={node.name}
            fill={
              typeof node.label === "number" && graphStore.Type
                ? // ? colorScale(node.label)
                  "#42d4f4"
                : graphStore.highlightedIds.includes(index) && (graphStore.Type == 0)
                  ? "#FF6E83"
                  : typeof node.color === "string" && graphStore.Type
                    ? node.color
                    :"#42d4f4"
            }
            cx={node.x}
            cy={node.y}
            r={
              // typeof node.label === "number"
              // 	? 8
              // 	: graphStore.highlightedIds.includes(index)
              // 	? graphStore.nodes.length > 500
              // 		? 3
              // 		: 4
              // 	: graphStore.nodes.length > 500
              // 	? 2
              // 	: 3
              graphStore.caseType === 0 && graphStore.Type
                ? 5
                : graphStore.caseType === 1 && graphStore.Type
                  ? case01 / 2
                  : graphStore.caseType === 2 && graphStore.Type
                    ? case02 / 2
                    : graphStore.caseType === 3 && graphStore.Type
                      ? case03 / 2
                      : graphStore.caseType === 4 &&
                          node.id === 0 &&
                          graphStore.Type
                        ? case04 / 2 - 2
                        : graphStore.caseType === 4 && graphStore.Type
                          ? case04 / 2 - 4
                          : 5
            }
            style={{
              transition: "r 0.5s ease, filter 0.5s ease",
            }}
          />
        ),
      )}
    </g>

  );
}

export default observer(NodeComponent);
