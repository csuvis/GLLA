import {
  Button,
  Card,
  InputNumber,
  Slider,
  Spin,
  Row,
  Col,
  Divider,
  Checkbox,
  Select,

} from "antd";
import graphStore from "../../store";
import "../css/new-PanelComponet.css";
import { useEffect, useState } from "react";
import { ForceConfig } from "../../type/interface";
import { MathJax, MathJaxContext } from "better-react-mathjax";
function parseScopeString(scope: string) {
  const parts = scope.split(" ");
  if (parts.length === 2) {
    return (
      <>
        {parts[0]}
        <sub>{parts[1]}</sub>
      </>
    );
  }
  return scope; // In case it doesn't split correctly, return original string
}

const forceConfigMap: Record<number, ForceConfig[]> = {
  1: [
    {
      forceType: "gravity",
      label: (
        <span>
          Parameters of Attractive Force Acting in{" "}
          <i>
            Φ<sub>1</sub>
          </i>
        </span>
      ),
      defaultParams: { k: 1, alpha: 1, beta: 1 },
      oursParams: { k: 5, alpha: 1, beta: 1 },
      otherParams: {
        scope: "E key",
        direction: "Dijkstra",
      },
      nodeIndex: [1, 2, 3, 4],
    },
  ],
  2: [
    {
      forceType: "repulsionA",
      label: (
        <span>
          Parameters of Repulsive Force Acting in{" "}
          <i>
            Φ<sub>1</sub>
          </i>
        </span>
      ),
      defaultParams: { k: 1, alpha: -1, beta: -1 },
      oursParams: { k: 3, alpha: -1, beta: -1 },
      otherParams: { scope: "E red1", direction: "Dijkstra" },
      nodeIndex: [2, 3, 4, 5],
    },
    {
      forceType: "repulsionB",
      label: (
        <span>
          Parameters of Repulsive Force Acting in{" "}
          <i>
            Φ<sub>2</sub>
          </i>
        </span>
      ),
      defaultParams: { k: 1, alpha: -1, beta: -1 },
      oursParams: { k: 3, alpha: -1, beta: -1 },
      otherParams: { scope: "E red2", direction: "Dijkstra" },
      nodeIndex: [3, 4, 5, 6],
    },
  ],
  3: [
    {
      forceType: "forceC",
      label: (
        <span>
          Parameters of Attractive Force Acting in{" "}
          <i>
            Φ<sub>1</sub>
          </i>
        </span>
      ),
      defaultParams: { k: 1, alpha: 1, beta: 1 },
      oursParams: { k: 1, alpha: 1, beta: 1 },
      otherParams: { scope: "V selected-a", direction: "Dijkstra" },
      nodeIndex: [2, 3, 4, 5],
    },
    {
      forceType: "forceD",
      label: (
        <span>
          Parameters of Repulsive Force Acting in{" "}
          <i>
            Φ<sub>1</sub>
          </i>
        </span>
      ),
      defaultParams: { k: 1, alpha: -1, beta: -1 },
      oursParams: { k: 1, alpha: -1, beta: 1 },
      otherParams: { scope: "V selected-r", direction: "Dijkstra" },
      nodeIndex: [2, 3, 4, 5],
    },
  ],
  4: [
    {
      forceType: "gravity",
      label: (
        <span>
          Parameters of Attractive Force Acting in{" "}
          <i>
            Φ<sub>1</sub>
          </i>
        </span>
      ),
      defaultParams: { k: 1, alpha: 1, beta: 1 },
      oursParams: { k: 4, alpha: 1, beta: 1 },
      otherParams: { scope: "E red-link-orange", direction: "Dijkstra" },
      nodeIndex: [3, 4, 5, 6, 7, 8, 9],
    },
    {
      forceType: "repulsion",
      label: (
        <span>
          Parameters of Repulsive Force Acting in{" "}
          <i>
            Φ<sub>2</sub>
          </i>
        </span>
      ),
      defaultParams: { k: 1, alpha: -1, beta: -1 },
      oursParams: { k: 0.5, alpha: -1, beta: -1 },
      otherParams: { scope: "V gray-to-color", direction: "Dijkstra" },
      nodeIndex: [1, 2, 3, 4, 5, 6, 7],
    },
    {
      forceType: "central",
      label: (
        <span>
          Parameters of Repulsive Force Acting in{" "}
          <i>
            Φ<sub>3</sub>
          </i>
        </span>
      ),
      defaultParams: { k: 1, alpha: -1, beta: -1 },
      oursParams: { k: 3, alpha: -1, beta: -1 },
      otherParams: { scope: "E color", direction: "Dijkstra" },
      nodeIndex: [2, 3, 4, 5, 6, 7, 8],
    },
  ],
};

const BSMConfigMap: Record<number, ForceConfig[]> = {
  1: [
    {
      forceType: "BSM_gravity",
      label: (
        <span>
          Parameters of Attractive Force Acting in{" "}
          <i>
            Φ<sub>0</sub>
          </i>
        </span>
      ),
      defaultParams: { k: 1, alpha: 1, beta: 1 },
      oursParams: { k: 5, alpha: 1, beta: 1 },
      otherParams: {
        scope: "V2-Ekey",
        direction: "Dijkstra",
      },
      nodeIndex: [1, 2, 3, 4],
    },
    {
      forceType: "BSM_repulsion",
      label: (
        <span>
          Parameters of Replusive Force Acting in{" "}
          <i>
            Φ<sub>1</sub>
          </i>
        </span>
      ),
      defaultParams: { k: 1, alpha: 1, beta: 1 },
      oursParams: { k: 5, alpha: 1, beta: 1 },
      otherParams: {
        scope: "V2-1",
        direction: "Dijkstra",
      },
      nodeIndex: [1, 2, 3, 4],
    },
  ],
  2: [
    {
      forceType: "BSM_gravity",
      label: (
        <span>
          Parameters of Attractive Force Acting in{" "}
          <i>
            Φ<sub>0</sub>
          </i>
        </span>
      ),
      defaultParams: { k: 1, alpha: 1, beta: 1 },
      oursParams: { k: 5, alpha: 1, beta: 1 },
      otherParams: {
        scope: "V2-2",
        direction: "Dijkstra",
      },
      nodeIndex: [1, 2, 3, 4],
    },
    {
      forceType: "BSM_repulsion",
      label: (
        <span>
          Parameters of Attractive Force Acting in{" "}
          <i>
            Φ<sub>1</sub>
          </i>
        </span>
      ),
      defaultParams: { k: 1, alpha: 1, beta: 1 },
      oursParams: { k: 5, alpha: 1, beta: 1 },
      otherParams: {
        scope: "V2-Ered1-Ered2",
        direction: "Dijkstra",
      },
      nodeIndex: [1, 2, 3, 4],
    },
  ],
  3: [
    {
      forceType: "BSM_gravity",
      label: (
        <span>
          Parameters of Attractive Force Acting in{" "}
          <i>
            Φ<sub>0</sub>
          </i>
        </span>
      ),
      defaultParams: { k: 1, alpha: 1, beta: 1 },
      oursParams: { k: 5, alpha: 1, beta: 1 },
      otherParams: {
        scope: "V2-V2selected-a",
        direction: "Dijkstra",
      },
      nodeIndex: [1, 2, 3, 4],
    },
    {
      forceType: "BSM_repulsion",
      label: (
        <span>
          Parameters of Attractive Force Acting in{" "}
          <i>
            Φ<sub>1</sub>
          </i>
        </span>
      ),
      defaultParams: { k: 1, alpha: 1, beta: 1 },
      oursParams: { k: 5, alpha: 1, beta: 1 },
      otherParams: {
        scope: "V2-V2selected-r",
        direction: "Dijkstra",
      },
      nodeIndex: [1, 2, 3, 4],
    },
  ],
  4: [
    {
      forceType: "BSM_gravity",
      label: (
        <span>
          Parameters of Attractive Force Acting in{" "}
          <i>
            Φ<sub>0</sub>
          </i>
        </span>
      ),
      defaultParams: { k: 1, alpha: 1, beta: 1 },
      oursParams: { k: 5, alpha: 1, beta: 1 },
      otherParams: {
        scope: "V2-Ered-link-orange",
        direction: "Dijkstra",
      },
      nodeIndex: [1, 2, 3, 4],
    },
    {
      forceType: "BSM_repulsion",
      label: (
        <span>
          Parameters of Attractive Force Acting in{" "}
          <i>
            Φ<sub>1</sub>
          </i>
        </span>
      ),
      defaultParams: { k: 1, alpha: 1, beta: 1 },
      oursParams: { k: 5, alpha: 1, beta: 1 },
      otherParams: {
        scope: "V2-V2gray-to-color-Ecolor",
        direction: "Dijkstra",
      },
      nodeIndex: [1, 2, 3, 4],
    },
  ],
};
const case3Institutions = [
  { name: "Affiliation Ⅰ", color: "red", nodes: [1, 2] },
  { name: "Affiliation Ⅱ", color: "blue", nodes: [3, 4] },
  { name: "Affiliation Ⅲ", color: "rgb(171, 46, 255)", nodes: [5, 6] },
  { name: "Affiliation Ⅳ", color: "rgb(255, 152, 34)", nodes: [7, 8] },
];

function ParamControl({
  value,
  onChange,
  label,
  forceType,
  paramKey,
}: {
  forceType: string;
  paramKey: "k" | "alpha" | "beta";
  value: number;
  onChange: (val: number) => void;
  label: any;
}) {
  let min = -20,
    max = 20,
    step = 0.1;
  if (paramKey !== "k") {
    min = -20;
    max = 20;
    step = 0.1;
  }
  return (
    <Row align="middle" style={{ marginBottom: 10 }}>
      <Col flex="none" style={{ minWidth: 20 }}>
        {label}
      </Col>
      <Col flex="1">
        <Slider
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={onChange}
          style={{
            margin: "0 20px",
           }}
          marks={{
            [min]: { label: min },
            0: { label: "0" },
            [max]: { label: max },
          }}
        />
      </Col>
      <Col flex="0,0,100px">
        <InputNumber
          min={min}
          max={max}
          step={step}
          style={{
            width: 60,
            color:
              forceType === "BSM_gravity" || forceType === "BSM_repulsion"
                ? "red"
                : "red",
          }}
          value={value}
          onChange={(val) => onChange(val ?? 0)}
        />
      </Col>
    </Row>
  );
}

function generateForceLabel(force: ForceConfig, phiIndex: number) {
  const forceTypeLabel =
    force.forceType === "gravity" || force.forceType === "forceC"
      ? "Attractive"
      : "Repulsive"; // repulsion, repulsionA, repulsionB, forceD, central 都是 Repulsive

  return (
    <span>
      Parameters of {forceTypeLabel} Force Acting in{" "}
      <i>
        Φ<sub>{phiIndex}</sub>
      </i>
    </span>
  );
}

function ForceCard({
  force,
  params,
  onParamChange,
  scopeSelection,
  setScopeSelection,
  phiIndex,
}: {
  force: ForceConfig;
  params: Record<string, number>;
  onParamChange: (key: string, val: number) => void;
  scopeSelection: string;
  setScopeSelection: (value: string) => void;
  phiIndex: number;
}) {
  const [ForceCardFlag, setForceCardFlag] = useState(true);
  const [ParamDijMethod, setParamDijMethod] = useState(0);
  const cardTitle = generateForceLabel(force, phiIndex);
  switch (force.otherParams.scope) {
    case "V2-Ekey":
      return (
        <Card
          size="small"
          title=<MathJaxContext>
            <span>
              Parameters of Attractive Force Acting in <MathJax inline dynamic>{`\\(\\Phi _0^a\\)`}</MathJax>
            </span>
          </MathJaxContext>
          style={{ background: "#fafafa", fontSize: 5, marginTop: 3 }}
        >
          <ParamControl
            forceType={force.forceType}
            paramKey="k"
            value={1}
            onChange={(v) => onParamChange(`${force.forceType}_k`, v)}
            label={
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(\\lambda _0^a\\)`}</MathJax>
                </span>
              </MathJaxContext>
            }
          />
          <ParamControl
            forceType={force.forceType}
            paramKey="alpha"
            value={force.otherParams.scope.endsWith("g") ? -1 : 1}
            onChange={(v) => onParamChange(`${force.forceType}_alpha`, v)}
            label={
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(\\gamma _0^a\\)`}</MathJax>
                </span>
              </MathJaxContext>
            }
          />
          <div style={{ marginBottom: "20px" }}></div>
          <Row
            wrap={false}
            align="middle"
            style={{ marginBottom: 2, width: "100%" }}>

            <Col flex="none" style={{ minWidth: 20, marginBottom: "10px" }}>
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(Id _{ij}^a\\)`}</MathJax>
                </span>
              </MathJaxContext>
            </Col>
            {true && (
              <Col flex="none" style={{ minWidth: 20, marginBottom: "10px", marginLeft: "5px" }}>
                <Select
                  style={{
                    marginLeft: 5,
                    textAlign: "center",
                    fontStyle: "italic",
                  }}
                  value={ParamDijMethod}
                  onChange={(val) => {
                    setParamDijMethod(val);
                    if (val === 4) {
                      setForceCardFlag(false);
                    } else {
                      setForceCardFlag(true);
                    }
                    // handleParamChange(item.key, paramValues.dijMethod);
                  }}
                >
                  <Select.Option value={0}>graph-theoretical distance</Select.Option>
                  <Select.Option value={1}>node degree distance</Select.Option>
                  <Select.Option value={2}>betweenness distance</Select.Option>
                  <Select.Option value={3}>page rank distance</Select.Option>
                  <Select.Option value={4}>constant value</Select.Option>
                </Select>
              </Col>
            )}

            <Col flex="none" style={{ minWidth: 20, marginBottom: "10px" }}>
              {ForceCardFlag ? (
                <i style={{ fontSize: "14px", marginLeft: "10px" }}>Power</i>
              ) : (
                null
              )}
              <InputNumber
                style={{ width: 50, marginLeft: "10px" }}
                // value={paramValues[item.key]}
                // onChange={(v) => handleParamChange(item.key, v ?? 0)}
                value={force.otherParams.scope.endsWith("g") ? -1 : 1}
                onChange={(v) => onParamChange(`${force.forceType}_beta`, v ?? 0)}
              />
            </Col>

          </Row>

          <Row wrap={false} align="middle" style={{ marginBottom: 0 }}>
            <Col flex="none" style={{ marginRight: 10, fontSize: "14px" }}>
              {/* {"Φₖ"} */}
              {
                <MathJaxContext>
                  <span>
                    <MathJax inline dynamic>{`\\(\\Phi _0^a\\)`}</MathJax>
                  </span>
                </MathJaxContext>
              }

              <Select
                style={{
                  marginLeft: "18px",
                  textAlign: "center",
                }}
                optionLabelProp="label"
                value={force.otherParams.scope}
              >
                <Select.Option
                  value="V2-Ekey"
                  label={
                    <MathJaxContext>
                      <span>
                        <MathJax inline dynamic>{`\\(V^2-E_{key}\\)`}</MathJax>
                      </span>
                    </MathJaxContext>
                  }
                >
                  <i>
                    V²-E<sub>key</sub>
                  </i>
                </Select.Option>
              </Select>
            </Col>

            {/* <Col
              flex="1"
              style={{
                marginRight: 10,
                fontSize: "14px",
                textAlign: "right",
                paddingRight: "0px",
              }}
            >
              {
                <i>
                  d<sub>ij</sub>
                </i>
              }
              <Select
                style={{
                  marginLeft: 5,
                  textAlign: "center",
                  fontStyle: "italic",
                }}
                optionLabelProp="label"
                value={force.otherParams.direction}
              >
                <Select.Option value="Dijkstra">Dijkstra</Select.Option>
              </Select>
            </Col> */}
          </Row>
        </Card>
      );
    case "V2-1":
      return (
        <Card
          size="small"
          title=
          <MathJaxContext>
            <span>
              Parameters of Repulsive Force Acting in <MathJax inline dynamic>{`\\(\\Phi _0^r\\)`}</MathJax>
            </span>
          </MathJaxContext>
          style={{ background: "#fafafa", fontSize: 5, marginTop: 3 }}
        >
          <ParamControl
            forceType={force.forceType}
            paramKey="k"
            value={1}
            onChange={(v) => onParamChange(`${force.forceType}_k`, v)}
            label={
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(\\lambda _0^r\\)`}</MathJax>
                </span>
              </MathJaxContext>
            }
          />
          <ParamControl
            forceType={force.forceType}
            paramKey="alpha"
            value={force.otherParams.scope.endsWith("g") ? 1 : -1}
            onChange={(v) => onParamChange(`${force.forceType}_alpha`, v)}
            label={
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(\\gamma _0^r\\)`}</MathJax>
                </span>
              </MathJaxContext>
            }
          />
          <div style={{ marginBottom: "20px" }}></div>
          <Row
            wrap={false}
            align="middle"
            style={{ marginBottom: 2, width: "100%" }}>

            <Col flex="none" style={{ minWidth: 20, marginBottom: "10px" }}>
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(Id _{ij}^r\\)`}</MathJax>
                </span>
              </MathJaxContext>
            </Col>

            {true && (
              <Col flex="none" style={{ minWidth: 20, marginBottom: "10px", marginLeft: "5px" }}>
                <Select
                  style={{
                    marginLeft: 5,
                    textAlign: "center",
                    fontStyle: "italic",
                  }}
                  value={ParamDijMethod}
                  onChange={(val) => {
                    setParamDijMethod(val);
                    if (val === 4) {
                      setForceCardFlag(false);
                    } else {
                      setForceCardFlag(true);
                    }
                  }}
                >
                  <Select.Option value={0}>graph-theoretical distance</Select.Option>
                  <Select.Option value={1}>node degree distance</Select.Option>
                  <Select.Option value={2}>betweenness distance</Select.Option>
                  <Select.Option value={3}>page rank distance</Select.Option>
                  <Select.Option value={4}>constant value</Select.Option>
                </Select>
              </Col>
            )}

            <Col flex="none" style={{ minWidth: 20, marginBottom: "10px" }}>
              {ForceCardFlag ? (
                <i style={{ fontSize: "14px", marginLeft: "10px" }}>Power</i>
              ) : (
                null
              )}
              <InputNumber
                style={{ width: 50, marginLeft: "10px" }}
                // value={paramValues[item.key]}
                // onChange={(v) => handleParamChange(item.key, v ?? 0)}
                value={-1}
                onChange={(v) => onParamChange(`${force.forceType}_beta`, v ?? 0)}
              />
            </Col>

          </Row>

          <Row wrap={false} align="middle" style={{ marginBottom: 0 }}>
            <Col flex="none" style={{ marginRight: 10, fontSize: "14px" }}>
              {/* {"Φₖ"} */}
              {
                <MathJaxContext>
                  <span>
                    <MathJax inline dynamic>{`\\(\\Phi _0^r\\)`}</MathJax>
                  </span>
                </MathJaxContext>
              }

              <Select
                style={{

                  textAlign: "center",
                  marginLeft: "18px"
                }}
                optionLabelProp="label"
                value={force.otherParams.scope}
              >
                <Select.Option value="V2-1" label={<MathJaxContext>
                  <span>
                    <MathJax inline dynamic>{`\\(V^2\\)`}</MathJax> <i>(all node pairs)</i>
                  </span>
                </MathJaxContext>}>
                  <i>V²</i>
                </Select.Option>
              </Select>
            </Col>
          </Row>
        </Card>
      );
    case "V2-2":
      return (
        <Card
          size="small"
          title=<MathJaxContext>
            <span>
              Parameters of Attractive Force Acting in <MathJax inline dynamic>{`\\(\\Phi _0^a\\)`}</MathJax>
            </span>
          </MathJaxContext>
          style={{ background: "#fafafa", fontSize: 5, marginTop: 3 }}
        >
          <ParamControl
            forceType={force.forceType}
            paramKey="k"
            value={1}
            onChange={(v) => onParamChange(`${force.forceType}_k`, v)}
            label={
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(\\lambda _0^a\\)`}</MathJax>
                </span>
              </MathJaxContext>
            }
          />
          <ParamControl
            forceType={force.forceType}
            paramKey="alpha"
            value={force.otherParams.scope.endsWith("g") ? -1 : 1}
            onChange={(v) => onParamChange(`${force.forceType}_alpha`, v)}
            label={
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(\\gamma _0^a\\)`}</MathJax>
                </span>
              </MathJaxContext>
            }
          />
          <div style={{ marginBottom: "20px" }}></div>
          <Row
            wrap={false}
            align="middle"
            style={{ marginBottom: 2, width: "100%" }}>

            <Col flex="none" style={{ minWidth: 20, marginBottom: "10px" }}>
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(Id _{ij}^a\\)`}</MathJax>
                </span>
              </MathJaxContext>
            </Col>


            {true && (
              <Col flex="none" style={{ minWidth: 20, marginBottom: "10px", marginLeft: "5px" }}>
                <Select
                  style={{
                    marginLeft: 5,
                    textAlign: "center",
                    fontStyle: "italic",
                  }}
                  value={ParamDijMethod}
                  onChange={(val) => {
                    setParamDijMethod(val);
                    if (val === 4) {
                      setForceCardFlag(false);
                    } else {
                      setForceCardFlag(true);
                    }
                  }}
                >
                  <Select.Option value={0}>graph-theoretical distance</Select.Option>
                  <Select.Option value={1}>node degree distance</Select.Option>
                  <Select.Option value={2}>betweenness distance</Select.Option>
                  <Select.Option value={3}>page rank distance</Select.Option>
                  <Select.Option value={4}>constant value</Select.Option>
                </Select>
              </Col>
            )}

            <Col flex="none" style={{ minWidth: 20, marginBottom: "10px" }}>
              {ForceCardFlag ? (
                <i style={{ fontSize: "14px", marginLeft: "10px" }}>Power</i>
              ) : (
                null
              )}
              <InputNumber
                style={{ width: 50, marginLeft: "10px" }}
                // value={paramValues[item.key]}
                // onChange={(v) => handleParamChange(item.key, v ?? 0)}
                value={force.otherParams.scope.endsWith("g") ? -1 : 1}
                onChange={(v) => onParamChange(`${force.forceType}_beta`, v ?? 0)}
              />
            </Col>

          </Row>

          <Row wrap={false} align="middle" style={{ marginBottom: 0 }}>
            <Col flex="none" style={{ marginRight: 10, fontSize: "14px" }}>
              {/* {"Φₖ"} */}
              {
                <MathJaxContext>
                  <span>
                    <MathJax inline dynamic>{`\\(\\Phi _0^a\\)`}</MathJax>
                  </span>
                </MathJaxContext>
              }

              <Select
                style={{
                  marginLeft: "18px",
                  textAlign: "center",
                }}
                optionLabelProp="label"
                value={force.otherParams.scope}
              >
                <Select.Option value="V2-2" label={<MathJaxContext>
                  <span>
                    <MathJax inline dynamic>{`\\(V^2\\)`}</MathJax> <i>(all node pairs)</i>
                  </span>
                </MathJaxContext>}>
                  <i>V²</i>
                </Select.Option>
              </Select>
            </Col>
          </Row>
        </Card>
      );
    case "V2-Ered1-Ered2":
      return (
        <Card
          size="small"
          title=<MathJaxContext>
            <span>
              Parameters of Repulsive Force Acting in <MathJax inline dynamic>{`\\(\\Phi _0^r\\)`}</MathJax>
            </span>
          </MathJaxContext>
          style={{ background: "#fafafa", fontSize: 5, marginTop: 3 }}
        >
          <ParamControl
            forceType={force.forceType}
            paramKey="k"
            value={1}
            onChange={(v) => onParamChange(`${force.forceType}_k`, v)}
            label={
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(\\lambda _0^r\\)`}</MathJax>
                </span>
              </MathJaxContext>
            }
          />
          <ParamControl
            forceType={force.forceType}
            paramKey="alpha"
            value={force.otherParams.scope.endsWith("g") ? 1 : -1}
            onChange={(v) => onParamChange(`${force.forceType}_alpha`, v)}
            label={
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(\\gamma _0^r\\)`}</MathJax>
                </span>
              </MathJaxContext>
            }
          />
          <div style={{ marginBottom: "20px" }}></div>
          <Row
            wrap={false}
            align="middle"
            style={{ marginBottom: 2, width: "100%" }}>

            <Col flex="none" style={{ minWidth: 20, marginBottom: "10px" }}>
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(Id _{ij}^r\\)`}</MathJax>
                </span>
              </MathJaxContext>
            </Col>

            {true && (
              <Col flex="none" style={{ minWidth: 20, marginBottom: "10px", marginLeft: "5px" }}>
                <Select
                  style={{
                    marginLeft: 5,
                    textAlign: "center",
                    fontStyle: "italic",
                  }}
                  value={ParamDijMethod}
                  onChange={(val) => {
                    setParamDijMethod(val);
                    if (val === 4) {
                      setForceCardFlag(false);
                    } else {
                      setForceCardFlag(true);
                    }
                    // handleParamChange(item.key, paramValues.dijMethod);
                  }}
                >
                  <Select.Option value={0}>graph-theoretical distance</Select.Option>
                  <Select.Option value={1}>node degree distance</Select.Option>
                  <Select.Option value={2}>betweenness distance</Select.Option>
                  <Select.Option value={3}>page rank distance</Select.Option>
                  <Select.Option value={4}>constant value</Select.Option>
                </Select>
              </Col>
            )}

            <Col flex="none" style={{ minWidth: 20, marginBottom: "10px" }}>
              {ForceCardFlag ? (
                <i style={{ fontSize: "14px", marginLeft: "10px" }}>Power</i>
              ) : (
                null
              )}
              <InputNumber
                style={{ width: 50, marginLeft: "10px" }}
                // value={paramValues[item.key]}
                // onChange={(v) => handleParamChange(item.key, v ?? 0)}
                value={-1}
                onChange={(v) => onParamChange(`${force.forceType}_beta`, v ?? 0)}
              />
            </Col>

          </Row>

          <Row wrap={false} align="middle" style={{ marginBottom: 0 }}>
            <Col flex="none" style={{ marginRight: 10, fontSize: "14px" }}>
              {/* {"Φₖ"} */}
              {
                <MathJaxContext>
                  <span>
                    <MathJax inline dynamic>{`\\(\\Phi _0^r\\)`}</MathJax>
                  </span>
                </MathJaxContext>
              }

              <Select
                style={{
                  marginLeft: "18px",
                  textAlign: "center",
                }}
                optionLabelProp="label"
                value={force.otherParams.scope}
              >
                <Select.Option
                  value="V2-Ered1-Ered2"
                  label={
                    <MathJaxContext>
                      <span>
                        <MathJax inline dynamic>{`\\(V^2-E_{red1}-E_{red2}\\)`}</MathJax>
                      </span>
                    </MathJaxContext>

                  }
                >
                  <i>
                    V²-E<sub>red1</sub>-E<sub>red2</sub>
                  </i>
                </Select.Option>
              </Select>
            </Col>


          </Row>
        </Card>
      );
    case "V2-V2selected-a":
    case "V2-V2red-a":
    case "V2-V2blue-a":
    case "V2-V2purple-a":
    case "V2-V2yellow-a":
      return (
        <Card
          size="small"
          title=<MathJaxContext>
            <span>
              Parameters of Attractive Force Acting in <MathJax inline dynamic>{`\\(\\Phi _0^a\\)`}</MathJax>
            </span>
          </MathJaxContext>
          style={{ background: "#fafafa", fontSize: 5, marginTop: 3 }}
        >
          <ParamControl
            forceType={force.forceType}
            paramKey="k"
            value={1}
            onChange={(v) => onParamChange(`${force.forceType}_k`, v)}
            label={
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(\\lambda _0^a\\)`}</MathJax>
                </span>
              </MathJaxContext>
            }
          />
          <ParamControl
            forceType={force.forceType}
            paramKey="alpha"
            value={force.otherParams.scope.endsWith("g") ? -1 : 1}
            onChange={(v) => onParamChange(`${force.forceType}_alpha`, v)}
            label={
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(\\gamma _0^a\\)`}</MathJax>
                </span>
              </MathJaxContext>
            }
          />
          <div style={{ marginBottom: "20px" }}></div>
          <Row
            wrap={false}
            align="middle"
            style={{ marginBottom: 2, width: "100%" }}>

            <Col flex="none" style={{ minWidth: 20, marginBottom: "10px" }}>
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(Id _{ij}^a\\)`}</MathJax>
                </span>
              </MathJaxContext>
            </Col>

            {true && (
              <Col flex="none" style={{ minWidth: 20, marginBottom: "10px", marginLeft: "5px" }}>
                <Select
                  style={{
                    marginLeft: 5,
                    textAlign: "center",
                    fontStyle: "italic",
                  }}
                  value={ParamDijMethod}
                  onChange={(val) => {
                    setParamDijMethod(val);
                    if (val === 4) {
                      setForceCardFlag(false);
                    } else {
                      setForceCardFlag(true); 
                    }
                    // handleParamChange(item.key, paramValues.dijMethod);
                  }}
                >
                  <Select.Option value={0}>graph-theoretical distance</Select.Option>
                  <Select.Option value={1}>node degree distance</Select.Option>
                  <Select.Option value={2}>betweenness distance</Select.Option>
                  <Select.Option value={3}>page rank distance</Select.Option>
                  <Select.Option value={4}>constant value</Select.Option>
                </Select>
              </Col>
            )}

            <Col flex="none" style={{ minWidth: 20, marginBottom: "10px" }}>
              {ForceCardFlag ? (
                <i style={{ fontSize: "14px", marginLeft: "10px" }}>Power</i>
              ) : (
                null
              )}
              <InputNumber
                style={{ width: 50, marginLeft: "10px" }}
                value={force.otherParams.scope.endsWith("g") ? -1 : 1}
                onChange={(v) => onParamChange(`${force.forceType}_beta`, v ?? 0)}
              />
            </Col>

          </Row>
          <Row wrap={false} align="middle" style={{ marginBottom: 0 }}>
            <Col flex="none" style={{ marginRight: 10, fontSize: "14px" }}>
              {/* {"Φₖ"} */}
              {
                <MathJaxContext>
                  <span>
                    <MathJax inline dynamic>{`\\(\\Phi _0^a\\)`}</MathJax>
                  </span>
                </MathJaxContext>
              }

              <Select
                style={{
                  marginLeft: "18px",
                  textAlign: "center",
                }}
                optionLabelProp="label"
                value={force.otherParams.scope}
              >
                <Select.Option
                  value="V2-V2selected-a"
                  label={
                    <MathJaxContext>
                      <span>
                        <MathJax inline dynamic>{`\\(V^2-V_{selected}^2\\)`}</MathJax>
                      </span>
                    </MathJaxContext>
                  }
                >
                  <i>
                    V² - V²<sub>selected</sub>
                  </i>
                </Select.Option>

                <Select.Option
                  value="V2-V2red-a"
                  label={
                    <MathJaxContext>
                      <span>
                        <MathJax inline dynamic>{`\\(V^2-V_{red}^2\\)`}</MathJax>
                      </span>
                    </MathJaxContext>
                  }
                >
                  <i>
                    V² - V²<sub>red</sub>
                  </i>
                </Select.Option>

                <Select.Option
                  value="V2-V2blue-a"
                  label={
                    <MathJaxContext>
                      <span>
                        <MathJax inline dynamic>{`\\(V^2-V_{blue}^2\\)`}</MathJax>
                      </span>
                    </MathJaxContext>
                  }
                >
                  <i>
                    V² - V²<sub>blue</sub>
                  </i>
                </Select.Option>

                <Select.Option
                  value="V2-V2purple-a"
                  label={
                    <MathJaxContext>
                      <span>
                        <MathJax inline dynamic>{`\\(V^2-V_{purple}^2\\)`}</MathJax>
                      </span>
                    </MathJaxContext>
                  }
                >
                  <i>
                    V² - V²<sub>purple</sub>
                  </i>
                </Select.Option>

                <Select.Option
                  value="V2-V2yellow-a"
                  label={
                    <MathJaxContext>
                      <span>
                        <MathJax inline dynamic>{`\\(V^2-V_{yellow}^2\\)`}</MathJax>
                      </span>
                    </MathJaxContext>
                  }
                >
                  <i>
                    V² - V²<sub>yellow</sub>
                  </i>
                </Select.Option>
              </Select>
            </Col>
          </Row>
        </Card>
      );
    case "V2-V2selected-r":
    case "V2-V2red-r":
    case "V2-V2blue-r":
    case "V2-V2purple-r":
    case "V2-V2yellow-r":
      // useEffect(() => {
      //   setForceCardFlag(false);
      // }, []);
      return (
        <Card
          size="small"
          title=<MathJaxContext>
            <span>
              Parameters of Repulsive Force Acting in <MathJax inline dynamic>{`\\(\\Phi _0^r\\)`}</MathJax>
            </span>
          </MathJaxContext>
          style={{ background: "#fafafa", fontSize: 5, marginTop: 3 }}
        >
          <ParamControl
            forceType={force.forceType}
            paramKey="k"
            value={1}
            onChange={(v) => onParamChange(`${force.forceType}_k`, v)}
            label={
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(\\lambda _0^r\\)`}</MathJax>
                </span>
              </MathJaxContext>
            }
          />
          <ParamControl
            forceType={force.forceType}
            paramKey="alpha"
            value={-1}
            onChange={(v) => onParamChange(`${force.forceType}_alpha`, v)}
            label={
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(\\gamma _0^r\\)`}</MathJax>
                </span>
              </MathJaxContext>
            }
          />
          <div style={{ marginBottom: "20px" }}></div>

          <Row
            wrap={false}
            align="middle"
            style={{ marginBottom: 2, width: "100%" }}>

            <Col flex="none" style={{ minWidth: 20, marginBottom: "10px" }}>
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(Id _{ij}^r\\)`}</MathJax>
                </span>
              </MathJaxContext>
            </Col>

            {true && (
              <Col flex="none" style={{ minWidth: 20, marginBottom: "10px", marginLeft: "5px" }}>
                <Select
                  style={{
                    marginLeft: 5,
                    textAlign: "center",
                    fontStyle: "italic",
                  }}
                  value={ParamDijMethod}
                  onChange={(val) => {
                    setParamDijMethod(val);
                    if (val === 4) {
                      setForceCardFlag(false);
                    } else {
                      setForceCardFlag(true); 
                    }
                    // handleParamChange(item.key, paramValues.dijMethod);
                  }}
                >
                  <Select.Option value={0}>graph-theoretical distance</Select.Option>
                  <Select.Option value={1}>node degree distance</Select.Option>
                  <Select.Option value={2}>betweenness distance</Select.Option>
                  <Select.Option value={3}>page rank distance</Select.Option>
                  <Select.Option value={4}>constant value</Select.Option>
                </Select>
              </Col>
            )}

            <Col flex="none" style={{ minWidth: 20, marginBottom: "10px" }}>
              {ForceCardFlag ? (
                <i style={{ fontSize: "14px", marginLeft: "10px" }}>Power</i>
              ) : (
                null
              )}
              <InputNumber
                style={{ width: 50, marginLeft: "10px" }}
                value={1}
                onChange={(v) => onParamChange(`${force.forceType}_beta`, v ?? 0)}
              />
            </Col>

          </Row>

          <Row wrap={false} align="middle" style={{ marginBottom: 0 }}>
            <Col flex="none" style={{ marginRight: 10, fontSize: "14px" }}>
              {/* {"Φₖ"} */}
              {
                <MathJaxContext>
                  <span>
                    <MathJax inline dynamic>{`\\(\\Phi _0^r\\)`}</MathJax>
                  </span>
                </MathJaxContext>
              }

              <Select
                style={{
                  marginLeft: "18px",
                  textAlign: "center",
                }}
                optionLabelProp="label"
                value={force.otherParams.scope}
              >
                <Select.Option
                  value="V2-V2selected-r"
                  label={
                    <MathJaxContext>
                      <span>
                        <MathJax inline dynamic>{`\\(V^2-V_{selected}^2\\)`}</MathJax>
                      </span>
                    </MathJaxContext>
                  }
                >
                  <i>
                    V² - V²<sub>selected</sub>
                  </i>
                </Select.Option>

                <Select.Option
                  value="V2-V2red-r"
                  label={
                    <MathJaxContext>
                      <span>
                        <MathJax inline dynamic>{`\\(V^2-V_{red}^2\\)`}</MathJax>
                      </span>
                    </MathJaxContext>
                  }
                >
                  <i>
                    V² - V²<sub>red</sub>
                  </i>
                </Select.Option>

                <Select.Option
                  value="V2-V2blue-r"
                  label={
                    <MathJaxContext>
                      <span>
                        <MathJax inline dynamic>{`\\(V^2-V_{blue}^2\\)`}</MathJax>
                      </span>
                    </MathJaxContext>
                  }
                >
                  <i>
                    V² - V²<sub>blue</sub>
                  </i>
                </Select.Option>

                <Select.Option
                  value="V2-V2purple-r"
                  label={
                    <MathJaxContext>
                      <span>
                        <MathJax inline dynamic>{`\\(V^2-V_{purple}^2\\)`}</MathJax>
                      </span>
                    </MathJaxContext>
                  }
                >
                  <i>
                    V² - V²<sub>purple</sub>
                  </i>
                </Select.Option>

                <Select.Option
                  value="V2-V2yellow-r"
                  label={
                    <MathJaxContext>
                      <span>
                        <MathJax inline dynamic>{`\\(V^2-V_{yellow}^2\\)`}</MathJax>
                      </span>
                    </MathJaxContext>
                  }
                >
                  <i>
                    V² - V²<sub>yellow</sub>
                  </i>
                </Select.Option>
              </Select>
            </Col>
          </Row>
        </Card>
      );
    case "V2-Ered-link-orange":
      return (
        <Card
          size="small"
          title=<MathJaxContext>
            <span>
              Parameters of Attractive Force Acting in <MathJax inline dynamic>{`\\(\\Phi _0^a\\)`}</MathJax>
            </span>
          </MathJaxContext>
          style={{ background: "#fafafa", fontSize: 5, marginTop: 3 }}
        >
          <ParamControl
            forceType={force.forceType}
            paramKey="k"
            value={1}
            onChange={(v) => onParamChange(`${force.forceType}_k`, v)}
            label={
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(\\lambda _0^a\\)`}</MathJax>
                </span>
              </MathJaxContext>
            }
          />
          <ParamControl
            forceType={force.forceType}
            paramKey="alpha"
            value={force.otherParams.scope.endsWith("g") ? -1 : 1}
            onChange={(v) => onParamChange(`${force.forceType}_alpha`, v)}
            label={
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(\\gamma _0^a\\)`}</MathJax>
                </span>
              </MathJaxContext>
            }
          />
          <div style={{ marginBottom: "20px" }}></div>
          <Row
            wrap={false}
            align="middle"
            style={{ marginBottom: 2, width: "100%" }}>

            <Col flex="none" style={{ minWidth: 20, marginBottom: "10px" }}>
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(Id _{ij}^a\\)`}</MathJax>
                </span>
              </MathJaxContext>
            </Col>

            {true && (
              <Col flex="none" style={{ minWidth: 20, marginBottom: "10px", marginLeft: "5px" }}>
                <Select
                  style={{
                    marginLeft: 5,
                    textAlign: "center",
                    fontStyle: "italic",
                  }}
                  value={ParamDijMethod}
                  onChange={(val) => {
                    setParamDijMethod(val);
                    if (val === 4) {
                      setForceCardFlag(false);
                    } else {
                      setForceCardFlag(true);
                    }
                    // handleParamChange(item.key, paramValues.dijMethod);
                  }}
                >
                  <Select.Option value={0}>graph-theoretical distance</Select.Option>
                  <Select.Option value={1}>node degree distance</Select.Option>
                  <Select.Option value={2}>betweenness distance</Select.Option>
                  <Select.Option value={3}>page rank distance</Select.Option>
                  <Select.Option value={4}>constant value</Select.Option>
                </Select>
              </Col>
            )}

            <Col flex="none" style={{ minWidth: 20, marginBottom: "10px" }}>
              {ForceCardFlag ? (
                <i style={{ fontSize: "14px", marginLeft: "10px" }}>Power</i>
              ) : (
                null
              )}
              <InputNumber
                style={{ width: 50, marginLeft: "10px" }}
                value={force.otherParams.scope.endsWith("g") ? -1 : 1}
                onChange={(v) => onParamChange(`${force.forceType}_beta`, v ?? 0)}
              />
            </Col>

          </Row>
          <Row wrap={false} align="middle" style={{ marginBottom: 0 }}>
            <Col flex="none" style={{ marginRight: 10, fontSize: "14px" }}>
              {/* {"Φₖ"} */}
              {
                <MathJaxContext>
                  <span>
                    <MathJax inline dynamic>{`\\(\\Phi _0^a\\)`}</MathJax>
                  </span>
                </MathJaxContext>
              }

              <Select
                style={{
                  marginLeft: "18px",
                  textAlign: "center",
                }}
                optionLabelProp="label"
                value={force.otherParams.scope}
              >
                <Select.Option
                  value="V2-Ered-link-orange"
                  label={
                    <MathJaxContext>
                      <span>
                        <MathJax inline dynamic>{`\\(V^2-E_{red-link-orange}\\)`}</MathJax>
                      </span>
                    </MathJaxContext>
                  }
                >
                  <i>
                    V² - E<sub>red-link-orange</sub>
                  </i>
                </Select.Option>
              </Select>
            </Col>
          </Row>
        </Card>
      );
    case "V2-V2gray-to-color-Ecolor":
      return (
        <Card
          size="small"
          title=<MathJaxContext>
            <span>
              Parameters of Repulsive Force Acting in <MathJax inline dynamic>{`\\(\\Phi _0^r\\)`}</MathJax>
            </span>
          </MathJaxContext>
          style={{ background: "#fafafa", fontSize: 5, marginTop: 3 }}
        >
          <ParamControl
            forceType={force.forceType}
            paramKey="k"
            value={1}
            onChange={(v) => onParamChange(`${force.forceType}_k`, v)}
            label={
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(\\lambda _0^r\\)`}</MathJax>
                </span>
              </MathJaxContext>
            }
          />
          <ParamControl
            forceType={force.forceType}
            paramKey="alpha"
            value={force.otherParams.scope.endsWith("g") ? 1 : -1}
            onChange={(v) => onParamChange(`${force.forceType}_alpha`, v)}
            label={
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(\\gamma _0^r\\)`}</MathJax>
                </span>
              </MathJaxContext>
            }
          />
          <div style={{ marginBottom: "20px" }}></div>
          <Row
            wrap={false}
            align="middle"
            style={{ marginBottom: 2, width: "100%" }}>

            <Col flex="none" style={{ minWidth: 20, marginBottom: "10px" }}>
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(Id _{ij}^r\\)`}</MathJax>
                </span>
              </MathJaxContext>
            </Col>
            {true && (
              <Col flex="none" style={{ minWidth: 20, marginBottom: "10px", marginLeft: "5px" }}>
                <Select
                  style={{
                    marginLeft: 5,
                    textAlign: "center",
                    fontStyle: "italic",
                  }}
                  value={ParamDijMethod}
                  onChange={(val) => {
                    setParamDijMethod(val);
                    // handleParamChange(item.key, paramValues.dijMethod);
                  }}
                >
                  <Select.Option value={0}>graph-theoretical distance</Select.Option>
                  <Select.Option value={1}>node degree distance</Select.Option>
                  <Select.Option value={2}>betweenness distance</Select.Option>
                  <Select.Option value={3}>page rank distance</Select.Option>
                  <Select.Option value={4}>constant value</Select.Option>
                </Select>
              </Col>
            )}

            <Col flex="none" style={{ minWidth: 20, marginBottom: "10px" }}>
              {ForceCardFlag ? (
                <i style={{ fontSize: "14px", marginLeft: "10px" }}>Power</i>
              ) : (
                null
              )}
              <InputNumber
                style={{ width: 50, marginLeft: "10px" }}
                value={-1}
                onChange={(v) => onParamChange(`${force.forceType}_beta`, v ?? 0)}
              />
            </Col>

          </Row>

          <Row wrap={false} align="middle" style={{ marginBottom: 0 }}>
            <Col flex="none" style={{ marginRight: 10, fontSize: "14px" }}>
              {/* {"Φₖ"} */}
              {
                <MathJaxContext>
                  <span>
                    <MathJax inline dynamic>{`\\(\\Phi _0^r\\)`}</MathJax>
                  </span>
                </MathJaxContext>
              }

              <Select
                style={{
                  marginLeft: "18px",
                  textAlign: "center",
                }}
                optionLabelProp="label"
                value={force.otherParams.scope}
              >
                <Select.Option
                  value="V2-V2gray-to-color-Ecolor"
                  label={
                    <MathJaxContext>
                      <span>
                        <MathJax inline dynamic>{`\\(V^2-V_{gray-to-color}^2-E_{color}\\)`}</MathJax>
                      </span>
                    </MathJaxContext>
                  }
                >
                  <i>
                    V² - V²<sub>gray-to-color</sub> - E<sub>color</sub>
                  </i>
                </Select.Option>
              </Select>
            </Col>

          </Row>
        </Card>
      );
    case "E key":
      return (
        <Card
          size="small"
          title=<MathJaxContext>
            <span>
              Parameters of Attractive Force Acting in <MathJax inline dynamic>{`\\(\\Phi _1^a\\)`}</MathJax>
            </span>
          </MathJaxContext>
          style={{ background: "#fafafa", fontSize: 5, marginTop: 3 }}
        >
          <ParamControl
            forceType={force.forceType}
            paramKey="k"
            value={params[`${force.forceType}_k`]}
            onChange={(v) => onParamChange(`${force.forceType}_k`, v)}
            label={
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(\\lambda _1^a\\)`}</MathJax>
                </span>
              </MathJaxContext>
            }
          />
          <ParamControl
            forceType={force.forceType}
            paramKey="alpha"
            value={params[`${force.forceType}_alpha`]}
            onChange={(v) => onParamChange(`${force.forceType}_alpha`, v)}
            label={
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(\\gamma _1^a\\)`}</MathJax>
                </span>
              </MathJaxContext>
            }
          />
          <div style={{ marginBottom: "20px" }}></div>
          <Row
            wrap={false}
            align="middle"
            style={{ marginBottom: 2, width: "100%" }}>

            <Col flex="none" style={{ minWidth: 20, marginBottom: "10px" }}>
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(Id _{ij}^a\\)`}</MathJax>
                </span>
              </MathJaxContext>
            </Col>


            {true && (
              <Col flex="none" style={{ minWidth: 20, marginBottom: "10px", marginLeft: "5px" }}>
                <Select
                  style={{
                    marginLeft: 5,
                    textAlign: "center",
                    fontStyle: "italic",
                  }}
                  value={ParamDijMethod}
                  onChange={(val) => {
                    setParamDijMethod(val);
                    if (val === 4) {
                      setForceCardFlag(false);
                    } else {
                      setForceCardFlag(true);
                    }
                    // handleParamChange(item.key, paramValues.dijMethod);
                  }}
                >
                  <Select.Option value={0}>graph-theoretical distance</Select.Option>
                  <Select.Option value={1}>node degree distance</Select.Option>
                  <Select.Option value={2}>betweenness distance</Select.Option>
                  <Select.Option value={3}>page rank distance</Select.Option>
                  <Select.Option value={4}>constant value</Select.Option>
                </Select>
              </Col>
            )}

            <Col flex="none" style={{ minWidth: 20, marginBottom: "10px" }}>
              {ForceCardFlag ? (
                <i style={{ fontSize: "14px", marginLeft: "10px" }}>Power</i>
              ) : (
                null
              )}
              <InputNumber
                style={{ width: 50, marginLeft: "10px" }}
                // value={paramValues[item.key]}
                // onChange={(v) => handleParamChange(item.key, v ?? 0)}
                value={1}
                onChange={(v) => onParamChange(`${force.forceType}_beta`, v ?? 0)}
              />
            </Col>

          </Row>

          <Row wrap={false} align="middle" style={{ marginBottom: 0 }}>
            <Col flex="none" style={{ marginRight: 10, fontSize: "14px" }}>
              {/* {"Φₖ"} */}
              {
                <MathJaxContext>
                  <span>
                    <MathJax inline dynamic>{`\\(\\Phi _1^a\\)`}</MathJax>
                  </span>
                </MathJaxContext>
              }

              <Select
                style={{
                  marginLeft: "18px",
                  textAlign: "center",
                }}
                optionLabelProp="label"
                value="E key"
              >
                <Select.Option
                  value="E key"
                  label={
                    <MathJaxContext>
                      <span>
                        <MathJax inline dynamic>{`\\(E_{key}\\)`}</MathJax>
                      </span>
                    </MathJaxContext>
                  }
                >
                  <i>
                    E<sub>key</sub>
                  </i>
                </Select.Option>
              </Select>
            </Col>

          </Row>
        </Card>
      );
    case "E red1":
      return (
        <Card
          size="small"
          title=<MathJaxContext>
            <span>
              Parameters of Repulsive Force Acting in <MathJax inline dynamic>{`\\(\\Phi _1^r\\)`}</MathJax>
            </span>
          </MathJaxContext>
          style={{ background: "#fafafa", fontSize: 5, marginTop: 3 }}
        >
          <ParamControl
            forceType={force.forceType}
            paramKey="k"
            value={params[`${force.forceType}_k`]}
            onChange={(v) => onParamChange(`${force.forceType}_k`, v)}
            label={
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(\\lambda _1^r\\)`}</MathJax>
                </span>
              </MathJaxContext>
            }
          />
          <ParamControl
            forceType={force.forceType}
            paramKey="alpha"
            value={params[`${force.forceType}_alpha`]}
            onChange={(v) => onParamChange(`${force.forceType}_alpha`, v)}
            label={
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(\\gamma _1^r\\)`}</MathJax>
                </span>
              </MathJaxContext>
            }
          />
          <div style={{ marginBottom: "20px" }}></div>
          <Row
            wrap={false}
            align="middle"
            style={{ marginBottom: 2, width: "100%" }}>

            <Col flex="none" style={{ minWidth: 20, marginBottom: "10px" }}>
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(Id _{ij}^r\\)`}</MathJax>
                </span>
              </MathJaxContext>
            </Col>

            {true && (
              <Col flex="none" style={{ minWidth: 20, marginBottom: "10px", marginLeft: "5px" }}>
                <Select
                  style={{
                    marginLeft: 5,
                    textAlign: "center",
                    fontStyle: "italic",
                  }}
                  value={ParamDijMethod}
                  onChange={(val) => {
                    setParamDijMethod(val);
                    if (val === 4) {
                      setForceCardFlag(false);
                    } else {
                      setForceCardFlag(true);
                    }
                    // handleParamChange(item.key, paramValues.dijMethod);
                  }}
                >
                  <Select.Option value={0}>graph-theoretical distance</Select.Option>
                  <Select.Option value={1}>node degree distance</Select.Option>
                  <Select.Option value={2}>betweenness distance</Select.Option>
                  <Select.Option value={3}>page rank distance</Select.Option>
                  <Select.Option value={4}>constant value</Select.Option>
                </Select>
              </Col>
            )}

            <Col flex="none" style={{ minWidth: 20, marginBottom: "10px" }}>
              {ForceCardFlag ? (
                <i style={{ fontSize: "14px", marginLeft: "10px" }}>Power</i>
              ) : (
                null
              )}
              <InputNumber
                style={{ width: 50, marginLeft: "10px" }}
                value={params[`${force.forceType}_beta`]}
                onChange={(v) => onParamChange(`${force.forceType}_beta`, v ?? 0)}
              />
            </Col>

          </Row>

          <Row wrap={false} align="middle" style={{ marginBottom: 0 }}>
            <Col flex="none" style={{ marginRight: 10, fontSize: "14px" }}>
              {/* {"Φₖ"} */}
              {
                <MathJaxContext>
                  <span>
                    <MathJax inline dynamic>{`\\(\\Phi _1^r\\)`}</MathJax>
                  </span>
                </MathJaxContext>
              }

              <Select
                style={{
                  marginLeft: "18px",
                  textAlign: "center",
                }}
                optionLabelProp="label"
                value="E red1"
              >
                <Select.Option
                  value="E red1"
                  label={
                    <MathJaxContext>
                      <span>
                        <MathJax inline dynamic>{`\\(E _{red1}\\)`}</MathJax>
                      </span>
                    </MathJaxContext>
                  }
                >
                  <i>
                    E<sub>red1</sub>
                  </i>
                </Select.Option>
              </Select>
            </Col>


          </Row>
        </Card>
      );
    case "E red2":
      return (
        <Card
          size="small"
          title=<MathJaxContext>
            <span>
              Parameters of Repulsive Force Acting in <MathJax inline dynamic>{`\\(\\Phi _2^r\\)`}</MathJax>
            </span>
          </MathJaxContext>
          style={{ background: "#fafafa", fontSize: 5, marginTop: 3 }}
        >
          <ParamControl
            forceType={force.forceType}
            paramKey="k"
            value={params[`${force.forceType}_k`]}
            onChange={(v) => onParamChange(`${force.forceType}_k`, v)}
            label={
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(\\lambda _2^r\\)`}</MathJax>
                </span>
              </MathJaxContext>
            }
          />
          <ParamControl
            forceType={force.forceType}
            paramKey="alpha"
            value={params[`${force.forceType}_alpha`]}
            onChange={(v) => onParamChange(`${force.forceType}_alpha`, v)}
            label={
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(\\gamma _2^r\\)`}</MathJax>
                </span>
              </MathJaxContext>
            }
          />
          <div style={{ marginBottom: "20px" }}></div>
          <Row
            wrap={false}
            align="middle"
            style={{ marginBottom: 2, width: "100%" }}>

            <Col flex="none" style={{ minWidth: 20, marginBottom: "10px" }}>
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(Id _{ij}^r\\)`}</MathJax>
                </span>
              </MathJaxContext>
            </Col>
          
            {true && (
              <Col flex="none" style={{ minWidth: 20, marginBottom: "10px" }}>
                <Select
                  style={{
                    marginLeft: 5,
                    textAlign: "center",
                    fontStyle: "italic",
                  }}
                  value={ParamDijMethod}
                  onChange={(val) => {
                    setParamDijMethod(val);
                    if (val === 4) {
                      setForceCardFlag(false);
                    } else {
                      setForceCardFlag(true); 
                    }
                    // handleParamChange(item.key, paramValues.dijMethod);
                  }}
                >
                  <Select.Option value={0}>graph-theoretical distance</Select.Option>
                  <Select.Option value={1}>node degree distance</Select.Option>
                  <Select.Option value={2}>betweenness distance</Select.Option>
                  <Select.Option value={3}>page rank distance</Select.Option>
                  <Select.Option value={4}>constant value</Select.Option>
                </Select>
              </Col>
            )}

            <Col flex="none" style={{ minWidth: 20, marginBottom: "10px" }}>
              {ForceCardFlag ? (
                <i style={{ fontSize: "14px", marginLeft: "10px" }}>Power</i>
              ) : (
                null
              )}
              <InputNumber
                style={{ width: 50, marginLeft: "10px" }}
                // value={paramValues[item.key]}
                // onChange={(v) => handleParamChange(item.key, v ?? 0)}
                value={params[`${force.forceType}_beta`]}
                onChange={(v) => onParamChange(`${force.forceType}_beta`, v ?? 0)}
              />
            </Col>

          </Row>

          <Row wrap={false} align="middle" style={{ marginBottom: 0 }}>
            <Col flex="none" style={{ marginRight: 10, fontSize: "14px" }}>
              {/* {"Φₖ"} */}
              {
                <MathJaxContext>
                  <span>
                    <MathJax inline dynamic>{`\\(\\Phi _2^r\\)`}</MathJax>
                  </span>
                </MathJaxContext>
              }

              <Select
                style={{
                  marginLeft: "18px",
                  textAlign: "center",
                }}
                optionLabelProp="label"
                value="E red2"
              >
                <Select.Option
                  value="E red2"
                  label={
                    <MathJaxContext>
                      <span>
                        <MathJax inline dynamic>{`\\(E _{red2}\\)`}</MathJax>
                      </span>
                    </MathJaxContext>
                  }
                >
                  <i>
                    E<sub>red2</sub>
                  </i>
                </Select.Option>
              </Select>
            </Col>
          </Row>
        </Card>
      );
    case "V gray-to-color":
      return (
        <Card
          size="small"
          title=
          <MathJaxContext>
            <span>
              Parameters of Repulsive Force Acting in <MathJax inline dynamic>{`\\(\\Phi _1^r\\)`}</MathJax>
            </span>
          </MathJaxContext>
          style={{ background: "#fafafa", fontSize: 5, marginTop: 3 }}
        >
          <ParamControl
            forceType={force.forceType}
            paramKey="k"
            value={params[`${force.forceType}_k`]}
            onChange={(v) => onParamChange(`${force.forceType}_k`, v)}
            label={
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(\\lambda _1^r\\)`}</MathJax>
                </span>
              </MathJaxContext>
            }
          />
          <ParamControl
            forceType={force.forceType}
            paramKey="alpha"
            value={params[`${force.forceType}_alpha`]}
            onChange={(v) => onParamChange(`${force.forceType}_alpha`, v)}
            label={
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(\\gamma _1^r\\)`}</MathJax>
                </span>
              </MathJaxContext>
            }
          />
          <div style={{ marginBottom: "20px" }}></div>
          <Row
            wrap={false}
            align="middle"
            style={{ marginBottom: 2, width: "100%" }}>

            <Col flex="none" style={{ minWidth: 20, marginBottom: "10px" }}>
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(Id _{ij}^r\\)`}</MathJax>
                </span>
              </MathJaxContext>
            </Col>

            {true && (
              <Col flex="none" style={{ minWidth: 20, marginBottom: "10px", marginLeft: "5px" }}>
                <Select
                  style={{
                    marginLeft: 5,
                    textAlign: "center",
                    fontStyle: "italic",
                  }}
                  value={ParamDijMethod}
                  onChange={(val) => {
                    setParamDijMethod(val);
                    // handleParamChange(item.key, paramValues.dijMethod);
                  }}
                >
                  <Select.Option value={0}>graph-theoretical distance</Select.Option>
                  <Select.Option value={1}>node degree distance</Select.Option>
                  <Select.Option value={2}>betweenness distance</Select.Option>
                  <Select.Option value={3}>page rank distance</Select.Option>
                  <Select.Option value={4}>constant value</Select.Option>
                </Select>
              </Col>
            )}

            <Col flex="none" style={{ minWidth: 20, marginBottom: "10px" }}>
              {ForceCardFlag ? (
                <i style={{ fontSize: "14px", marginLeft: "10px" }}>Power</i>
              ) : (
                null
              )}
              <InputNumber
                style={{ width: 50, marginLeft: "10px" }}
                value={params[`${force.forceType}_beta`]}
                onChange={(v) => onParamChange(`${force.forceType}_beta`, v ?? 0)}
              />
            </Col>

          </Row>


          <Row wrap={false} align="middle" style={{ marginBottom: 0 }}>
            <Col flex="none" style={{ marginRight: 10, fontSize: "14px" }}>
              {/* {"Φₖ"} */}
              {
                <MathJaxContext>
                  <span>
                    <MathJax inline dynamic>{`\\(\\Phi _1^r\\)`}</MathJax>
                  </span>
                </MathJaxContext>
              }

              <Select
                style={{
                  marginLeft: "18px",
                  textAlign: "center",
                }}
                optionLabelProp="label"
                value="V gray-to-color"
              >
                <Select.Option
                  value="V gray-to-color"
                  label={
                    <MathJaxContext>
                      <span>
                        <MathJax inline dynamic>{`\\(V_{gray-to-color}^2\\)`}</MathJax>
                      </span>
                    </MathJaxContext>
                  }
                >
                  <i>
                    V²<sub>gray-to-color</sub>
                  </i>
                </Select.Option>
              </Select>
            </Col>
          </Row>
        </Card>
      );
    case "E color":
      return (
        <Card
          size="small"
          title=
          <MathJaxContext>
            <span>
              Parameters of Repulsive Force Acting in <MathJax inline dynamic>{`\\(\\Phi _2^r\\)`}</MathJax>
            </span>
          </MathJaxContext>
          style={{ background: "#fafafa", fontSize: 5, marginTop: 3 }}
        >
          <ParamControl
            forceType={force.forceType}
            paramKey="k"
            value={params[`${force.forceType}_k`]}
            onChange={(v) => onParamChange(`${force.forceType}_k`, v)}
            label={
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(\\lambda _2^r\\)`}</MathJax>
                </span>
              </MathJaxContext>
            }
          />
          <ParamControl
            forceType={force.forceType}
            paramKey="alpha"
            value={params[`${force.forceType}_alpha`]}
            onChange={(v) => onParamChange(`${force.forceType}_alpha`, v)}
            label={
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(\\gamma _2^r\\)`}</MathJax>
                </span>
              </MathJaxContext>
            }
          />
          <div style={{ marginBottom: "20px" }}></div>
          <Row
            wrap={false}
            align="middle"
            style={{ marginBottom: 2, width: "100%" }}>

            <Col flex="none" style={{ minWidth: 20, marginBottom: "10px" }}>
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(Id _{ij}^r\\)`}</MathJax>
                </span>
              </MathJaxContext>
            </Col>
            {true && (
              <Col flex="none" style={{ minWidth: 20, marginBottom: "10px", marginLeft: "5px" }}>
                <Select
                  style={{
                    marginLeft: 5,
                    textAlign: "center",
                    fontStyle: "italic",
                  }}
                  value={ParamDijMethod}
                  onChange={(val) => {
                    setParamDijMethod(val);
                    if (val === 4) {
                      setForceCardFlag(false);
                    } else {
                      setForceCardFlag(true); 
                    }
                    // handleParamChange(item.key, paramValues.dijMethod);
                  }}
                >
                  <Select.Option value={0}>graph-theoretical distance</Select.Option>
                  <Select.Option value={1}>node degree distance</Select.Option>
                  <Select.Option value={2}>betweenness distance</Select.Option>
                  <Select.Option value={3}>page rank distance</Select.Option>
                  <Select.Option value={4}>constant value</Select.Option>
                </Select>
              </Col>
            )}

            <Col flex="none" style={{ minWidth: 20, marginBottom: "10px" }}>
              {ForceCardFlag ? (
                <i style={{ fontSize: "14px", marginLeft: "10px" }}>Power</i>
              ) : (
                null
              )}
              <InputNumber
                style={{ width: 50, marginLeft: "10px" }}
                value={params[`${force.forceType}_beta`]}
                onChange={(v) => onParamChange(`${force.forceType}_beta`, v ?? 0)}
              />
            </Col>

          </Row>

          <Row wrap={false} align="middle" style={{ marginBottom: 0 }}>
            <Col flex="none" style={{ marginRight: 10, fontSize: "14px" }}>
              {/* {"Φₖ"} */}
              {
                <MathJaxContext>
                  <span>
                    <MathJax inline dynamic>{`\\(\\Phi _2^r\\)`}</MathJax>
                  </span>
                </MathJaxContext>
              }

              <Select
                style={{
                  marginLeft: "18px",
                  textAlign: "center",
                }}
                optionLabelProp="label"
                value="E color"
              >
                <Select.Option
                  value="E color"
                  label={
                    <MathJaxContext>
                      <span>
                        <MathJax inline dynamic>{`\\(E _{color}\\)`}</MathJax>
                      </span>
                    </MathJaxContext>
                  }
                >
                  <i>
                    E<sub>color</sub>
                  </i>
                </Select.Option>
              </Select>
            </Col>
          </Row>
        </Card>
      );
    case "E red-link-orange":
      return (
        <Card
          size="small"
          title=
          <MathJaxContext>
            <span>
              Parameters of Attractive Force Acting in <MathJax inline dynamic>{`\\(\\Phi _1^a\\)`}</MathJax>
            </span>
          </MathJaxContext>
          style={{ background: "#fafafa", fontSize: 5, marginTop: 3 }}
        >
          <ParamControl
            forceType={force.forceType}
            paramKey="k"
            value={params[`${force.forceType}_k`]}
            onChange={(v) => onParamChange(`${force.forceType}_k`, v)}
            label={
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(\\lambda _1^a\\)`}</MathJax>
                </span>
              </MathJaxContext>
            }
          />
          <ParamControl
            forceType={force.forceType}
            paramKey="alpha"
            value={params[`${force.forceType}_alpha`]}
            onChange={(v) => onParamChange(`${force.forceType}_alpha`, v)}
            label={
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(\\gamma _1^a\\)`}</MathJax>
                </span>
              </MathJaxContext>
            }
          />
          <div style={{ marginBottom: "20px" }}></div>
          <Row
            wrap={false}
            align="middle"
            style={{ marginBottom: 2, width: "100%" }}>

            <Col flex="none" style={{ minWidth: 20, marginBottom: "10px" }}>
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(Id _{ij}^a\\)`}</MathJax>
                </span>
              </MathJaxContext>
            </Col>
            {true && (
              <Col flex="none" style={{ minWidth: 20, marginBottom: "10px", marginLeft: "5px" }}>
                <Select
                  style={{
                    marginLeft: 5,
                    textAlign: "center",
                    fontStyle: "italic",
                  }}
                  value={ParamDijMethod}
                  onChange={(val) => {
                    setParamDijMethod(val);
                    if (val === 4) {
                      setForceCardFlag(false);
                    } else {
                      setForceCardFlag(true); 
                    }
                    // handleParamChange(item.key, paramValues.dijMethod);
                  }}
                >
                  <Select.Option value={0}>graph-theoretical distance</Select.Option>
                  <Select.Option value={1}>node degree distance</Select.Option>
                  <Select.Option value={2}>betweenness distance</Select.Option>
                  <Select.Option value={3}>page rank distance</Select.Option>
                  <Select.Option value={4}>constant value</Select.Option>
                </Select>
              </Col>
            )}

            <Col flex="none" style={{ minWidth: 20, marginBottom: "10px" }}>
              {ForceCardFlag ? (
                <i style={{ fontSize: "14px", marginLeft: "10px" }}>Power</i>
              ) : (
                null
              )}
              <InputNumber
                style={{ width: 50, marginLeft: "10px" }}
                value={params[`${force.forceType}_beta`]}
                onChange={(v) => onParamChange(`${force.forceType}_beta`, v ?? 0)}
              />
            </Col>

          </Row>
          <Row wrap={false} align="middle" style={{ marginBottom: 0 }}>
            <Col flex="none" style={{ marginRight: 10, fontSize: "14px" }}>
              {/* {"Φₖ"} */}
              {
                <MathJaxContext>
                  <span>
                    <MathJax inline dynamic>{`\\(\\Phi _1^a\\)`}</MathJax>
                  </span>
                </MathJaxContext>
              }

              <Select
                style={{
                  marginLeft: "18px",
                  textAlign: "center",
                }}
                optionLabelProp="label"
                value="E red-link-orange"
              >
                <Select.Option
                  value="E red-link-orange"
                  label={
                    <MathJaxContext>
                      <span>
                        <MathJax inline dynamic>{`\\(E_{red-link-orange}\\)`}</MathJax>
                      </span>
                    </MathJaxContext>
                  }
                >
                  <i>
                    E<sub>red-link-orange</sub>
                  </i>
                </Select.Option>
              </Select>
            </Col>

          </Row>
        </Card>
      );
    case "V selected-a":
      useEffect(() => {
        setForceCardFlag(false);
      }, []);
      return (
        <Card
          size="small"
          title=<MathJaxContext>
            <span>
              Parameters of Attractive Force Acting in <MathJax inline dynamic>{`\\(\\Phi _1^a\\)`}</MathJax>
            </span>
          </MathJaxContext>
          style={{ background: "#fafafa", fontSize: 5, marginTop: 3 }}
        >
          <ParamControl
            forceType={force.forceType}
            paramKey="k"
            value={params[`${force.forceType}_k`]}
            onChange={(v) => onParamChange(`${force.forceType}_k`, v)}
            label={
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(\\lambda _1^a\\)`}</MathJax>
                </span>
              </MathJaxContext>
            }
          />
          <ParamControl
            forceType={force.forceType}
            paramKey="alpha"
            value={params[`${force.forceType}_alpha`]}
            onChange={(v) => onParamChange(`${force.forceType}_alpha`, v)}
            label={
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(\\gamma _1^a\\)`}</MathJax>
                </span>
              </MathJaxContext>
            }
          />
          <div style={{ marginBottom: "20px" }}></div>
          <Row
            wrap={false}
            align="middle"
            style={{ marginBottom: 2, width: "100%" }}>

            <Col flex="none" style={{ minWidth: 20, marginBottom: "10px" }}>
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(Id _{ij}^a\\)`}</MathJax>
                </span>
              </MathJaxContext>
            </Col>

            {true && (
              <Col flex="none" style={{ minWidth: 20, marginBottom: "10px", marginLeft: "5px" }}>
                <Select
                  style={{
                    marginLeft: 5,
                    textAlign: "center",
                    fontStyle: "italic",
                  }}
                  value={4}
                  onChange={(val) => {
                    setParamDijMethod(val);
                    if (val === 4) {
                      setForceCardFlag(false);
                    } else {
                      setForceCardFlag(true); 
                    }
                    // handleParamChange(item.key, paramValues.dijMethod);
                  }}
                >
                  <Select.Option value={0}>graph-theoretical distance</Select.Option>
                  <Select.Option value={1}>node degree distance</Select.Option>
                  <Select.Option value={2}>betweenness distance</Select.Option>
                  <Select.Option value={3}>page rank distance</Select.Option>
                  <Select.Option value={4}>constant value</Select.Option>
                </Select>
              </Col>
            )}

            <Col flex="none" style={{ minWidth: 20, marginBottom: "10px" }}>
              {ForceCardFlag ? (
                <i style={{ fontSize: "14px", marginLeft: "10px" }}>Power</i>
              ) : (
                null
              )}
              <InputNumber
                style={{ width: 50, marginLeft: "10px" }}
                value={params[`${force.forceType}_beta`]}
                onChange={(v) => onParamChange(`${force.forceType}_beta`, v ?? 0)}
              />
            </Col>

          </Row>
          <Row wrap={false} align="middle" style={{ marginBottom: 0 }}>
            <Col flex="none" style={{ marginRight: 10, fontSize: "14px" }}>
              {/* {"Φₖ"} */}
              {
                <MathJaxContext>
                  <span>
                    <MathJax inline dynamic>{`\\(\\Phi _1^a\\)`}</MathJax>
                  </span>
                </MathJaxContext>
              }

              <Select
                style={{
                  marginLeft: "18px",
                  textAlign: "center",
                }}
                optionLabelProp="label"
                value={scopeSelection}
                onChange={(value) => {
                  setScopeSelection(value);
                  if (value == "V red") {
                    BSMConfigMap[3][0].otherParams.scope = "V2-V2red-a";
                    BSMConfigMap[3][1].otherParams.scope = "V2-V2red-r";
                  } else if (value == "V blue") {
                    BSMConfigMap[3][0].otherParams.scope = "V2-V2blue-a";
                    BSMConfigMap[3][1].otherParams.scope = "V2-V2blue-r";
                  } else if (value == "V purple") {
                    BSMConfigMap[3][0].otherParams.scope = "V2-V2purple-a";
                    BSMConfigMap[3][1].otherParams.scope = "V2-V2purple-r";
                  } else if (value == "V yellow") {
                    BSMConfigMap[3][0].otherParams.scope = "V2-V2yellow-a";
                    BSMConfigMap[3][1].otherParams.scope = "V2-V2yellow-r";
                  } else if (value == "V selected") {
                    BSMConfigMap[3][0].otherParams.scope = "V2-V2selected-a";
                    BSMConfigMap[3][1].otherParams.scope = "V2-V2selected-r";
                  }
                }}
              >
                <Select.Option
                  value="V selected"
                  label={
                    <MathJaxContext>
                      <span>
                        <MathJax inline dynamic>{`\\(V_{selected}^2\\)`}</MathJax>
                      </span>
                    </MathJaxContext>
                  }
                >
                  <i>
                    V²<sub>selected</sub>
                  </i>
                </Select.Option>
                <Select.Option
                  value="V red"
                  label={
                    <MathJaxContext>
                      <span>
                        <MathJax inline dynamic>{`\\(V_{red}^2\\)`}</MathJax>
                      </span>
                    </MathJaxContext>
                  }
                >
                  <i>
                    V²<sub>red</sub>
                  </i>
                </Select.Option>
                <Select.Option
                  value="V blue"
                  label={
                    <MathJaxContext>
                      <span>
                        <MathJax inline dynamic>{`\\(V_{blue}^2\\)`}</MathJax>
                      </span>
                    </MathJaxContext>
                  }
                >
                  <i>
                    V²<sub>blue</sub>
                  </i>
                </Select.Option>
                <Select.Option
                  value="V purple"
                  label={
                    <MathJaxContext>
                      <span>
                        <MathJax inline dynamic>{`\\(V_{purple}^2\\)`}</MathJax>
                      </span>
                    </MathJaxContext>
                  }
                >
                  <i>
                    V²<sub>purple</sub>
                  </i>
                </Select.Option>
                <Select.Option
                  value="V yellow"
                  label={
                    <MathJaxContext>
                      <span>
                        <MathJax inline dynamic>{`\\(V_{yellow}^2\\)`}</MathJax>
                      </span>
                    </MathJaxContext>
                  }
                >
                  <i>
                    V²<sub>yellow</sub>
                  </i>
                </Select.Option>
              </Select>
            </Col>
          </Row>
        </Card>
      );
    case "V selected-r":
      useEffect(() => {
        setForceCardFlag(false);
      }, []);
      return (
        <Card
          size="small"
          title=<MathJaxContext>
            <span>
              Parameters of Repulsive Force Acting in <MathJax inline dynamic>{`\\(\\Phi _1^r\\)`}</MathJax>
            </span>
          </MathJaxContext>
          style={{ background: "#fafafa", fontSize: 5, marginTop: 3 }}
        >
          <ParamControl
            forceType={force.forceType}
            paramKey="k"
            value={params[`${force.forceType}_k`]}
            onChange={(v) => onParamChange(`${force.forceType}_k`, v)}
            label={
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(\\lambda _1^r\\)`}</MathJax>
                </span>
              </MathJaxContext>
            }
          />
          <ParamControl
            forceType={force.forceType}
            paramKey="alpha"
            value={params[`${force.forceType}_alpha`]}
            onChange={(v) => onParamChange(`${force.forceType}_alpha`, v)}
            label={
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(\\gamma _1^r\\)`}</MathJax>
                </span>
              </MathJaxContext>
            }
          />
          <div style={{ marginBottom: "20px" }}></div>
          <Row
            wrap={false}
            align="middle"
            style={{ marginBottom: 2, width: "100%" }}>

            <Col flex="none" style={{ minWidth: 20, marginBottom: "10px" }}>
              <MathJaxContext>
                <span>
                  <MathJax inline dynamic>{`\\(Id _{ij}^r\\)`}</MathJax>
                </span>
              </MathJaxContext>
            </Col>
            {true && (
              <Col flex="none" style={{ minWidth: 20, marginBottom: "10px", marginLeft: "5px" }}>
                <Select
                  style={{
                    marginLeft: 5,
                    textAlign: "center",
                    fontStyle: "italic",
                  }}
                  value={4}
                  onChange={(val) => {
                    setParamDijMethod(val);
                    if (val === 4) {
                      setForceCardFlag(false);
                    } else {
                      setForceCardFlag(true); 
                    }
                    // handleParamChange(item.key, paramValues.dijMethod);
                  }}
                >
                  <Select.Option value={0}>graph-theoretical distance</Select.Option>
                  <Select.Option value={1}>node degree distance</Select.Option>
                  <Select.Option value={2}>betweenness distance</Select.Option>
                  <Select.Option value={3}>page rank distance</Select.Option>
                  <Select.Option value={4}>constant value</Select.Option>
                </Select>
              </Col>
            )}

            <Col flex="none" style={{ minWidth: 20, marginBottom: "10px" }}>
              {ForceCardFlag ? (
                <i style={{ fontSize: "14px", marginLeft: "10px" }}>Power</i>
              ) : (
                null
              )}
              <InputNumber
                style={{ width: 50, marginLeft: "10px" }}
                value={params[`${force.forceType}_beta`] == -1 ? 1 : params[`${force.forceType}_beta`]}
                onChange={(v) => onParamChange(`${force.forceType}_beta`, v ?? 0)}
              />
            </Col>

          </Row>
          <Row wrap={false} align="middle" style={{ marginBottom: 0 }}>
            <Col flex="none" style={{ marginRight: 10, fontSize: "14px" }}>
              {/* {"Φₖ"} */}
              {
                <MathJaxContext>
                  <span>
                    <MathJax inline dynamic>{`\\(\\Phi _1^r\\)`}</MathJax>
                  </span>
                </MathJaxContext>
              }

              <Select
                style={{
                  marginLeft: "18px",
                  textAlign: "center",
                }}
                optionLabelProp="label"
                value={scopeSelection}
                onChange={(value) => setScopeSelection(value)}
              >
                <Select.Option
                  value="V selected"
                  label={
                    <MathJaxContext>
                      <span>
                        <MathJax inline dynamic>{`\\(V_{selected}^2\\)`}</MathJax>
                      </span>
                    </MathJaxContext>
                  }
                >
                  <i>
                    V²<sub>selected</sub>
                  </i>
                </Select.Option>
                <Select.Option
                  value="V red"
                  label={
                    <MathJaxContext>
                      <span>
                        <MathJax inline dynamic>{`\\(V_{red}^2\\)`}</MathJax>
                      </span>
                    </MathJaxContext>
                  }
                >
                  <i>
                    V²<sub>red</sub>
                  </i>
                </Select.Option>
                <Select.Option
                  value="V blue"
                  label={
                    <MathJaxContext>
                      <span>
                        <MathJax inline dynamic>{`\\(V_{blue}^2\\)`}</MathJax>
                      </span>
                    </MathJaxContext>
                  }
                >
                  <i>
                    V²<sub>blue</sub>
                  </i>
                </Select.Option>
                <Select.Option
                  value="V purple"
                  label={
                    <MathJaxContext>
                      <span>
                        <MathJax inline dynamic>{`\\(V_{purple}^2\\)`}</MathJax>
                      </span>
                    </MathJaxContext>
                  }
                >
                  <i>
                    V²<sub>purple</sub>
                  </i>
                </Select.Option>
                <Select.Option
                  value="V yellow"
                  label={
                    <MathJaxContext>
                      <span>
                        <MathJax inline dynamic>{`\\(V_{yellow}^2\\)`}</MathJax>
                      </span>
                    </MathJaxContext>
                  }
                >
                  <i>
                    V²<sub>yellow</sub>
                  </i>
                </Select.Option>
              </Select>
            </Col>
          </Row>
        </Card>
      );
    default:
      return;
  }
}

function CasePanelComponent({ caseId }: { caseId: number }) {
  const [params, setParams] = useState<Record<string, number>>({});
  const [selectedInst, setSelectedInst] = useState<Record<number, boolean>>({});
  const [scopeSelection, setScopeSelection] = useState<string>("V selected");
  const [activePanel, setActivePanel] = useState<"desc" | "force">("desc");

  useEffect(() => {
    const initialParams: Record<string, number> = {};
    forceConfigMap[caseId].forEach(({ forceType, defaultParams: def }) => {
      initialParams[`${forceType}_k`] = def.k;
      initialParams[`${forceType}_alpha`] = def.alpha;
      initialParams[`${forceType}_beta`] = def.beta;
    });
    setParams(initialParams);
    setSelectedInst({});
    setActivePanel("desc");

    setToDefault();
  }, [caseId]);


  const setToDefault = () => {
    const newParams: Record<string, number> = {};
    forceConfigMap[caseId].forEach(({ forceType, defaultParams: def }) => {
      newParams[`${forceType}_k`] = def.k;
      newParams[`${forceType}_alpha`] = def.alpha;
      newParams[`${forceType}_beta`] = def.beta;
    });
    setParams(newParams);
    clickHandler(newParams);
  };

  const setToOurs = () => {
    const newParams: Record<string, number> = {};
    forceConfigMap[caseId].forEach(({ forceType, oursParams }) => {
      newParams[`${forceType}_k`] = oursParams.k;
      newParams[`${forceType}_alpha`] = oursParams.alpha;
      newParams[`${forceType}_beta`] = oursParams.beta;
    });
    setParams(newParams);
    clickHandler(newParams);
  };

  const setToDefaultPara = () => {
    const newParams: Record<string, number> = {};
    forceConfigMap[caseId].forEach(({ forceType, defaultParams: def }) => {
      newParams[`${forceType}_k`] = def.k;
      newParams[`${forceType}_alpha`] = def.alpha;
      newParams[`${forceType}_beta`] = def.beta;
    });
    setParams(newParams);
    // clickHandler();
  };

  const setToOurstPara = () => {
    const newParams: Record<string, number> = {};
    forceConfigMap[caseId].forEach(({ forceType, oursParams }) => {
      newParams[`${forceType}_k`] = oursParams.k;
      newParams[`${forceType}_alpha`] = oursParams.alpha;
      newParams[`${forceType}_beta`] = oursParams.beta;

    });
    setParams(newParams);
    console.log("CaseId", caseId, "newParams", newParams);
    // clickHandler();
  };

  const updateParam = (key: string, value: number | null) => {
    setParams((prev) => ({ ...prev, [key]: value ?? 0 }));
  };

  const handleCheckboxChange = (index: number, checked: boolean) => {
    setSelectedInst((prev) => ({ ...prev, [index]: checked }));
  };

  const clickHandler = (newParams: Record<string, number>) => {
    if (caseId === 3) {
      const selectedIndexes: number[] = [];

      if (newParams[`forceC_beta`] == 1 && newParams[`forceD_beta`] == 1) {
        switch (scopeSelection) {
          case "V selected":
            selectedIndexes.push(0);
            selectedIndexes.push(1);
            selectedIndexes.push(2);
            selectedIndexes.push(3);
            break;
          case "V red":
            selectedIndexes.push(0);
            break;
          case "V blue":
            selectedIndexes.push(1);
            break;
          case "V purple":
            selectedIndexes.push(2);
            break;
          case "V yellow":
            selectedIndexes.push(3);
            break;
          default:
            break;
        }
      }
      console.log("选中的机构 index:", selectedIndexes);
      graphStore.renderCaseGraph(caseId, newParams, selectedIndexes);
    } else {
      graphStore.renderCaseGraph(caseId, newParams, []);
    }
  };

  return (
    <>
      <div className="panel-section">
        <div className="para-title" style={{ marginTop: 10 }}>
          {/* CASE {caseId} */}
        </div>
        <div
          className="case-panel-toggle"
          style={{
            position: "sticky",
            top: 0,
            zIndex: 999,
            background: "#fff",
            borderBottom: "1px solid #e8e8e8",
          }}
        >
          <Button
            type={activePanel === "desc" ? "primary" : "default"}
            onClick={() => {
              setActivePanel("desc");
              setToDefault();
            }}
            style={{
              backgroundColor: activePanel === "desc" ? "#fff" : "#414141",
              color: activePanel === "desc" ? "#000" : "#fff",
              width: "50%",
              borderRadius: 0,
              fontSize: 16,
            }}
          >
            <b>Original Layout</b>
          </Button>
          <Button
            type={activePanel === "force" ? "primary" : "default"}
            onClick={() => {
              setActivePanel("force");
              setToOurs();
            }}
            style={{
              backgroundColor: activePanel === "force" ? "#fff" : "#414141",
              color: activePanel === "force" ? "#000" : "#fff",
              width: "50%",
              borderRadius: 0,
              fontSize: 16,
            }}
          >
            {/* Force Settings */}
            <b>Locally Adjusted Layout</b>
          </Button>
        </div>
        <div className="case-item">
          {caseId === 1 || caseId === 2 || caseId === 4 ? (
            <div className="case-panel-columns">
              {activePanel === "desc" ? (
                caseId === 1 ? (
                  <>
                    <div className="case-panel-desc" style={{ marginTop: 10 }}>
                      <div className="case-description-card">
                        {/* <p>{caseDescriptions[caseId - 1]}</p>
                       */}
                        <div
                          style={{
                            fontSize: "14px",
                            lineHeight: "1.25",
                            marginTop: "10px",
                          }}
                        >
                          <ul
                            style={{
                              paddingLeft: "20px",
                              paddingRight: "0px",
                            }}
                          >
                            <li>
                              <div
                                className="case-description-card-content"
                                style={{
                                  textIndent: 14,
                                  fontSize: 16,
                                  color: "#414141",
                                  fontFamily: "Arial",
                                  wordSpacing: "-1.8px",
                                  marginBottom: "10px",
                                  lineHeight: "1.6"
                                }}
                              >
                                <MathJaxContext>
                                  The original layout is generated by the GLLA-implemented BSM algorithm. It presents an entity-relationship (ER) graph of a simple book-borrowing scenario for a library. The graph contains four entity nodes and three relationship nodes. The entity nodes have 36 attribute nodes, including <span style={{ color: "red" }}>seven primary-key</span>, <span style={{ color: "red" }}>four foreign-key</span>, and 25 <span style={{ color: "#696969" }}>normal attribute</span> nodes. The parameter sets of the attractive <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{\\lambda_0^a, \\gamma_0^a, Id_{ij}^a, \\Phi_0^a\\}\\)`}</MathJax> and repulsive <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{\\lambda_0^r, \\gamma_0^r, Id_{ij}^r, \\Phi_0^r\\}\\)`}</MathJax> forces of the BSM algorithm are set with <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{1.0, 1.0, d_{ij}, V^2\\}\\)`}</MathJax> and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{1.0, 1.0, d_{ij}^{-1}, V^2\\}\\)`}</MathJax> (<MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(d_{ij}\\)`}</MathJax> denotes graph-theoretical distance), respectively. In order to reflect the importance of the key nodes in the ER graph, users expect that the 11 primary- and foreign-key nodes can be distinguished by position, forming a color-position dual visual encoding on the 11 key attribute nodes.
                                </MathJaxContext>
                              </div>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    <Divider
                      className="para-second-title"
                      style={{ marginTop: 10, marginBottom: 10 }}
                    >
                      <b>Set Attractive Force Parameters</b>
                    </Divider>
                    <ForceCard
                      key={BSMConfigMap[caseId][0].forceType}
                      force={BSMConfigMap[2][0]}
                      params={params}
                      onParamChange={updateParam}
                      scopeSelection={scopeSelection}
                      setScopeSelection={setScopeSelection}
                      phiIndex={0}
                    />

                    <Divider
                      className="para-second-title"
                      style={{ marginTop: 10, marginBottom: 10 }}
                    >
                      <b>Set Repulsive Force Parameters</b>
                    </Divider>
                    {/* BSM */}
                    <ForceCard
                      key={BSMConfigMap[caseId][1].forceType}
                      force={BSMConfigMap[1][1]}
                      params={params}
                      onParamChange={updateParam}
                      scopeSelection={scopeSelection}
                      setScopeSelection={setScopeSelection}
                      phiIndex={1}
                    />

                    <div
                      style={{
                        position: "sticky",
                        bottom: 0,
                        zIndex: 999,
                        background: "#fff",
                        borderTop: "1px solid #e8e8e8",
                        padding: "10px 0",
                        marginTop: 20,
                      }}
                    >
                      <div className="button-group" style={{ marginTop: 24 }}>
                        <Button
                          type="default"
                          onClick={() => clickHandler(params)}
                          style={{ width: "300px", height: "60px", marginTop:0, marginRight:15,fontSize:"18px" }}
                        >
                          <Spin
                            spinning={graphStore.calculateStatus}
                            style={{ color: "rgba(255, 255, 255, 0.8)" }}
                          />
                          {graphStore.calculateStatus
                            ? "Pause"
                            : "​Generate Layout​"}
                        </Button>
                      </div>
                    </div>
                  </>
                ) : caseId === 2 ? (
                  <>
                    <div className="case-panel-desc" style={{ marginTop: 10 }}>
                      <div className="case-description-card">
                        {/* <p>{caseDescriptions[caseId - 1]}</p>
                       */}
                        <div
                          style={{
                            fontSize: "14px",
                            lineHeight: "1.25",
                            marginTop: "10px",
                          }}
                        >
                          <ul
                            style={{ paddingLeft: "20px", paddingRight: "0px" }}
                          >
                            <li>
                              <div
                                className="case-description-card-content"
                                style={{
                                  textIndent: 14,
                                  fontSize: 16,
                                  color: "#414141",
                                  fontFamily: "Arial",
                                  wordSpacing: "-1.8px",
                                  marginBottom: "10px",
                                  lineHeight: "1.6"
                                }}
                              >
                                <MathJaxContext>
                                  The original layout is generated by the GLLA-implemented BSM algorithm. It presents a graph with multiple connected subgraphs, which reveals the communication relationships among devices in a cloud computing data center during a period. The graph has 180 nodes and 276 edges, where a node represents a device, and an edge denotes the existence of logical communication between two devices. The parameter sets of the attractive <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{\\lambda_0^a, \\gamma_0^a, Id_{ij}^a, \\Phi_0^a\\}\\)`}</MathJax> and repulsive <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{\\lambda_0^r, \\gamma_0^r, Id_{ij}^r, \\Phi_0^r\\}\\)`}</MathJax> forces of the BSM algorithm are set with <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{1.0, 1.0, d_{ij}, V^2\\}\\)`}</MathJax> and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{1.0, 1.0, d_{ij}^{-1}, V^2\\}\\)`}</MathJax> (<MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(d_{ij}\\)`}</MathJax> denotes graph-theoretical distance), respectively. The nodes in the <span style={{ color: "red" }}>two largest subgraphs</span> are densely clustered, preventing users from perceiving the communication relationships among these devices. Users expect that these densely clustered nodes can be separated to reveal the communication relationships among these devices.
                                </MathJaxContext>

                              </div>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <Divider
                      className="para-second-title"
                      style={{ marginTop: 10, marginBottom: 10 }}
                    >
                      <b>Set Attractive Force Parameters</b>
                    </Divider>
                    <ForceCard
                      key={BSMConfigMap[caseId][0].forceType}
                      force={BSMConfigMap[2][0]}
                      params={params}
                      onParamChange={updateParam}
                      scopeSelection={scopeSelection}
                      setScopeSelection={setScopeSelection}
                      phiIndex={0}
                    />

                    <Divider
                      className="para-second-title"
                      style={{ marginTop: 10, marginBottom: 10 }}
                    >
                      <b>Set Repulsive Force Parameters</b>
                    </Divider>
                    {/* BSM */}
                    <ForceCard
                      key={BSMConfigMap[caseId][1].forceType}
                      force={BSMConfigMap[1][1]}
                      params={params}
                      onParamChange={updateParam}
                      scopeSelection={scopeSelection}
                      setScopeSelection={setScopeSelection}
                      phiIndex={1}
                    />

                    <div
                      style={{
                        position: "sticky",
                        bottom: 0,
                        zIndex: 999,
                        background: "#fff",
                        borderTop: "1px solid #e8e8e8",
                        padding: "10px 0",
                        marginTop: 20,
                      }}
                    >
                      <div className="button-group" style={{ marginTop: 24 }}>
                        <Button
                          type="default"
                          onClick={() => clickHandler(params)}
                          style={{ width: "300px", height: "60px", marginTop:0, marginRight:15,fontSize:"18px" }}
                        >
                          <Spin
                            spinning={graphStore.calculateStatus}
                            style={{ color: "rgba(255, 255, 255, 0.8)" }}
                          />
                          {graphStore.calculateStatus
                            ? "Pause"
                            : "​Generate Layout​"}
                        </Button>
                      </div>
                    </div>

                  </>

                ) : caseId === 4 ? (
                  <>
                    <div className="case-panel-desc" style={{ marginTop: 10 }}>
                      <div className="case-description-card">
                        {/* <p>{caseDescriptions[caseId - 1]}</p>
                       */}
                        <div
                          style={{
                            fontSize: "14px",
                            lineHeight: "1.25",
                            marginTop: "10px",
                          }}
                        >
                          <ul
                            style={{ paddingLeft: "20px", paddingRight: "0px" }}
                          >
                            <li>
                              <div
                                className="case-description-card-content"
                                style={{
                                  textIndent: 14,
                                  fontSize: 16,
                                  color: "#414141",
                                  fontFamily: "Arial",
                                  wordSpacing: "-2px",
                                  marginBottom: "10px",
                                  lineHeight: "1.6"
                                }}
                              >
                                <MathJaxContext>
                                  The original layout is generated by the GLLA-implemented BSM algorithm. It presents a relatively complex author collaboration network. The network has 200 nodes and 520 edges, where a node represents an author who published more than two papers at IEEE VIS 2023 and IEEE VIS 2024 (later included in IEEE Transactions on Visualization and Computer Graphics), and an edge denotes the existence of co-authorship between two authors. <span style={{ color: "red" }}>A red node</span> represents the author who has the largest number of direct collaborations. <span style={{ color: "red" }}>The red author</span>, together with its <span style={{ color: "#ff9822" }}>21 direct collaborators</span> and <span style={{ color: "#0000ff" }}>120 indirect collaborators</span>, forms the largest collaboration community in the network. The parameter sets of the attractive <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{\\lambda_0^a, \\gamma_0^a, Id_{ij}^a, \\Phi_0^a\\}\\)`}</MathJax> and repulsive <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{\\lambda_0^r, \\gamma_0^r, Id_{ij}^r, \\Phi_0^r\\}\\)`}</MathJax> forces of the BSM algorithm are set with <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{1.0, 1.0, d_{ij}, V^2\\}\\)`}</MathJax> and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{1.0, 1.0, d_{ij}^{-1}, V^2\\}\\)`}</MathJax> (<MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(d_{ij}\\)`}</MathJax> denotes graph-theoretical distance), respectively. In order to improve the readability and aesthetics, users have three demands: (1) reducing the whitespace between the largest collaboration community and the other communities or isolated nodes to improve space utilization, (2) separating densely clustered nodes in the largest collaboration community to improve layout readability, and (3) positioning the orange nodes close to the red node to easily distinguish the direct and indirect collaborators of the red author.
                                </MathJaxContext>
                              </div>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <Divider
                      className="para-second-title"
                      style={{ marginTop: 10, marginBottom: 10 }}
                    >
                      <b>Set Attractive Force Parameters</b>
                    </Divider>
                    <ForceCard
                      key={BSMConfigMap[caseId][0].forceType}
                      force={BSMConfigMap[2][0]}
                      params={params}
                      onParamChange={updateParam}
                      scopeSelection={scopeSelection}
                      setScopeSelection={setScopeSelection}
                      phiIndex={0}
                    />

                    <Divider
                      className="para-second-title"
                      style={{ marginTop: 10, marginBottom: 10 }}
                    >
                      <b>Set Repulsive Force Parameters</b>
                    </Divider>
                    {/* BSM */}
                    <ForceCard
                      key={BSMConfigMap[caseId][1].forceType}
                      force={BSMConfigMap[1][1]}
                      params={params}
                      onParamChange={updateParam}
                      scopeSelection={scopeSelection}
                      setScopeSelection={setScopeSelection}
                      phiIndex={1}
                    />

                    <div
                      style={{
                        position: "sticky",
                        bottom: 0,
                        zIndex: 999,
                        background: "#fff",
                        borderTop: "1px solid #e8e8e8",
                        padding: "10px 0",
                        marginTop: 20,
                      }}
                    >
                      <div className="button-group" style={{ marginTop: 24 }}>
                        <Button
                          type="default"
                          onClick={() => clickHandler(params)}
                          style={{ width: "300px", height: "60px", marginTop:0, marginRight:15,fontSize:"18px" }}
                        >
                          <Spin
                            spinning={graphStore.calculateStatus}
                            style={{ color: "rgba(255, 255, 255, 0.8)" }}
                          />
                          {graphStore.calculateStatus
                            ? "Pause"
                            : "​Generate Layout​"}
                        </Button>
                      </div>
                    </div>
                  </>
                ) : null
              ) : (
                <div className="case-panel-controls" style={{ marginTop: 10 }}>
                  {caseId == 1 && (
                    <div className="case-panel-desc" style={{ marginTop: 10 }}>
                      <div className="case-description-card">
                        {/* <p>{caseDescriptions[caseId - 1]}</p>
                         */}
                        <div
                          style={{
                            fontSize: "14px",
                            lineHeight: "1.4",
                            marginTop: "10px",
                          }}
                        >
                          <ul
                            style={{
                              paddingLeft: "20px",
                              paddingRight: "0px",
                            }}
                          >
                            <li>
                              {/* <h3
                                onClick={setToOurs}
                                style={{ cursor: "pointer" }}
                              >
                                Graph Layout with Local Adjustments
                              </h3> */}
                              <div
                                className="case-description-card-content"
                                style={{
                                  textIndent: 14,
                                  fontSize: 15,
                                  color: "#414141",
                                  fontFamily: "Arial",
                                  lineHeight: "1.4",
                                  wordSpacing: "-1px",
                                  marginBottom: "10px",
                                }}
                              >
                                <MathJaxContext>
                                  The adjusted layout of the ER graph is implemented by performing local adjustments on the original layout in GLLA. Specifically, we first partition the acting range (<MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(V^2\\)`}</MathJax>) of the attractive force into two local subsets, namely, <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(E_{key}\\)`}</MathJax> (the edge-connected node pairs involving the 11 key attribute nodes and the corresponding entity nodes) and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(V^2-E_{key}\\)`}</MathJax> (the remaining node pairs in the ER graph). <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(E_{key}\\)`}</MathJax> and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(V^2-E_{key}\\)`}</MathJax> are annotated with <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\Phi_1^a\\)`}</MathJax> and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\Phi_0^a\\)`}</MathJax> in the interface to represent two acting ranges of the attractive force, respectively. Then, we set the parameter sets <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{\\lambda_1^a, \\gamma_1^a, Id_{ij}^a, \\Phi_1^a\\}\\)`}</MathJax> and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{\\lambda_0^a, \\gamma_0^a, Id_{ij}^a, \\Phi_0^a\\}\\)`}</MathJax> of the attractive force to <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{1.0, 5.0, d_{ij}, E_{key}\\}\\)`}</MathJax> and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{1.0, 1.0, d_{ij}, V^2-E_{key}\\}\\)`}</MathJax> (<MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(d_{ij}\\)`}</MathJax> denotes graph-theoretical distance), respectively. Compared with original parameter configurations, we increase the <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\lambda_1^a\\)`}</MathJax> from 1.0 to 5.0 to enlarge the magnitude of the attractive force acting in <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(E_{key}\\)`}</MathJax>. Therefore, the enlarged attractive force acting between the 11 key attribute nodes and their corresponding entity nodes positions the key attribute nodes close to the corresponding entity nodes. The adjusted parameters of the attractive and repulsive forces are shown as follows. The parameters can be further manually tuned to update the layout.
                                </MathJaxContext>
                              </div>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>

                  )}
                  {caseId == 2 && (
                    <div className="case-panel-desc" style={{ marginTop: 10 }}>
                      <div className="case-description-card">
                        <div
                          style={{
                            fontSize: "14px",
                            lineHeight: "1.25",
                            marginTop: "10px",
                          }}
                        >
                          <ul
                            style={{ paddingLeft: "20px", paddingRight: "0px" }}
                          >
                            <li>
                              {/* <h3
                                onClick={setToOurs}
                                style={{ cursor: "pointer", marginTop: 0 }}
                              >
                                Graph Layout with Local Adjustments
                              </h3> */}
                              <div
                                className="case-description-card-content"
                                style={{
                                  textIndent: 14,
                                  fontSize: 15,
                                  color: "#414141",
                                  fontFamily: "Arial",
                                  lineHeight: "1.4",
                                  wordSpacing: "-1px",
                                  marginBottom: "10px",
                                }}
                              >
                                <MathJaxContext>
                                  The adjusted layout of the graph is implemented by performing local adjustments on the original graph layout in GLLA. Specifically, we first partition the acting range (<MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(V^2\\)`}</MathJax>) of the repulsive force into three local subsets, namely, <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(E_{red1}\\)`}</MathJax> and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(E_{red2}\\)`}</MathJax> (the edge-connected node pairs in the two largest subgraphs) as well as <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(V^2-E_{red1}-E_{red2}\\)`}</MathJax> (the remaining node pairs in the graph). <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(E_{red1}\\)`}</MathJax>, <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(E_{red2}\\)`}</MathJax> and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(V^2-E_{red1}-E_{red2}\\)`}</MathJax> are annotated with <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\Phi_1^r\\)`}</MathJax>, <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\Phi_2^r\\)`}</MathJax> and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\Phi_0^r\\)`}</MathJax> in the interface to represent three acting ranges of the repulsive force, respectively. Then, we set the parameter sets <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{\\lambda_1^r, \\gamma_1^r, Id_{ij}^r, \\Phi_1^r\\}\\)`}</MathJax>, <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{\\lambda_2^r, \\gamma_2^r, Id_{ij}^r, \\Phi_2^r\\}\\)`}</MathJax>, and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{\\lambda_0^r, \\gamma_0^r, Id_{ij}^r, \\Phi_0^r\\}\\)`}</MathJax> of the repulsive force to <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{1.0, 3.0, d_{ij}^{-1}, E_{red1}\\}\\)`}</MathJax>, <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{1.0, 3.0, d_{ij}^{-1}, E_{red2}\\}\\)`}</MathJax>, and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{1.0, 1.0, d_{ij}^{-1}, V^2-E_{red1}-E_{red2}\\}\\)`}</MathJax> (<MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(d_{ij}\\)`}</MathJax> denotes graph-theoretical distance), respectively. Compared with original parameter configurations, we increase the <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\lambda_1^r\\)`}</MathJax> and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\lambda_2^r\\)`}</MathJax> from 1.0 to 3.0, which enlarges the magnitude of the repulsive force acting in <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(E_{red1}\\)`}</MathJax> and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(E_{red2}\\)`}</MathJax>. Therefore, the enlarged repulsive force acting between the edge-connected node pairs in the two largest subgraphs separates these nodes, making the communications among these nodes clearly. The adjusted parameters of the attractive and repulsive forces are shown as follows. The parameters can be further manually tuned to update the layout.
                                </MathJaxContext>
                              </div>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                  {caseId == 4 && (
                    <div className="case-panel-desc" style={{ marginTop: 10 }}>
                      <div className="case-description-card">
                        <div
                          style={{
                            fontSize: "14px",
                            lineHeight: "1.25",
                            marginTop: "10px",
                          }}
                        >
                          <ul
                            style={{ paddingLeft: "20px", paddingRight: "0px" }}
                          >
                            <li>
                              {/* <h3
                                onClick={setToOurs}
                                style={{ cursor: "pointer" }}
                              >
                                Graph Layout with Local Adjustments
                              </h3> */}
                              <div
                                className="case-description-card-content"
                                style={{
                                  textIndent: 14,
                                  fontSize: 15,
                                  color: "#414141",
                                  fontFamily: "Arial",
                                  lineHeight: "1.4",
                                  wordSpacing: "-1px",
                                  marginBottom: "10px",
                                }}
                              >
                                <MathJaxContext>
                                  The adjusted layout of the author collaboration network is implemented by performing local adjustments on the original layout in GLLA. Specifically, we first partition the acting range (<MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(V^2\\)`}</MathJax>) of the attractive force into two local subsets, namely, <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(E_{red-link-orange}\\)`}</MathJax> (all edge-connected node pairs where one is the red node and the other is an orange node) and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(V^2-E_{red-link-orange}\\)`}</MathJax> (the remaining node pairs in the author collaboration network). The acting range (<MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(V^2\\)`}</MathJax>) of the repulsive force is partitioned into three local subsets, namely, <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(V_{gray-to-color}^2\\)`}</MathJax> (all node pairs formed between any gray node and any colored node (red, orange, or blue)), <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(E_{color}\\)`}</MathJax> (all edge-connected node pairs where both are colored nodes), and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(V^2-V_{gray-to-color}^2-E_{color}\\)`}</MathJax> (the remaining node pairs in the author collaboration network). <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(E_{red-link-orange}\\)`}</MathJax> and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(V^2-E_{red-link-orange}\\)`}</MathJax> are annotated with <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\Phi_1^a\\)`}</MathJax> and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\Phi_0^a\\)`}</MathJax> in the interface to represent two acting ranges of the attractive force, respectively. <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(V_{gray-to-color}\\)`}</MathJax>, <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(E_{color}\\)`}</MathJax> and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(V^2-V_{gray-to-color}^2-E_{color}\\)`}</MathJax> are annotated with <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\Phi_1^r\\)`}</MathJax>, <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\Phi_2^r\\)`}</MathJax> and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\Phi_0^r\\)`}</MathJax> in the interface to represent three acting ranges of the repulsive force, respectively. Then, we set the parameter sets <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{\\lambda_1^a, \\gamma_1^a, Id_{ij}^a, \\Phi_1^a\\}\\)`}</MathJax> and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{\\lambda_0^a, \\gamma_0^a, Id_{ij}^a, \\Phi_0^a\\}\\)`}</MathJax> of the attractive force to <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{1.0, 4.0, d_{ij}, E_{red-link-orange}\\}\\)`}</MathJax> and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{1.0, 1.0, d_{ij}, V^2-E_{red-link-orange}\\}\\)`}</MathJax>, and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{\\lambda_1^r, \\gamma_1^r, Id_{ij}^r, \\Phi_1^r\\}\\)`}</MathJax>, <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{\\lambda_2^r, \\gamma_2^r, Id_{ij}^r, \\Phi_2^r\\}\\)`}</MathJax>, and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{\\lambda_0^r, \\gamma_0^r, Id_{ij}^r, \\Phi_0^r\\}\\)`}</MathJax> of the repulsive force to <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{1.0, 0.5, d_{ij}^{-1}, V_{gray-to-color}^2\\}\\)`}</MathJax>, <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{1.0, 3.0, d_{ij}^{-1}, E_{color}\\}\\)`}</MathJax>, and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{1.0, 1.0, d_{ij}^{-1}, V^2-V_{gray-to-color}^2-E_{color}\\}\\)`}</MathJax> (<MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(d_{ij}\\)`}</MathJax> denotes graph-theoretical distance). Compared with original parameter configurations, we (1) reduce the <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\lambda_1^r\\)`}</MathJax> from 1.0 to 0.5, which reduces the magnitude of the repulsive force acting in <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(V_{gray-to-color}^2\\)`}</MathJax>, meeting demand 1; (2) increase the <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\lambda_2^r\\)`}</MathJax> from 1.0 to 3.0, which enlarges the magnitude of the repulsive force acting in <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(E_{color}\\)`}</MathJax>, meeting demand 2; and (3) increase the <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\lambda_1^a\\)`}</MathJax> from 1.0 to 4.0, which enlarges the magnitude of the attractive force acting in <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(E_{red-link-orange}\\)`}</MathJax>, meeting demand 3. The adjusted parameters of the attractive and repulsive forces are shown as follows. The parameters can be further manually tuned to update the layout.
                                </MathJaxContext>
                              </div>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                  <div style={{ marginTop: 10 }}>
                    {/* 将力按照引力和斥力分组 */}
                    {(() => {
                      const forces = forceConfigMap[caseId];
                      const attractiveForces = forces.filter(
                        (f) =>
                          f.forceType === "gravity" || f.forceType === "forceC"
                      );
                      const repulsiveForces = forces.filter(
                        (f) =>
                          f.forceType === "repulsion" ||
                          f.forceType === "repulsionA" ||
                          f.forceType === "repulsionB" ||
                          f.forceType === "forceD" ||
                          f.forceType === "collision" ||
                          f.forceType === "central"
                      );

                      // 创建力到全局索引的映射
                      const forceToIndex = new Map();
                      forces.forEach((force, index) => {
                        forceToIndex.set(force.forceType, index + 2);
                      });

                      return (
                        <>
                          {/* 引力部分 */}
                          <Divider
                            className="para-second-title"
                            style={{ marginTop: 10, marginBottom: 10 }}
                          >
                            <b>Set Attractive Force Parameters</b>
                          </Divider>
                          <ForceCard
                            key={BSMConfigMap[caseId][0].forceType}
                            force={BSMConfigMap[caseId][0]}
                            params={params}
                            onParamChange={updateParam}
                            scopeSelection={scopeSelection}
                            setScopeSelection={setScopeSelection}
                            phiIndex={0}
                          />
                          {attractiveForces.length > 0 && (
                            <>
                              {attractiveForces.map((force) => (
                                <ForceCard
                                  key={force.forceType}
                                  force={force}
                                  params={params}
                                  onParamChange={updateParam}
                                  scopeSelection={scopeSelection}
                                  setScopeSelection={setScopeSelection}
                                  phiIndex={forceToIndex.get(force.forceType)}
                                />
                              ))}
                            </>
                          )}

                          {/* 斥力部分 */}
                          <Divider
                            className="para-second-title"
                            style={{ marginTop: 10, marginBottom: 10 }}
                          >
                            <b>Set Repulsive Force Parameters</b>
                          </Divider>
                          {/* BSM */}
                          <ForceCard
                            key={BSMConfigMap[caseId][1].forceType}
                            force={BSMConfigMap[caseId][1]}
                            params={params}
                            onParamChange={updateParam}
                            scopeSelection={scopeSelection}
                            setScopeSelection={setScopeSelection}
                            phiIndex={1}
                          />
                          {repulsiveForces.length > 0 && (
                            <>
                              {repulsiveForces.map((force) => (
                                <ForceCard
                                  key={force.forceType}
                                  force={force}
                                  params={params}
                                  onParamChange={updateParam}
                                  scopeSelection={scopeSelection}
                                  setScopeSelection={setScopeSelection}
                                  phiIndex={forceToIndex.get(force.forceType)}
                                />
                              ))}
                            </>
                          )}
                        </>
                      );
                    })()}
                  </div>
                  <div
                    className="button-group"
                    style={{ marginBottom: 16 }}
                  ></div>
                  <div
                    style={{
                      position: "sticky",
                      bottom: 0,
                      zIndex: 999,
                      background: "#fff",
                      borderTop: "1px solid #e8e8e8",
                      padding: "10px 0",
                      marginTop: 20,
                    }}
                  >
                    <Checkbox
                      checked={(function deepEqual(a: any, b: any): boolean {
                        if (a === b) return true;
                        if (typeof a !== "object" || typeof b !== "object" || a === null || b === null) return false;
                        const keysA = Object.keys(a);
                        const keysB = Object.keys(b);
                        if (keysA.length !== keysB.length) return false;
                        for (const key of keysA) {
                          if (!keysB.includes(key)) return false;
                          if (!deepEqual(a[key], b[key])) return false;
                        }
                        return true;
                      })(params, forceConfigMap[caseId].reduce((acc, f) => ({ ...acc, [`${f.forceType}_k`]: f.oursParams.k, [`${f.forceType}_alpha`]: f.oursParams.alpha, [`${f.forceType}_beta`]: f.oursParams.beta }), {}))}
                      onChange={(e) => {
                        const checked = e.target.checked;
                        if (checked) {
                          setToOurstPara();
                        } else {
                          setToDefaultPara();
                        }
                      }}
                    >
                      <span style={{ fontFamily: "Arial" }}>Using Recommend Parameters for Locally Adjusted Layout</span>
                    </Checkbox>

                    <div className="button-group" style={{ marginTop: 24 }}>
                      <Button
                        type="default"
                        onClick={() => clickHandler(params)}
                        style={{ width: "300px", height: "60px", marginTop:0, marginRight:15,fontSize:"18px" }}
                      >
                        <Spin
                          spinning={graphStore.calculateStatus}
                          style={{ color: "rgba(255, 255, 255, 0.8)" }}
                        />
                        {graphStore.calculateStatus
                          ? "Pause"
                          : "​Generate Layout​"}
                      </Button>
                    </div>
                  </div>
                </div>
              )
              }
            </div>
          ) : caseId === 3 ? (
            <div className="case-panel-columns">
              {activePanel === "desc" ? (
                <>
                  <div className="case-panel-desc" style={{ marginTop: 10 }}>
                    <div className="case-description-card">
                      {/* <p>{caseDescriptions[caseId - 1]}</p>
                     */}
                      <div
                        style={{
                          fontSize: "14px",
                          lineHeight: "1.25",
                          marginTop: "10px",
                        }}
                      >
                        <ul style={{ paddingLeft: "20px", paddingRight: "0px" }}>
                          <li>
                            <div
                              className="case-description-card-content"
                              style={{
                                textIndent: 14,
                                fontSize: 16,
                                color: "#414141",
                                fontFamily: "Arial",
                                wordSpacing: "-2px",
                                marginBottom: "10px",
                                lineHeight: "1.6"
                              }}
                            >
                              <MathJaxContext>
                                The original layout is generated by the GLLA-implemented BSM algorithm. It presents an author collaboration network. The network has 55 nodes and 49 edges, where a node represents an author who published more than one paper at IEEE VIS 2024 (later included in IEEE Transactions on Visualization and Computer Graphics), and an edge denotes the existence of co-authorship between two authors. The color of a node indicates the author’s affiliation. Specifically, red, blue, yellow, and purple correspond to four affiliations, respectively. Each of the four affiliations contains at least three authors in the network. The parameter sets of the attractive <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{\\lambda_0^a, \\gamma_0^a, Id_{ij}^a, \\Phi_0^a\\}\\)`}</MathJax> and repulsive <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{\\lambda_0^r, \\gamma_0^r, Id_{ij}^r, \\Phi_0^r\\}\\)`}</MathJax> forces of the BSM algorithm are set with <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{1.0, 1.0, d_{ij}, V^2\\}\\)`}</MathJax> and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{1.0, 1.0, d_{ij}^{-1}, V^2\\}\\)`}</MathJax> (<MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(d_{ij}\\)`}</MathJax> denotes graph-theoretical distance), respectively. In order to facilitate an author reviewing by affiliation, users expect that the authors belonging to the same one in the four affiliations can be positioned closely.
                              </MathJaxContext>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <Divider
                    className="para-second-title"
                    style={{ marginTop: 10, marginBottom: 10 }}
                  >
                    <b>Set Attractive Force Parameters</b>
                  </Divider>
                  <ForceCard
                    key={BSMConfigMap[caseId][0].forceType}
                    force={BSMConfigMap[2][0]}
                    params={params}
                    onParamChange={updateParam}
                    scopeSelection={scopeSelection}
                    setScopeSelection={setScopeSelection}
                    phiIndex={0}
                  />

                  <Divider
                    className="para-second-title"
                    style={{ marginTop: 10, marginBottom: 10 }}
                  >
                    <b>Set Repulsive Force Parameters</b>
                  </Divider>
                  {/* BSM */}
                  <ForceCard
                    key={BSMConfigMap[caseId][1].forceType}
                    force={BSMConfigMap[1][1]}
                    params={params}
                    onParamChange={updateParam}
                    scopeSelection={scopeSelection}
                    setScopeSelection={setScopeSelection}
                    phiIndex={1}
                  />

                  <div
                    style={{
                      position: "sticky",
                      bottom: 0,
                      zIndex: 999,
                      background: "#fff",
                      borderTop: "1px solid #e8e8e8",
                      padding: "10px 0",
                      marginTop: 20,
                    }}
                  >
                    <div className="button-group" style={{ marginTop: 24 }}>
                      <Button
                        type="default"
                        onClick={() => clickHandler(params)}
                        style={{ width: "300px", height: "60px", marginTop:0, marginRight:15,fontSize:"18px" }}
                      >
                        <Spin
                          spinning={graphStore.calculateStatus}
                          style={{ color: "rgba(255, 255, 255, 0.8)" }}
                        />
                        {graphStore.calculateStatus
                          ? "Pause"
                          : "​Generate Layout​"}
                      </Button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="case-panel-controls">
                  {/* <Divider className="para-second-title">
                    <b> Local Force Parameter Configuration </b>
                  </Divider> */}
                  <div className="case-panel-desc" style={{ marginTop: 10 }}>
                    <div className="case-description-card">
                      <div
                        style={{
                          fontSize: "14px",
                          lineHeight: "1.25",
                          marginTop: "10px",
                        }}
                      >
                        <ul
                          style={{ paddingLeft: "20px", paddingRight: "0px" }}
                        >
                          <li>
                            {/* <h3>Graph Layout with Local Adjustments</h3> */}
                            <div
                              className="case-description-card-content"
                              style={{
                                textIndent: 14,
                                fontSize: 15,
                                color: "#414141",
                                fontFamily: "Arial",
                                lineHeight: "1.4",
                                wordSpacing: "-1px",
                                marginBottom: "10px",
                              }}
                            >
                              <MathJaxContext>
                                The adjusted layout of the author collaboration network is implemented by performing local adjustments on the original layout in GLLA. Specifically, we first partition the acting range (<MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(V^2\\)`}</MathJax>) of the attractive and repulsive forces into two local subsets, namely, <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(V_{selected}^2\\)`}</MathJax> (user-selected representative nodes belonging to the four affiliations) and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(V^2-V_{selected}^2\\)`}</MathJax> (the remaining node pairs in the author collaboration network).<MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(V_{selected}^2\\)`}</MathJax> and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(V^2-V_{selected}^2\\)`}</MathJax> are annotated with <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\Phi_1^a\\)`}</MathJax>/<MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\Phi_1^r\\)`}</MathJax> and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\Phi_0^a\\)`}</MathJax>/<MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\Phi_0^r\\)`}</MathJax> in the interface to represent two acting ranges of the attractive/repulsive force, respectively. For one of the four affiliations, if an author of the affiliation is isolated or exists alone in a connected subgraph, it is selected; if multiple nodes of the affiliation exist in a connected subgraph, one of them is selected randomly or determined by the user. Then, we set the parameter sets <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{\\lambda_1^a, \\gamma_1^a, Id_{ij}^a, \\Phi_1^a\\}\\)`}</MathJax> and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{\\lambda_0^a, \\gamma_0^a, Id_{ij}^a, \\Phi_0^a\\}\\)`}</MathJax> of the attractive force to <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{1.0, 1.0, 1, V_{selected}^2\\}\\)`}</MathJax> and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{1.0, 1.0, d_{ij}, V^2-V_{selected}^2\\}\\)`}</MathJax>, and the parameter sets <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{\\lambda_1^r, \\gamma_1^r, Id_{ij}^r, \\Phi_1^r\\}\\)`}</MathJax> and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{\\lambda_0^r, \\gamma_0^r, Id_{ij}^r, \\Phi_0^r\\}\\)`}</MathJax> of the repulsive force to <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{1.0, 1.0, 1, V_{selected}^2\\}\\)`}</MathJax> and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(\\{1.0, 1.0, d_{ij}^{-1}, V^2-V_{selected}^2\\}\\)`}</MathJax> (<MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(d_{ij}\\)`}</MathJax> denotes graph-theoretical distance). Compared with original parameter configurations, we set the <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(Id_{ij}^{a}\\)`}</MathJax> and <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(Id_{ij}^{r}\\)`}</MathJax> of attractive and repulsive forces acting in <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(V_{selected}^2\\)`}</MathJax> to a constant value of 1. The value of 1 is regarded as the minimum graph-theoretical distance, which makes the attractive or repulsive force acting in <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(V_{selected}^2\\)`}</MathJax> larger or smaller than that acting in <MathJax inline dynamic style={{ fontSize: "12px" }}>{`\\(V^2-V_{selected}^2\\)`}</MathJax>, respectively. Therefore, the enlarged attractive force and reduced repulsive force acting between the representative nodes belonging to the four affiliations gather the nodes of the same one in the four affiliations closely. The adjusted parameters of the attractive and repulsive forces are shown as follows. The parameters can be further manually tuned to update the layout.
                              </MathJaxContext>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  {/* {renderCase3Panel()} */}
                  <div style={{ width: "100%", marginTop: 12 }}>
                    {(() => {
                      const forces = forceConfigMap[3];
                      const attractiveForces = forces.filter(
                        (f) =>
                          f.forceType === "gravity" || f.forceType === "forceC"
                      );
                      const repulsiveForces = forces.filter(
                        (f) =>
                          f.forceType === "repulsion" ||
                          f.forceType === "repulsionA" ||
                          f.forceType === "repulsionB" ||
                          f.forceType === "forceD" ||
                          f.forceType === "collision" ||
                          f.forceType === "central"
                      );

                      const forceToIndex = new Map();
                      forces.forEach((force, index) => {
                        forceToIndex.set(force.forceType, index + 2);
                      });

                      return (
                        <>
                  
                          <Divider
                            className="para-second-title"
                            style={{ marginTop: 10, marginBottom: 10 }}
                          >
                            <b>Set Attractive Force Parameters</b>
                          </Divider>
          
                          <ForceCard
                            key={BSMConfigMap[caseId][0].forceType}
                            force={BSMConfigMap[caseId][0]}
                            params={params}
                            onParamChange={updateParam}
                            scopeSelection={scopeSelection}
                            setScopeSelection={setScopeSelection}
                            phiIndex={0}
                          />
                          {attractiveForces.length > 0 && (
                            <>
                              {attractiveForces.map((force) => (
                                <ForceCard
                                  key={force.forceType}
                                  force={force}
                                  params={params}
                                  onParamChange={updateParam}
                                  scopeSelection={scopeSelection}
                                  setScopeSelection={setScopeSelection}
                                  phiIndex={forceToIndex.get(force.forceType)}
                                />
                              ))}
                            </>
                          )}

                          <Divider
                            className="para-second-title"
                            style={{ marginTop: 10, marginBottom: 10 }}
                          >
                            <b>Set Repulsive Force Parameters</b>
                          </Divider>
                          <ForceCard
                            key={BSMConfigMap[caseId][1].forceType}
                            force={BSMConfigMap[caseId][1]}
                            params={params}
                            onParamChange={updateParam}
                            scopeSelection={scopeSelection}
                            setScopeSelection={setScopeSelection}
                            phiIndex={1}
                          />
                          {repulsiveForces.length > 0 && (
                            <>
                              {repulsiveForces.map((force) => (
                                <ForceCard
                                  key={force.forceType}
                                  force={force}
                                  params={params}
                                  onParamChange={updateParam}
                                  scopeSelection={scopeSelection}
                                  setScopeSelection={setScopeSelection}
                                  phiIndex={forceToIndex.get(force.forceType)}
                                />
                              ))}
                            </>
                          )}
                        </>
                      );
                    })()}
                  </div>

                  <div
                    className="button-group"
                    style={{ marginBottom: 16 }}
                  ></div>

                  <div
                    style={{
                      position: "sticky",
                      bottom: 0,
                      zIndex: 999,
                      background: "#fff",
                      borderTop: "1px solid #e8e8e8",
                      padding: "10px 0",
                      marginTop: 20,
                    }}
                  >
                    <Checkbox
                      checked={(function deepEqual(a: any, b: any): boolean {
                        if (a === b) return true;
                        if (typeof a !== "object" || typeof b !== "object" || a === null || b === null) return false;
                        const keysA = Object.keys(a);
                        const keysB = Object.keys(b);
                        if (keysA.length !== keysB.length) return false;
                        for (const key of keysA) {
                          if (!keysB.includes(key)) return false;
                          if (!deepEqual(a[key], b[key])) return false;
                        }
                        return true;
                      })(params, forceConfigMap[caseId].reduce((acc, f) => ({ ...acc, [`${f.forceType}_k`]: f.oursParams.k, [`${f.forceType}_alpha`]: f.oursParams.alpha, [`${f.forceType}_beta`]: f.oursParams.beta }), {}))}
                      onChange={(e) => {
                        const checked = e.target.checked;
                        if (checked) {
                          setToOurstPara();
                        } else {
                          setToDefaultPara();
                        }
                      }}
                    >
                      <span style={{ fontFamily: "Arial" }}>Using Recommend Parameters for Locally Adjusted Layout</span>
                    </Checkbox>
                    <div className="button-group" style={{ marginTop: 24 }}>
                      <Button
                        type="default"
                        onClick={() => clickHandler(params)}
                        style={{ width: "300px", height: "60px", marginTop:0, marginRight:15,fontSize:"18px" }}
                      >
                        <Spin
                          spinning={graphStore.calculateStatus}
                          style={{ color: "rgba(255, 255, 255, 0.8)" }}
                        />
                        {graphStore.calculateStatus
                          ? "Pause"
                          : "​Generate Layout​"}
                      </Button>
                    </div>
                  </div>

                </div>
              )}
            </div>
          ) : (
            <></>
          )}
        </div>
      </div >
    </>
  );
}

export default CasePanelComponent;
