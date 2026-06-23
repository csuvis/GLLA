import {
  Button,
  Col,
  Divider,
  InputNumber,
  Row,
  Select,
  Slider,
  Spin,
  Tooltip,
  Card,
} from "antd";
import graphStore from "./../../store/index";
import { observer } from "mobx-react-lite";
import { useState, useEffect } from "react";
import {
  attrParamCategory,
  ParamConfig,
  Parameter,
  repParamCategory,
  SingleForceParam,
} from "../../type/interface";
import {
  BSM_LAYOUT_PARAM,
  DIJ_METHOD_PARAM,
  FR_LAYOUT_PARAM,
  KK_LAYOUT_PARAM,
  RANGE_PARAM,
} from "./../../type/constant";
import { BlockMath } from "react-katex";
import DragPanelComponent from "./DragPanelComponent";
// import { spawn } from "child_process";
import { MathJax, MathJaxContext } from "better-react-mathjax";
const paramConfig: ParamConfig = {
  attr: {
    slider: [
      {
        title: (
          <MathJaxContext>
            <span><MathJax inline dynamic>{"\\(\\lambda _0^a\\)"}</MathJax></span>
          </MathJaxContext>
        ),
        key: "k1",
      },
      {
        title: (
          <MathJaxContext>
            <span><MathJax inline dynamic>{"\\(\\gamma _0^a\\)"}</MathJax></span>
          </MathJaxContext>
        ),
        key: "alpha1",
      },
      {
        title: (
          <MathJaxContext>
            <span><MathJax inline dynamic>{"\\(Id _{ij}^a\\)"}</MathJax></span>
          </MathJaxContext>
        ),
        key: "beta1",
      },
    ],
    select: [
      {
        title: (
          <MathJaxContext>
            <span><MathJax inline dynamic>{"\\(\\Phi_0^a\\)"}</MathJax></span>
          </MathJaxContext>
        ),
        key: "range1",
      },
      {
        title: (
          <span>
            <i style={{ fontStyle: "italic" }}>
              d<sub>ij</sub>
            </i>
          </span>
        ),
        key: "dijMethod",
      },
    ],
  },
  rep: {
    slider: [
      {
        title: (
          <MathJaxContext>
            <span><MathJax inline dynamic>{"\\(\\lambda _0^r\\)"}</MathJax></span>
          </MathJaxContext>
        ),
        key: "k2",
      },
      {
        title: (
          <MathJaxContext>
            <span><MathJax inline dynamic>{"\\(\\gamma _0^r\\)"}</MathJax></span>
          </MathJaxContext>
        ),
        key: "alpha2",
      },
      {
        title: (
          <MathJaxContext>
            <span><MathJax inline dynamic>{"\\(Id _{ij}^r\\)"}</MathJax></span>
          </MathJaxContext>
        ),
        key: "beta2",
      },
    ],
    select: [
      {
        title: (
          <MathJaxContext>
            <span><MathJax inline dynamic>{"\\(\\Phi_0^r\\)"}</MathJax></span>
          </MathJaxContext>
        ),
        key: "range2",
      },
      {
        title: (
          <span>
            <i style={{ fontStyle: "italic" }}>
              d<sub>ij</sub>
            </i>
          </span>
        ),
        key: "dijMethod",
      },
    ],
  },
};

function ParamControl({
  value,
  onChange,
  label,
  paramKey,
}: {
  paramKey: string;
  value: number;
  onChange: (val: number) => void;
  label: any;
}) {
  let min = -20,
    max = 20,
    step = 0.1;
  if (!paramKey.includes("k")) {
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
          style={{ margin: "0 20px" }}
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
          style={{ width: 60 }}
          value={value}
          onChange={(val) => onChange(val ?? 0)}
        />
      </Col>
    </Row>
  );
}

const layoutOptions = [
  {
    value: "BSM",
    label: "Using BSM algorithm",
  },
  {
    value: "KK",
    label: "Using KK algorithm",
  },
  {
    value: "FR",
    label: "Using FR algorithm",
  },
];

function convertSingleForceParamToParameter(
  singleParam: SingleForceParam,
  scope?: "E" | "V"
): Parameter {
  console.log("singleParam", singleParam);
  return {
    k1: singleParam.k,
    alpha1: singleParam.alpha,
    beta1: singleParam.beta,
    range1: scope === "E" ? 1 : 0, // scope: "V" -> 0, "E" -> 1
    k2: singleParam.k,
    alpha2: singleParam.alpha,
    beta2: singleParam.beta,
    range2: scope === "E" ? 1 : 0, 
    dijMethod: 0, 
    maxIters: 100, 
  };
}

const ParamGroup = ({
  title,
  params,
  paramValues,
  handleParamChange,
  rangeOptionsOverride,
}: {
  title: JSX.Element | string;
  params: attrParamCategory | repParamCategory;
  paramValues: Parameter;
  handleParamChange: (key: string, value: number) => void;
  rangeOptionsOverride?: Array<{ label: string | JSX.Element; value: number }>;
}) => {
  const [ParamGroupFlag, setParamGroupFlag] = useState(true);
  const [ParamDijMethod, setParamDijMethod] = useState(0);
useEffect(() => {
  if ((paramValues.k1===1 && paramValues.alpha1===2) || (paramValues.range1===1 && paramValues.k2===1 && paramValues.alpha2===-1)){
    if (paramValues.dijMethod===4)
    {
      setParamDijMethod(paramValues.dijMethod);
    }
  }
  else{setParamDijMethod(paramValues.dijMethod);}

}, [paramValues]);

  return (
    <div className="para-group" style={{ marginBottom: 10 }}>
      <Card
        size="small"
        title={title}
        style={{ background: "#fafafa", fontSize: "15px" }}
      >
        {/* 渲染slider参数控制 */}
        {params.slider
          .filter((item) => item.key === "k1" || item.key === "alpha1" || item.key === "k2" || item.key === "alpha2")
          .map((item) => (
            <ParamControl
              key={item.key}
              paramKey={item.key}
              value={paramValues[item.key]}
              onChange={(v) => handleParamChange(item.key, v)}
              label={item.title}
            />
          ))}
        {
          params.slider.filter((item) => item.key === "beta1" || item.key === "beta2").map((item) => (
            <Row
              wrap={false}
              align="middle"
              style={{ marginBottom: 10, width: "100%" }}>

              <Col flex="none" style={{ minWidth: 20 }}>
                <i style={{ fontSize: "14px" }}>{item.title}</i>
              </Col>

              {true && (
                <Col flex="none" style={{ minWidth: 20, marginTop: "10px", marginLeft: "5px" }}>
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
                    <Select.Option value={0} >graph-theoretical distance</Select.Option>
                    <Select.Option value={1}>node degree distance</Select.Option>
                    <Select.Option value={2}>betweenness distance</Select.Option>
                    <Select.Option value={3}>page rank distance</Select.Option>
                    <Select.Option value={4}>constant value</Select.Option>
                  </Select>
                </Col>
              )}

              <Col flex="none" style={{ minWidth: 20, marginTop: "10px" }}>
                {(ParamDijMethod===0 || ParamDijMethod===1 || ParamDijMethod===2 || ParamDijMethod===3) ? (
                  <i style={{ fontSize: "14px", marginLeft: "10px", marginBottom: "10px", textAlign: "center" }}>Power</i>
                ) : (
                  null
                )}
                <InputNumber
                  style={{ width: 50, marginLeft: "10px", textAlign: "center" }}
                  value={paramValues[item.key]}
                  onChange={(v) => handleParamChange(item.key, v ?? 0)}
                />
              </Col>

            </Row>
          ))
        }

        <Row
          wrap={false}
          align="middle"
          style={{ marginBottom: 0, width: "100%" }}
        >
          <Col flex="2" style={{ fontSize: "14px", textAlign: "left" }}>
            <i>{params.select[0].title}</i>
            <Select
              style={{
                marginLeft: "17px",
                textAlign: "center",
                fontStyle: "italic",
              }}
              value={paramValues[params.select[0].key]}
              onChange={(value) =>
                handleParamChange(params.select[0].key, value as number)
              }
              options={
                params.select[0].key.includes("range")
                  ? rangeOptionsOverride ?? RANGE_PARAM
                  : DIJ_METHOD_PARAM
              }
            />
          </Col>
        </Row>
      </Card>
    </div>
  );
};
function ParaSelectComponent() {
  const [paramValues, setParamValues] = useState<Parameter>(BSM_LAYOUT_PARAM);
  const [flag, setFlag] = useState(false);
  const [flag2, setFlag2] = useState(false);
  const [activePanel, setActivePanel] = useState<"global" | "local">("global");

  const [layoutMode, setLayoutMode] = useState({
    value: "",
    label: <span style={{color:"#D8D9D9"}}>please select</span>,
  });

  const handleParamChange = (key: string, value: number) => {

  setParamValues({
    ...paramValues,
    [key]: value,
  });
    setLayoutMode({
    value: "Custom",
    label: <>Using user-defined parameters</>,
  });
};


  const handleLocalParamChange = (constraintId: number) => {
    return (key: string, value: number) => {
      graphStore.updateConstraintParam(constraintId, key, value);
    };
  };

  const handleSelectChange = (val: { value: string }) => {
    setFlag(true);
    const mode = val.value;

    switch (mode) {
      case "BSM":
        setParamValues(BSM_LAYOUT_PARAM);
        break;
      case "KK":
        setParamValues(KK_LAYOUT_PARAM);
        // paramValues.maxIters = 80;
        break;
      case "FR":
        setParamValues(FR_LAYOUT_PARAM);
        
        // paramValues.maxIters = 20;
        break;
      default:
        break;
    }
        setLayoutMode({
      value: mode,
      label: (
        <>
          Using {mode} algorithm
          {/* {<b>{mode}</b>} */}
        </>
      ),
    });

  };

  const handleStartClick = () => {
    console.log("handleStartClick11111111111111111111111", paramValues);
    if (graphStore.selectedData === "Use Case 1") {
      graphStore.renderCaseGraph(1, paramValues, []);
      // graphStore.setAnimation(false);
      graphStore.caseType = 1;
    } else if (graphStore.selectedData === "Use Case 2") {
      graphStore.renderCaseGraph(2, paramValues, []);
      // graphStore.setAnimation(false);
      graphStore.caseType = 2;
    } else if (graphStore.selectedData === "Use Case 3") {
      graphStore.renderCaseGraph(3, paramValues, []);
      // graphStore.setAnimation(false);
      graphStore.caseType = 3;
    } else if (graphStore.selectedData === "Use Case 4") {
      graphStore.renderCaseGraph(4, paramValues, []);
      // graphStore.setAnimation(false);
      graphStore.caseType = 4;
    }
    else
      if (graphStore.selectedData) {
        graphStore.caseType = 0;
        if ((paramValues["k1"] === 1) && (paramValues["alpha1"] === 2) && (paramValues["beta1"] === 1) && (paramValues["k2"] === 1) && (paramValues["alpha2"] === -1) && (paramValues["beta2"] === 1))
        {
        graphStore.startCalculate({
                                    k1: 1,
                                    alpha1: 2,
                                    beta1: 0,
                                    range1: 1,
                                    k2: 1,
                                    alpha2: -1,
                                    beta2: 0,
                                    range2: 0,

                                    dijMethod: 0,

                                    maxIters: 320,
                                  }, flag);
        setFlag(false);  
        }
        else{
          graphStore.startCalculate(paramValues, flag);
        setFlag(false);
        }
        
      }
  };

  return (
    <div className="panel-section">
      {activePanel === "local" ? (
        <div>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 8,
              marginTop: 10,
              marginBottom: 10,
              fontFamily: "Arial, sans-serif",
              fontSize: 15,
            }}
          >
            <span>Set basic algorithm</span>
            <Select
              labelInValue
              placeholder="please select"
              value={layoutMode}
              onChange={handleSelectChange}
              options={layoutOptions}
              style={{ width: 100 }}
            />
          </div>

          <ParamGroup
            // title="IFᵃ"
            title="Parameters of Attractive Force Acting in "
            params={paramConfig.attr}
            paramValues={paramValues}
            handleParamChange={handleParamChange}
          />
          <ParamGroup
            title="Set Parameters of Repulsive Force"
            params={paramConfig.rep}
            paramValues={paramValues}
            handleParamChange={handleParamChange}
          />
        </div>
      ) : (
        <div>
          {/* <div className="para-title">Local Force Parameter Configuration</div> */}
          <Divider className="para-second-title" style={{ marginTop: 0 }}>
            <b>Select an Initial Force Parameter Configuration</b>
          </Divider>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 8,
              marginTop: 10,
              marginBottom: 10,
              fontFamily: "Arial, sans-serif",
              fontSize: 15,
            }}
          >
            {/* <span>Set basic algorithm</span> */}
            <Select
              labelInValue
              placeholder="please select"
              value={layoutMode}
              onChange={handleSelectChange}
              options={layoutOptions}
              style={{ width: 240 }}
            />
          </div>
          <div className="para-group">
            <div>
              <Divider
                className="para-second-title"
                style={{ marginTop: 10, marginBottom: 10 }}
              >
                <b>Set Attractive Force Parameters</b>
              </Divider>
              <ParamGroup
                // title="IFᵃ"
                title={
                  <MathJaxContext>
                    <span>Parameters of Attractive Force Acting in <MathJax inline dynamic>{"\\(\\Phi _0^a\\)"}</MathJax></span>
                  </MathJaxContext>
                }
                params={paramConfig.attr}
                paramValues={paramValues}
                handleParamChange={handleParamChange}
                rangeOptionsOverride={(() => {
                  const count = graphStore.constraintsHistory.filter(
                    (c) =>
                      c.forceType === "gravity" ||
                      (c.forceType === "central" && c.direction === "attract")
                  ).length;

                  return [
                    {
                      // --- V² 选项 ---
                      label:
                        count === 0 ? (
                          <MathJaxContext>
                            <span>
                              <MathJax inline dynamic>{`\\(V^2\\)`}</MathJax> (all node pairs)
                            </span>
                          </MathJaxContext>
                        ) : (
                          <MathJaxContext>
                            <span>
                              <MathJax inline dynamic>{`\\(V^2\\)`}</MathJax>
                              <>
                                {
                                  graphStore.constraintsHistory
                                    .filter(
                                      (item) =>
                                        item.forceType === "gravity" ||
                                        (item.forceType === "central" &&
                                          item.direction === "attract")
                                    )
                                    .slice(0, 4)
                                    .map((item, index) => (
                                      <span key={index}>
                                        -{" "}<i>{item.scope === 'V' ? <span><MathJax inline dynamic>{`\\(V_{${index + 1}}^2\\)`}</MathJax></span> : <span><MathJax inline dynamic>{`\\(E_{${index + 1}}\\)`}</MathJax></span>}</i>{" "}
                                      </span>
                                    ))

                                }
                                {/* <i>Φ <sub style={{ fontSize: "0.7em", marginLeft: "-7px" }}>1</sub></i>{" "}
                                -{" "}
                                <i>Φ <sub style={{ fontSize: "0.7em", marginLeft: "-7px" }}>2</sub></i>{" "}
                                -{" "}
                                <i>Φ <sub style={{ fontSize: "0.7em", marginLeft: "-7px" }}>3</sub></i>{" "}
                                -{" "}
                                <i>Φ <sub style={{ fontSize: "0.7em", marginLeft: "-7px" }}>4</sub></i>{" "} */}

                                {count > 4 ? (
                                  <span>- ...</span>
                                ) : null}
                              </>
                            </span>
                          </MathJaxContext>
                        ),
                      value: 0,
                    },
                    {
                      label:
                        count === 0 ? (
                          <MathJaxContext>
                            <span>
                              <MathJax inline dynamic>{`\\(E\\)`}</MathJax> (all edge-connected node pairs)
                            </span>
                          </MathJaxContext>
                        ) : (
                          <MathJaxContext>
                            <span>
                              <MathJax inline dynamic>{`\\(E\\)`}</MathJax>
                              <>
                                {
                                  graphStore.constraintsHistory
                                    .filter(
                                      (item) =>
                                        item.forceType === "gravity" ||
                                        (item.forceType === "central" &&
                                          item.direction === "attract")
                                    )
                                    .slice(0, 4)
                                    .map((item, index) => (
                                      <span key={index}>
                                        -{" "}<i>{item.scope === 'V' ? <span><MathJax inline dynamic>{`\\(V_{${index + 1}}^2\\)`}</MathJax></span> : <span><MathJax inline dynamic>{`\\(E_{${index + 1}}\\)`}</MathJax></span>}</i>{" "}
                                      </span>
                                    ))

                                }
                                {/* <i>Φ <sub style={{ fontSize: "0.7em", marginLeft: "-7px" }}>1</sub></i>{" "}
                                -{" "}
                                <i>Φ <sub style={{ fontSize: "0.7em", marginLeft: "-7px" }}>2</sub></i>{" "}
                                -{" "}
                                <i>Φ <sub style={{ fontSize: "0.7em", marginLeft: "-7px" }}>3</sub></i>{" "}
                                -{" "}
                                <i>Φ <sub style={{ fontSize: "0.7em", marginLeft: "-7px" }}>4</sub></i>{" "} */}

                                {count > 4 ? (
                                  <span>- ...</span>
                                ) : null}
                              </>
                            </span>
                          </MathJaxContext>
                        ),
                      value: 1,
                    },
                  ];
                })()}
              />
              <div>
                {graphStore.constraintsHistory
                  .filter(
                    (item) =>
                      item.forceType === "gravity" ||
                      (item.forceType === "central" &&
                        item.direction === "attract")
                  )
                  .map((item, idx) => (
                    <ParamGroup
                      key={item.id}
                      title={
                        <MathJaxContext>
                          <span>
                            Parameters of{" "}
                            {item.forceType === "gravity"
                              ? "Attractive"
                              : "Central-Attractive"}{" "}
                            Force Acting in{" "}<MathJax inline dynamic>{`\\(\\Phi _{${idx + 1}}^a\\)`}</MathJax>
                          </span>
                        </MathJaxContext>
                      }
                      params={{
                        slider: [
                          {
                            title: (
                              <MathJaxContext>
                                <span>
                                  <MathJax inline dynamic>{`\\(\\lambda _{${idx + 1}}^a\\)`}</MathJax>
                                </span>
                              </MathJaxContext>
                            ),
                            key: "k1",
                          },
                          {
                            title: (
                              <MathJaxContext>
                                <span>
                                  <MathJax inline dynamic>{`\\(\\gamma _{${idx + 1}}^a\\)`}</MathJax>
                                </span>
                              </MathJaxContext>
                            ),
                            key: "alpha1",
                          },
                          {
                            title: (
                              <MathJaxContext>
                                <span>
                                  <MathJax inline dynamic>{`\\(Id_{ij}^a\\)`}</MathJax>
                                </span>
                              </MathJaxContext>
                            ),
                            key: "beta1",
                          },
                        ],
                        select: [
                          {
                            title: (
                              <MathJaxContext>
                                <span>
                                  <MathJax inline dynamic>{`\\(\\Phi _{${idx + 1}}^a\\)`}</MathJax>
                                </span>
                              </MathJaxContext>
                            ),
                            key: "range1",
                          },
                          {
                            title: (
                              <span>
                                <i style={{ fontStyle: "italic" }}>
                                  d<sub>ij</sub>
                                </i>
                              </span>
                            ),
                            key: "dijMethod",
                          },
                        ],
                      }}
                      paramValues={convertSingleForceParamToParameter(
                        item.paramValues,
                        item.forceType === "gravity" ? item.scope : "E",
                      )}
                      handleParamChange={handleLocalParamChange(item.id)}
                      rangeOptionsOverride={[
                        {
                          label: (
                            <MathJaxContext>
                              <span>
                                <MathJax inline dynamic>{`\\(V _{${idx + 1}}^2\\)`}</MathJax>
                              </span>
                            </MathJaxContext>
                          ),
                          value: 0,
                        },
                        {
                          label: (
                            <MathJaxContext>
                              <span>
                                <MathJax inline dynamic>{`\\(E _{${idx + 1}}\\)`}</MathJax>
                              </span>
                            </MathJaxContext>
                          ),
                          value: 1,
                        },
                      ]}
                    />
                  ))}
              </div>

              <Divider
                className="para-second-title"
                style={{ marginTop: 10, marginBottom: 10 }}
              >
                <b>Set Repulsive Force Parameters</b>
              </Divider>
              <ParamGroup
                title={
                  <MathJaxContext>
                    <span>Parameters of Repulsive Force Acting in <MathJax inline dynamic>{"\\(\\Phi _0^r\\)"}</MathJax></span>
                  </MathJaxContext>
                }
                params={paramConfig.rep}
                paramValues={paramValues}
                handleParamChange={handleParamChange}
                rangeOptionsOverride={(() => {
                  const count = graphStore.constraintsHistory.filter(
                    (c) =>
                      c.forceType === "repulsion" ||
                      c.forceType === "collision" ||
                      (c.forceType === "central" && c.direction === "repel")
                  ).length;
                  return [
                    {
                      label:
                        count === 0 ? (
                          <MathJaxContext>
                            <span>
                              <MathJax inline dynamic>{`\\(V^2\\)`}</MathJax> (all node pairs)
                            </span>
                          </MathJaxContext>
                        ) : (
                          <MathJaxContext>
                            <span>
                              <MathJax inline dynamic>{`\\(V^2\\)`}</MathJax>
                              <>
                                {
                                  graphStore.constraintsHistory
                                    .filter(
                                      (item) =>
                                        item.forceType === "repulsion" ||
                                        item.forceType === "collision" ||
                                        (item.forceType === "central" &&
                                          item.direction === "repel")
                                    )
                                    .slice(0, 4)
                                    .map((item, index) => (
                                      <span key={index}>
                                        -{" "}<i>{item.scope === 'V' ? <span><MathJax inline dynamic>{`\\(V_{${index + 1}}^2\\)`}</MathJax></span> : <span><MathJax inline dynamic>{`\\(E_{${index + 1}}\\)`}</MathJax></span>}</i>{" "}
                                      </span>
                                    ))

                                }

                                {count > 4 ? (
                                  <span>- ...</span>
                                ) : null}
                              </>
                            </span>
                          </MathJaxContext>
                        ),
                      value: 0,
                    },
                    {
                      label:
                        count === 0 ? (
                          <MathJaxContext>
                            <span>
                              <MathJax inline dynamic>{`\\(E\\)`}</MathJax> (all edge-connected node pairs)
                            </span>
                          </MathJaxContext>
                        ) : (
                          <MathJaxContext>
                            <span>
                              <MathJax inline dynamic>{`\\(E\\)`}</MathJax>
                              <>
                                {
                                  graphStore.constraintsHistory
                                    .filter(
                                      (item) =>
                                        item.forceType === "repulsion" ||
                                        item.forceType === "collision" ||
                                        (item.forceType === "central" &&
                                          item.direction === "repel")
                                    )
                                    .slice(0, 4)
                                    .map((item, index) => (
                                      <span key={index}>
                                        -{" "}<i>{item.scope === 'V' ? <span><MathJax inline dynamic>{`\\(V_{${index + 1}}^2\\)`}</MathJax></span> : <span><MathJax inline dynamic>{`\\(E_{${index + 1}}\\)`}</MathJax></span>}</i>{" "}
                                      </span>
                                    ))

                                }
                                {count > 4 ? (
                                  <span>- ...</span>
                                ) : null}
                              </>
                            </span>
                          </MathJaxContext>
                        ),
                      value: 1,
                    },
                  ];
                })()}
              />
              <div>
                {graphStore.constraintsHistory
                  .filter(
                    (item) =>
                      item.forceType === "repulsion" ||
                      item.forceType === "collision" ||
                      (item.forceType === "central" &&
                        item.direction === "repel")
                  )
                  .map((item, idx) => (
                    <ParamGroup
                      key={item.id}
                      title={
                        <MathJaxContext>
                          <span>
                            Parameters of{" "}
                            {item.forceType === "repulsion"
                              ? "Repulsive"
                              : item.forceType === "collision"
                                ? "Collisional"
                                : "Central-Repulsive"}{" "}
                            Force Acting in{" "}<MathJax inline dynamic>{`\\(\\Phi _{${idx + 1}}^r\\)`}</MathJax>
                          </span>
                        </MathJaxContext>
                      }
                      params={{
                        slider: [
                          {
                            title: (
                              <MathJaxContext>
                                <span>
                                  <MathJax inline dynamic>{`\\(\\lambda _{${idx + 1}}^r\\)`}</MathJax>
                                </span>
                              </MathJaxContext>
                            ),
                            key: "k2",
                          },
                          {
                            title: (
                              <MathJaxContext>
                                <span>
                                  <MathJax inline dynamic>{`\\(\\gamma _{${idx + 1}}^r\\)`}</MathJax>
                                </span>
                              </MathJaxContext>
                            ),
                            key: "alpha2",
                          },
                          {
                            title: (
                              <MathJaxContext>
                                <span>
                                  <MathJax inline dynamic>{`\\(Id _{ij}^r\\)`}</MathJax>
                                </span>
                              </MathJaxContext>
                            ),
                            key: "beta2",
                          },
                        ],
                        select: [
                          {
                            title: (
                              <MathJaxContext>
                                <span>
                                  <MathJax inline dynamic>{`\\(\\Phi _{${idx + 1}}^r\\)`}</MathJax>
                                </span>
                              </MathJaxContext>
                            ),
                            key: "range2",
                          },
                          {
                            title: (
                              <span>
                                <i style={{ fontStyle: "italic" }}>
                                  d<sub>ij</sub>
                                </i>
                              </span>
                            ),
                            key: "dijMethod",
                          },
                        ],
                      }}
                      paramValues={convertSingleForceParamToParameter(
                        item.paramValues,
                        item.forceType === "central" ? "E" : item.scope,
                      )}
                      handleParamChange={handleLocalParamChange(item.id)}
                      rangeOptionsOverride={[
                        {
                          label: (
                            <MathJaxContext>
                              <span>
                                <MathJax inline dynamic>{`\\(V _{${idx + 1}}^2\\)`}</MathJax>
                              </span>
                            </MathJaxContext>
                          ),
                          value: 0,
                        },
                        {
                          label: (
                            <MathJaxContext>
                              <span>
                                <MathJax inline dynamic>{`\\(E _{${idx + 1}}\\)`}</MathJax>
                              </span>
                            </MathJaxContext>
                          ),
                          value: 1,
                        },
                      ]}
                    />
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}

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
        {/* Set max iters */}
        <div className="para-group">
          <Divider
            className="para-second-title"
            style={{ marginTop: 0, marginBottom: 10 }}
          >
            <b>Set Max Iterations</b>
          </Divider>
          <Row wrap={false} align="middle">
            <Col flex="1">
              <Slider
                min={1}
                max={500}
                step={1}
                value={paramValues.maxIters == 320 ? 300 : paramValues.maxIters}
                onChange={(value) => handleParamChange("maxIters", value)}
                style={{ margin: "0 20px" }}
              />
            </Col>
            <Col flex="0,0,100px">
              <InputNumber
                min={1}
                max={1000}
                style={{ width: 60 }}
                step={1}
                value={paramValues.maxIters == 320 ? 300 : paramValues.maxIters}
                onChange={(value) =>
                  handleParamChange("maxIters", value as number)
                }
              />
            </Col>
          </Row>
        </div>
        <Divider
          className="para-second-title"
          style={{ marginTop: 10, marginBottom: 8 }}
        >
          <b>Set Layout Interaction and Generation Mode</b>
        </Divider>
        <DragPanelComponent />
        <div className="button-group">
          <Button
            type="default"
            onClick={handleStartClick}
            style={{ width: "300px", height: "60px", marginTop: 10, marginRight: 15, fontSize:"18px" }}
          >
            <Spin
              spinning={graphStore.calculateStatus}
              style={{ color: "rgba(255, 255, 255, 0.8)" }}
            />
            {graphStore.calculateStatus ? "Pause" : "​Generate Layout​"}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default observer(ParaSelectComponent);
