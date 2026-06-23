import { observer } from "mobx-react";
import graphStore from "../../store";
import { Statistic } from "antd";

function GraphInfoComponent() {
  if (graphStore.nodes.length === 0) return null;
  // if (graphStore.caseType === 0) return null;
  // return null;
  return (
    <div
      className="graph-info-container"
      style={{ fontFamily: "Arial, sans-serif" }}
    >
      <div style={{ display: "flex", flexDirection: "row", gap: 24 }}>
        <Statistic
          title={"Nodes"}
          value={graphStore.nodeCount}
          className="graph-info-statistic"
          valueStyle={{ fontSize: "14px", fontFamily: "Arial, sans-serif" }}
        />
        <Statistic
          title={"Edges"}
          value={graphStore.linkCount}
          className="graph-info-statistic"
          valueStyle={{ fontSize: "14px", fontFamily: "Arial, sans-serif" }}
        />
      </div>
      <div style={{ marginTop: 8 }}>
        {graphStore.Type === 0 && <div></div>}
              {graphStore.caseType === 1 && graphStore.Type === 1 && (
          <table
            style={{
              borderCollapse: "collapse",
              fontFamily: "Arial, sans-serif",
            }}
          >
            <tbody>
              <tr>
                <td>
                  <span
                    className="legend-color"
                    style={{ background: "red" }}
                  ></span>
                </td>
                <td style={{ fontSize: 14 }}>Key Attribute Nodes</td>
              </tr>
              <tr>
                <td>
                  <span
                    className="legend-color"
                    style={{ background: "#696969" }}
                  ></span>
                </td>
                <td style={{ fontSize: 14 }}>Normal Attribute Nodes </td>
              </tr>
              <tr>
                <td>
                  <span
                    className="legend-color2"
                    style={{ background: "#696969" }}
                  ></span>
                </td>
                <td style={{ fontSize: 14 }}>Entity Nodes </td>
              </tr>
              <tr>
                <td>
                  <span
                    className="legend-color3"
                    style={{ background: "#696969" }}
                  ></span>
                </td>
                <td style={{ fontSize: 14 }}>Relationship Nodes </td>
              </tr>
            </tbody>
          </table>
        )}
        {/* Case2 录屏修改 */}
        {graphStore.caseType === 2 && graphStore.Type === 1 && (
          <div>
            <table
              style={{
                borderCollapse: "collapse",
                fontFamily: "Arial, sans-serif",
              }}
            >
              <tbody>
                <tr>
                  <td>
                    <span
                      className="legend-color"
                      style={{ background: "red" }}
                    ></span>
                  </td>
                  <td style={{ fontSize: 14 }}>
                    Nodes in the Two Largest Subgraphs
                  </td>
                </tr>
                <tr>
                  <td>
                    <span
                      className="legend-color"
                      style={{ background: "#696969" }}
                    ></span>
                  </td>
                  <td style={{ fontSize: 14 }}>Normal Nodes </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
        {graphStore.caseType === 3 && graphStore.Type === 1 && (
          <div>
            <table
              style={{
                borderCollapse: "collapse",
                fontFamily: "Arial, sans-serif",
              }}
            >
              <tbody>
                <tr>
                  <td>
                    <span
                      className="legend-color"
                      style={{ background: "red" }}
                    ></span>
                  </td>
                  <td style={{ fontSize: 14 }}>
                    Author Nodes of Affiliation Ⅰ
                  </td>
                </tr>
                <tr>
                  <td>
                    <span
                      className="legend-color"
                      style={{ background: "#0000FF" }}
                    ></span>
                  </td>
                  <td style={{ fontSize: 14 }}>
                    Author Nodes of Affiliation Ⅱ
                  </td>
                </tr>
                <tr>
                  <td>
                    <span
                      className="legend-color"
                      style={{ background: "#AB2EFF" }}
                    ></span>
                  </td>
                  <td style={{ fontSize: 14 }}>
                    Author Nodes of Affiliation Ⅲ
                  </td>
                </tr>
                <tr>
                  <td>
                    <span
                      className="legend-color"
                      style={{ background: "#FF9822" }}
                    ></span>
                  </td>
                  <td style={{ fontSize: 14 }}>
                    Author Nodes of Affiliation Ⅳ
                  </td>
                </tr>
                <tr>
                  <td>
                    <span
                      className="legend-color"
                      style={{ background: "#696969" }}
                    ></span>
                  </td>
                  <td style={{ fontSize: 14 }}>Other Author Nodes</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
        {graphStore.caseType === 4 && graphStore.Type === 1 && (
          <div>
            <table
              style={{
                borderCollapse: "collapse",
                fontFamily: "Arial, sans-serif",
              }}
            >
              <tbody>
                <tr>
                  <td>
                    <span
                      className="legend-color"
                      style={{ background: "#0000FF" }}
                    ></span>
                  </td>
                  <td style={{ fontSize: 14 }}>The Largest Community</td>
                </tr>
                <tr>
                  <td>
                    <span
                      className="legend-color"
                      style={{ background: "#696969" }}
                    ></span>
                  </td>
                  <td style={{ fontSize: 14 }}> Small Communities </td>
                </tr>
                <tr>
                  <td>
                    <span
                      className="legend-color"
                      style={{ background: "red" }}
                    ></span>
                  </td>
                  <td style={{ fontSize: 14 }}>
                    {" "}
                    A Node with the Largest Number of Directly-connections
                  </td>
                </tr>
                <tr>
                  <td>
                    <span
                      className="legend-color"
                      style={{ background: "#FF9822" }}
                    ></span>
                  </td>
                  <td style={{ fontSize: 14 }}>
                    One-hop Neighbors of the Red Node
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default observer(GraphInfoComponent);
