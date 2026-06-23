import { Card, FloatButton, List, Popconfirm, Space, Tag } from "antd";
import { CloseOutlined, DeleteOutlined } from "@ant-design/icons";
import { observer } from "mobx-react";
import graphStore from "../../store";
import { useState } from "react";
import { MathJax, MathJaxContext } from "better-react-mathjax";
function LocalConstraintsPanel() {
  const [visible, setVisible] = useState(false);

  const unifiedColor = "#91caff";
  const tagTextColor = "#000";

  const forceTypeMap = {
    gravity: { text: "Attractive Force" },
    repulsion: { text: "Repulsive Force" },
    central: { text: "Central Force" },
    radial: { text: "Radial Force" },
    collision: { text: "Collisional Force" },
  };

  const handleDelete = (id: number) => {
    graphStore.removeConstraint(id);
  };

  const handleClearAll = () => {
    graphStore.clearAllConstraints();
  };

  const handleMouseEnter = (selectedIds: number[]) => {
     console.log("hoversssssssssssssssssss", selectedIds);
    graphStore.highlightNodes(selectedIds);
  };

  const handleMouseLeave = () => {
    graphStore.resetHighlight();
  };

  return (
    <div className="local-constraints-panel">
      <FloatButton
        badge={{ count: graphStore.constraintsCount }}
        onClick={() => setVisible(!visible)}
        style={{
          right: 40,
          bottom: 40,
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
          backgroundColor: "#1890ff",
          color: "#fff",
        }}
      />
      {visible && (
        <Card
          title="List of Force(s) and Parameter Configuration(s)​"
          size="small"
          style={{
            width: "auto",
            position: "fixed",
            right: 40,
            bottom: 100,
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            borderRadius: 8,
            zIndex: 9999,
            color: tagTextColor,
          }}
          extra={
            <Space>
              <Popconfirm
                title="Confirm removal of all localized force items?"
                onConfirm={handleClearAll}
              >
                <DeleteOutlined style={{ color: "#ff4d4f", fontSize: 14 }} />
              </Popconfirm>
              <CloseOutlined
                onClick={() => setVisible(false)}
                style={{ fontSize: 14, cursor: "pointer" }}
              />
            </Space>
          }
        >
          <List
            dataSource={graphStore.constraintsHistory.map((item, index) => ({
              ...item,
              _index: index + 1,
            }))}
            renderItem={(item) => (
              <List.Item
                actions={[
                  <CloseOutlined
                    onClick={() => handleDelete(item.id)}
                    style={{
                      color: "#ff4d4f",
                      cursor: "pointer",
                      fontSize: 12,
                    }}
                  />,
                ]}
                style={{
                  padding: "8px 16px",
                  borderBottom: "1px solid #f0f0f0",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    gap: 16,
                    width: "100%",
                    alignItems: "center",
                  }}
                >
                  <Tag
                    color={unifiedColor}
                    style={{
                      backgroundColor: "#fff",
                      // border: `2px solid ${unifiedColor}`,
                      color: tagTextColor,
                      fontWeight: "bold",
                    }}
                    onMouseEnter={() => handleMouseEnter(item.selectedIds)}
                    onMouseLeave={handleMouseLeave}
                  >
                    {item._index}
                  </Tag>
                  <Tag
                    color={unifiedColor}
                    style={{
                      minWidth: 100,
                      fontSize: 12,
                      padding: "2px 6px",
                      margin: 0,
                      textAlign: "center",
                      backgroundColor: "#fff",
                      border: `2px solid ${unifiedColor}`,
                      color: tagTextColor,
                    }}
                    onMouseEnter={() => handleMouseEnter(item.selectedIds)}
                    onMouseLeave={handleMouseLeave}
                  >
                    {forceTypeMap[item.forceType].text}
                  </Tag>

                  <Tag
                    color={unifiedColor}
                    style={{
                      minWidth: 50,
                      fontSize: 12,
                      padding: "2px 6px",
                      margin: 0,
                      textAlign: "center",
                      backgroundColor: "#fff",
                      border: `2px solid ${unifiedColor}`,
                      color: tagTextColor,
                    }}
                    onMouseEnter={() => handleMouseEnter(item.selectedIds)}
                    onMouseLeave={handleMouseLeave}
                  >
                    Node Count: {item.selectedIds.length}
                  </Tag>
                  <Space
                    size={12}
                    style={{
                      flex: 1,
                      justifyContent: "space-between",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        gap: 12,
                        fontSize: 12,
                      }}
                    >
                      <Tag
                        color={unifiedColor}
                        style={{
                          minWidth: 50,
                          fontSize: 12,
                          padding: "2px 6px",
                          marginTop: "1px",
                          textAlign: "center",
                          backgroundColor: "#fff",
                          border: `2px solid ${unifiedColor}`,
                          color: tagTextColor,
                          height:"27px"
                        }}
                        onMouseEnter={() => handleMouseEnter(item.selectedIds)}
                        onMouseLeave={handleMouseLeave}
                      >
                  <MathJaxContext>
                  <span>
                    <MathJax inline dynamic>{`\\(\\lambda _{${item.forceType === 'gravity' ?
                              graphStore.constraintsHistory.slice(0, item._index).filter(c => (c.forceType === 'gravity' || (c.forceType === 'central' && c.direction === "attract"))).length
                              : item.forceType === 'central' && item.direction === "attract" ?
                                graphStore.constraintsHistory.slice(0, item._index).filter(c => (c.forceType === 'gravity' || (c.forceType === 'central' && c.direction === "attract"))).length
                                : graphStore.constraintsHistory.slice(0, item._index).filter(c => (c.forceType == "radial" || c.forceType == "collision" || c.forceType === 'repulsion' || (c.forceType === 'central' && c.direction === "repel"))).length}}^{${item.forceType === 'gravity' ? "a" : item.forceType === 'central' && item.direction === "attract" ? "a" : "r"}}\\)`}</MathJax>
                  </span>
                  </MathJaxContext> : {item.paramValues.k}
                      </Tag>
                      <Tag
                        color={unifiedColor}
                        style={{
                          minWidth: 50,
                          fontSize: 12,
                          padding: "2px 6px",
                          marginTop: "1px",
                          textAlign: "center",
                          backgroundColor: "#fff",
                          border: `2px solid ${unifiedColor}`,
                          color: tagTextColor,
                          height:"27px"
                        }}
                        onMouseEnter={() => handleMouseEnter(item.selectedIds)}
                        onMouseLeave={handleMouseLeave}
                      >
                        <MathJaxContext>
                  <span>
                    <MathJax inline dynamic>{`\\(\\gamma _{${item.forceType === 'gravity' ?
                              graphStore.constraintsHistory.slice(0, item._index).filter(c => (c.forceType === 'gravity' || (c.forceType === 'central' && c.direction === "attract"))).length
                              : item.forceType === 'central' && item.direction === "attract" ?
                                graphStore.constraintsHistory.slice(0, item._index).filter(c => (c.forceType === 'gravity' || (c.forceType === 'central' && c.direction === "attract"))).length
                                : graphStore.constraintsHistory.slice(0, item._index).filter(c => (c.forceType == "radial" || c.forceType == "collision" || c.forceType === 'repulsion' || (c.forceType === 'central' && c.direction === "repel"))).length}}^{${item.forceType === 'gravity' ? "a" : item.forceType === 'central' && item.direction === "attract" ? "a" : "r"}}\\)`}</MathJax>
                  </span>
                  </MathJaxContext> : {item.paramValues.alpha}
                      </Tag>
                      <Tag
                        color={unifiedColor}
                        style={{
                          minWidth: 50,
                          fontSize: 12,
                          padding: "2px 6px",
                          marginTop: "1px",
                          textAlign: "center",
                          backgroundColor: "#fff",
                          border: `2px solid ${unifiedColor}`,
                          color: tagTextColor,
                          height:"27px"
                        }}
                        onMouseEnter={() => handleMouseEnter(item.selectedIds)}
                        onMouseLeave={handleMouseLeave}
                      >
                        <MathJaxContext>
                  <span>
                    <MathJax inline dynamic>{`\\(Id _{ij}^{${item.forceType === 'gravity' ? "a" : item.forceType === 'central' && item.direction === "attract" ? "a" : "r"}}\\)`}</MathJax>
                  </span>
                  </MathJaxContext> : {item.paramValues.beta}
                      </Tag>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        gap: 8,
                        fontSize: 12,
                      }}
                    >
                      {item.forceType === "central" && (
                        <Tag
                          color={unifiedColor}
                          style={{
                            minWidth: 70,
                            padding: "2px 6px",
                            marginTop: "1px",
                            textAlign: "center",
                            backgroundColor: "#fff",
                            border: `2px solid ${unifiedColor}`,
                            color: tagTextColor,
                            height:"27px"
                          }}
                          onMouseEnter={() => handleMouseEnter(item.selectedIds)}
                          onMouseLeave={handleMouseLeave}
                        >
                          <MathJaxContext>
                          <span>
                            <MathJax inline dynamic>{`\\(\\Phi _{${item.forceType === 'central' && item.direction === "attract" ?
                                  graphStore.constraintsHistory.slice(0, item._index).filter(c => (c.forceType === 'gravity' || (c.forceType === 'central' && c.direction === "attract"))).length
                                  : graphStore.constraintsHistory.slice(0, item._index).filter(c => (c.forceType == "radial" || c.forceType == "collision" || c.forceType === 'repulsion' || (c.forceType === 'central' && c.direction === "repel"))).length
                                }}^{${item.forceType === 'central' && item.direction === "attract" ? "a" : "r"}}\\)`}</MathJax>
                          </span>
                          </MathJaxContext> :
                          <MathJaxContext>
                            
                            {item.scope === "V" ? (
                              <MathJax inline dynamic>{`\\(V _{${item.forceType === 'central' && item.direction === "attract" ?
                                    graphStore.constraintsHistory.slice(0, item._index).filter(c => (c.forceType === 'gravity' || (c.forceType === 'central' && c.direction === "attract"))).length
                                    : graphStore.constraintsHistory.slice(0, item._index).filter(c => (c.forceType == "radial" || c.forceType == "collision" || c.forceType === 'repulsion' || (c.forceType === 'central' && c.direction === "repel"))).length
                                  }}^{2}\\)`}</MathJax>                            )
                            

                            : (
                              <MathJax inline dynamic>{`\\(E _{${item.forceType === 'central' && item.direction === "attract" ?
                                  graphStore.constraintsHistory.slice(0, item._index).filter(c => (c.forceType === 'gravity' || (c.forceType === 'central' && c.direction === "attract"))).length
                                  : graphStore.constraintsHistory.slice(0, item._index).filter(c => (c.forceType == "radial" || c.forceType == "collision" || c.forceType === 'repulsion' || (c.forceType === 'central' && c.direction === "repel"))).length
                                }}\\)`}</MathJax>
                            )}
                            </MathJaxContext>
                        </Tag>
                      )}
                      {item.forceType === "radial" && (
                        <Tag
                          color={unifiedColor}
                          style={{
                            minWidth: 70,
                            padding: "2px 6px",
                            textAlign: "center",
                            backgroundColor: "#fff",
                            border: `2px solid ${unifiedColor}`,
                            color: tagTextColor,
                          }}
                          onMouseEnter={() => handleMouseEnter(item.selectedIds)}
                          onMouseLeave={handleMouseLeave}
                        >
                          Radius: {item.radius}
                        </Tag>
                      )}
                      {(item.forceType === "gravity" ||
                        item.forceType === "repulsion") && (
                          <Tag
                            color={unifiedColor}
                            style={{
                              minWidth: 70,
                              padding: "2px 6px",
                              textAlign: "center",
                              backgroundColor: "#fff",
                              border: `2px solid ${unifiedColor}`,
                              color: tagTextColor,
                            }}
                            onMouseEnter={() => handleMouseEnter(item.selectedIds)}
                            onMouseLeave={handleMouseLeave}
                          >
                            <MathJaxContext>
                          <span>
                            <MathJax inline dynamic>{`\\(\\Phi _{${item.forceType === 'gravity' ?
                                    graphStore.constraintsHistory.slice(0, item._index).filter(c => (c.forceType === 'gravity' || (c.forceType === 'central' && c.direction === "attract"))).length
                                    : graphStore.constraintsHistory.slice(0, item._index).filter(c => (c.forceType == "radial" || c.forceType == "collision" || c.forceType === 'repulsion' || (c.forceType === 'central' && c.direction === "repel"))).length
                                  }}^{${item.forceType === 'gravity' ? "a" : "r"}}\\)`}</MathJax>
                          </span>
                          </MathJaxContext> :{" "}
                          <MathJaxContext>
                              {item.scope === "V" ? (
                                <MathJax inline dynamic>{`\\(V _{${item.forceType === 'gravity' ?
                                    graphStore.constraintsHistory.slice(0, item._index).filter(c => (c.forceType === 'gravity' || (c.forceType === 'central' && c.direction === "attract"))).length
                                    : graphStore.constraintsHistory.slice(0, item._index).filter(c => (c.forceType == "radial" || c.forceType == "collision" || c.forceType === 'repulsion' || (c.forceType === 'central' && c.direction === "repel"))).length
                                  }}^2\\)`}</MathJax>
                              ) : (

                                <MathJax inline dynamic>{`\\(E _{${item.forceType === 'gravity' ?
                                  graphStore.constraintsHistory.slice(0, item._index).filter(c => (c.forceType === 'gravity' || (c.forceType === 'central' && c.direction === "attract"))).length
                                  : graphStore.constraintsHistory.slice(0, item._index).filter(c => (c.forceType == "radial" || c.forceType == "collision" || c.forceType === 'repulsion' || (c.forceType === 'central' && c.direction === "repel"))).length
                                }}\\)`}</MathJax>
                              )}
                              </MathJaxContext>
                            
                          </Tag>
                        )}
                      {item.forceType === "collision" && (
                        <Tag
                          color={unifiedColor}
                          style={{
                            minWidth: 70,
                            padding: "2px 6px",
                            textAlign: "center",
                            backgroundColor: "#fff",
                            border: `2px solid ${unifiedColor}`,
                            color: tagTextColor,
                          }}
                          onMouseEnter={() => handleMouseEnter(item.selectedIds)}
                          onMouseLeave={handleMouseLeave}
                        >
                          <MathJaxContext>
                          <span>
                            <MathJax inline dynamic>{`\\(\\Phi _{${
                                  graphStore.constraintsHistory.slice(0, item._index).filter(c => (c.forceType == "radial" || c.forceType == "collision" || c.forceType === 'repulsion' || (c.forceType === 'central' && c.direction === "repel"))).length
                                }}^{r}\\)`}</MathJax>
                          </span>
                          </MathJaxContext> :{" "}
                            <MathJaxContext>
                            {item.scope === "V" ? (
                              <MathJax inline dynamic>{`\\(V _{${
                                    graphStore.constraintsHistory.slice(0, item._index).filter(c => (c.forceType == "radial" || c.forceType == "collision" || c.forceType === 'repulsion' || (c.forceType === 'central' && c.direction === "repel"))).length
                                  }}^{2}\\)`}</MathJax>
                            ) : (
                              <MathJax inline dynamic>{`\\(E _{${
                                  graphStore.constraintsHistory.slice(0, item._index).filter(c => (c.forceType == "radial" || c.forceType == "collision" || c.forceType === 'repulsion' || (c.forceType === 'central' && c.direction === "repel"))).length
                                }}\\)`}</MathJax>
                            )}
                            </MathJaxContext>
                          
                        </Tag>
                      )}
                    </div>
                  </Space>
                </div>
              </List.Item>
            )}
          />
        </Card>
      )}
    </div>
  );
}

export default observer(LocalConstraintsPanel);
