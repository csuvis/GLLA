import { observer } from "mobx-react-lite";
import graphStore from "../../store";

function LinkComponent() {
  return (
         <g className="svg-link-g">
      {graphStore.Type == 0
        ? graphStore.links.map((link, index) => {
            return (
              <line
                key={`line-${index}`}
                className="svg-link"
                x1={graphStore.nodes[link.source].x}
                y1={graphStore.nodes[link.source].y}
                x2={graphStore.nodes[link.target].x}
                y2={graphStore.nodes[link.target].y}
                // stroke-width="4"
                // stroke="#808080"
                stroke="#5e798760"
                strokeWidth={1} 
                style={{
                  transition: "stroke 0.3s, stroke-width 0.3s",
                }}
              />
            );
          })
        : graphStore.caseType == 4
          ? graphStore.links.map((link, index) => {
              return (
                <line
                  key={`line-${index}`}
                  className="svg-link"
                  x1={graphStore.nodes[link.source].x}
                  y1={graphStore.nodes[link.source].y}
                  x2={graphStore.nodes[link.target].x}
                  y2={graphStore.nodes[link.target].y}
                  stroke="#808080"
                  // stroke="#5e7987"
                  strokeWidth={1} 
                  style={{
                    transition: "stroke 0.3s, stroke-width 0.3s",
                  }}
                />
              );
            })
          : graphStore.links.map((link, index) => {
              return (
                <line
                  key={`line-${index}`}
                  className="svg-link"
                  x1={graphStore.nodes[link.source].x}
                  y1={graphStore.nodes[link.source].y}
                  x2={graphStore.nodes[link.target].x}
                  y2={graphStore.nodes[link.target].y}
                  stroke="#5e7987"
                  // stroke="#5e7987"
                  strokeWidth={1} 
                  // style={{
                  //   transition: "stroke 0.3s, stroke-width 0.3s",
                  // }}
                />
              );
            })}

      {/* // {} */}
    </g>
  );
}

export default observer(LinkComponent);
