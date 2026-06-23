import {
  Button,
  Col,
  InputNumber,
  Radio,
  Row,
  Slider,
  Typography,
  Divider,
  Select,
} from "antd";
import { observer } from "mobx-react";
import React from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import graphStore from "../../store";
import {
  CentralDirectionType,
  ForceType,
  ScopeType,
  SingleForceParam,
} from "../../type/interface";
// import { spawn } from "child_process";
import { MathJax, MathJaxContext } from "better-react-mathjax";

interface LassoPopupProps {
  x: number;
  y: number;
  selectedIds: number[];
  onClose: () => void;
  onConfirm: () => void;
}

let globalConstraintId = 0;

const CoefficientRow = React.memo(
  ({
    label,
    value,
    min = -20,
    max = 20,
    onChange,
  }: {
    label: string | JSX.Element;
    value: number;
    min?: number;
    max?: number;
    onChange: (v: number) => void;
  }) => (
    <Row gutter={8} align="middle" style={{ marginBottom: 10, height: "40px" }}>
      <Col flex="none" style={{ minWidth: 30 }}>
        {label}
      </Col>
      <Col
        flex="1"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Slider
          min={min}
          max={max}
          step={0.1}
          value={value}
          marks={{
            [min ?? 0]: `${min ?? 0}`,
            [(min ?? 0) + ((max ?? 20) - (min ?? 0)) / 2]: `${(min ?? 0) + ((max ?? 20) - (min ?? 0)) / 2
              }`,
            [max ?? 20]: `${max ?? 20}`,
          }}
          onChange={onChange}
          style={{ width: "90%", margin: "0 auto" }}
        />
      </Col>
      <Col span={4} style={{ display: "flex", alignItems: "center" }}>
        <InputNumber
          min={min}
          max={max}
          step={0.1}
          value={value}
          onChange={(v) => onChange(v ?? 0)}
          style={{ width: "100%" }}
        />
      </Col>
    </Row>
  )
);

function LassoParamPopup({
  x,
  y,
  selectedIds,
  onClose,
  onConfirm,
}: LassoPopupProps) {
  const { Text } = Typography;
  const popupRef = useRef<HTMLDivElement>(null);

  const [localId] = useState(() => globalConstraintId++);

  const [devicePixelRatio, setDevicePixelRatio] = useState(
    window.devicePixelRatio || 1
  );

  const dragOffset = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const [position, setPosition] = useState({ x: 0, y: 0 });

  const [ForceCardFlag, setForceCardFlag] = useState(true);
  const [ParamDijMethod, setParamDijMethod] = useState(0);

  const [paramValues, setParamValues] = useState<SingleForceParam>({
    k: 1,
    alpha: 1,
    beta: 1,
  });
  const [forceType, setForceType] = useState<ForceType>("gravity");
  const [scope, setScope] = useState<ScopeType>("V");
  const [direction, setDirection] = useState<CentralDirectionType>("attract");
  const [radius, setRadius] = useState<number>(10);

  const linkCount = graphStore.links.filter(
    (link) =>
      selectedIds.includes(link.source) && selectedIds.includes(link.target)
  ).length;

  useEffect(() => {
    const handleResize = () => {
      setDevicePixelRatio(window.devicePixelRatio || 1);
    };
    window.addEventListener("resize", handleResize);
    window.addEventListener("zoom", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("zoom", handleResize);
    };
  }, []);

  useEffect(() => {
    const ratio = window.devicePixelRatio || 1;
    setDevicePixelRatio(ratio);

    const popupWidth = popupRef.current?.clientWidth || 300;
    const popupHeight = popupRef.current?.clientHeight || 400;
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    const realX = x * ratio * 0.7;
    const realY = y * ratio * 0.7;

    const safeY =
      realY > viewportHeight - popupHeight
        ? realY - popupHeight - 20
        : realY + 20;
    const safeX =
      realX > viewportWidth - popupWidth ? realX - popupWidth - 20 : realX + 20;

    setPosition({ x: safeX, y: safeY });
    // eslint-disable-next-line
  }, [x, y, devicePixelRatio]);

  useEffect(() => {
  
  }, [isDragging]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!popupRef.current) return;
    const rect = popupRef.current.getBoundingClientRect();
    dragOffset.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
    setIsDragging(true);
    document.body.style.userSelect = "none";
  };

  const handleParamChange = useCallback(
    (key: keyof typeof paramValues, value: number) => {
      setParamValues((prev) => ({ ...prev, [key]: value }));
    },
    []
  );
const handleForceTypeChange = (newType: ForceType) => {
  setForceType(newType);

  const defaultParams: Record<ForceType, SingleForceParam> = {
    gravity:   { k: 1, alpha: 1, beta: 1 },
    repulsion: { k: 1, alpha: -1, beta: -1 },
    central:   { k: 1, alpha: 1, beta: 1 },
    collision: { k: 1, alpha: -1, beta: -1 },
    radial:    { k: 1, alpha: 1, beta: 1 },
  };

  setParamValues(defaultParams[newType]);
};
  const handleClick = useCallback(() => {
    console.log("selectedIds", selectedIds);
    const config = {
      id: localId,
      forceType,
      paramValues,
      selectedIds,
      ...(forceType === "gravity" || forceType === "repulsion"
        ? { scope }
        : {}),

      ...(forceType === "central" ? { direction } : {}),
      ...(forceType === "radial" ? { radius } : {}),
      ...(forceType === "collision" ? { scope } : {}),
    };
    console.log("handleClick", config);
    graphStore.addNewConstraints(config);
  }, [forceType, paramValues, scope, direction, radius, localId]);

  const dynamicOptions = useMemo(() => {
    switch (forceType) {
      case "gravity":
      case "repulsion":
        return (
          <div style={{ textAlign: "center", margin: "16px 0" }}>

            <Row wrap={false} align="middle" style={{ marginBottom: 10 }}>
              <Col flex="none" style={{ marginRight: 10, fontSize: "14px" }}>
                {/* {"Φₖ"} */}
                {
                  <MathJaxContext>
                    <span>
                      <MathJax inline dynamic>{`\\(\\Phi _k\\)`}</MathJax>
                    </span>
                  </MathJaxContext>
                }

                <Select
                  style={{
                    marginLeft: "25px",
                    textAlign: "center",
                  }}
                  optionLabelProp="label"
                  value={scope}
                  onChange={(v) => setScope(v as ScopeType)}
                  getPopupContainer={(triggerNode) =>
                    triggerNode.parentElement || document.body
                  }
                  dropdownStyle={{ zIndex: 99999 }}
                >
                  <Select.Option
                    value="V"
                    label={
                      <MathJaxContext>
                        <span>
                          <MathJax inline dynamic>{`\\(V _k^2\\)`}</MathJax> (all node pairs formed by {selectedIds.length} nodes)
                        </span>
                      </MathJaxContext>
                    }
                  >
                    <i>
                      V<sup>2</sup>
                      <sub>k</sub>
                    </i>
                  </Select.Option>
                  <Select.Option
                    value="E"
                    label={
                      <MathJaxContext>
                        <span>
                          <MathJax inline dynamic>{`\\(E _k\\)`}</MathJax> ({linkCount} edge-connected node pairs)
                        </span>
                      </MathJaxContext>
                    }
                  >
                    <i>
                      E<sub>k</sub>
                    </i>
                  </Select.Option>
                </Select>
              </Col>

            </Row>
          </div>
        );
      case "central":
        return (
          <div style={{ textAlign: "left", margin: "16px 0" }}>
            <span style={{ fontFamily: "Arial", marginRight: "10px", fontSize: "14px" }}><i>Direction</i></span>
            <Radio.Group
              value={direction}
              onChange={(e) => setDirection(e.target.value)}
              optionType="button"
              size="small"
            >
              <Radio value="attract" >Attractive</Radio>
              <Radio value="repel" >Repulsive</Radio>
            </Radio.Group>
            <Row wrap={false} align="middle" style={{ marginTop: 10, marginBottom: 10 }}>
              <Col flex="none" style={{ marginRight: 10, fontSize: "14px" }}>
                {/* {"Φₖ"} */}
                {
                  <MathJaxContext>
                    <span>
                      <MathJax inline dynamic>{`\\(\\Phi _k\\)`}</MathJax>
                    </span>
                  </MathJaxContext>
                }

                <Select
                  style={{
                    marginLeft: "25px",
                    textAlign: "center",
                  }}
                  optionLabelProp="label"
                  value={"E"}
                  onChange={(v) => setScope(v as ScopeType)}
                  getPopupContainer={(triggerNode) =>
                    triggerNode.parentElement || document.body
                  }
                  dropdownStyle={{ zIndex: 99999 }}
                >
               
                  <Select.Option
                    value="E"
                    label={
                      <MathJaxContext>
                        <span>
                          <MathJax inline dynamic>{`\\(E _k\\)`}</MathJax> ({linkCount} edge-connected node pairs)
                        </span>
                      </MathJaxContext>
                    }
                  >
                    <i>
                      E<sub>k</sub>
                    </i>
                  </Select.Option>
                </Select>
              </Col>


            </Row>
          </div>
        );
      case "radial":
        return (
          <>
            <Row gutter={16} align="middle" style={{ margin: "16px 0" }}>
              <Col span={6}>
                <Typography.Text>Radius</Typography.Text>
              </Col>
              <Col span={12}>
                <Slider
                  min={1}
                  max={100}
                  value={radius}
                  onChange={(v) => setRadius(v || 10)}
                  tooltip={{ formatter: (v) => `${v}px` }}
                />
              </Col>
              <Col span={6}>
                <InputNumber
                  min={1}
                  max={100}
                  value={radius}
                  onChange={(v) => setRadius(v || 10)}
                  style={{ width: "100%" }}
                />
              </Col>
            </Row>
            <div style={{ textAlign: "center", margin: "16px 0" }}>
              <Row wrap={false} align="middle" style={{ marginBottom: 10 }}>
                <Col flex="none" style={{ marginRight: 10, fontSize: "14px" }}>
                  {/* {"Φₖ"} */}
                  {
                    <MathJaxContext>
                      <span>
                        <MathJax inline dynamic>{`\\(\\Phi _k\\)`}</MathJax>
                      </span>
                    </MathJaxContext>
                  }

                  <Select
                    style={{
                      marginLeft: "25px",
                      textAlign: "center",
                    }}
                    optionLabelProp="label"
                    value={scope}
                    onChange={(v) => setScope(v as ScopeType)}
                    getPopupContainer={(triggerNode) =>
                      triggerNode.parentElement || document.body
                    }
                    dropdownStyle={{ zIndex: 99999 }}
                  >
                    <Select.Option
                      value="V"
                      label={
                        <MathJaxContext>
                          <span>
                            <MathJax inline dynamic>{`\\(V _k^2\\)`}</MathJax> (all node pairs formed by {selectedIds.length} nodes)
                          </span>
                        </MathJaxContext>
                      }
                    >
                      <i>
                        V<sup>2</sup>
                        <sub>k</sub>
                      </i>
                    </Select.Option>
                    <Select.Option
                      value="E"
                      label={
                        <MathJaxContext>
                          <span>
                            <MathJax inline dynamic>{`\\(E _k\\)`}</MathJax> ({linkCount} edge-connected node pairs)
                          </span>
                        </MathJaxContext>
                      }
                    >
                      <i>
                        E<sub>k</sub>
                      </i>
                    </Select.Option>
                  </Select>
                </Col>

              </Row>
            </div>
          </>


        );
      default:
        return (
          <div style={{ textAlign: "center", margin: "16px 0" }}>
            <Row wrap={false} align="middle" style={{ marginBottom: 10 }}>
              <Col flex="none" style={{ marginRight: 10, fontSize: "14px" }}>
                {/* {"Φₖ"} */}
                {
                  <MathJaxContext>
                    <span>
                      <MathJax inline dynamic>{`\\(\\Phi _k\\)`}</MathJax>
                    </span>
                  </MathJaxContext>
                }

                <Select
                  style={{
                    marginLeft: "25px",
                    textAlign: "center",
                  }}
                  optionLabelProp="label"
                  value={scope}
                  onChange={(v) => setScope(v as ScopeType)}
                  getPopupContainer={(triggerNode) =>
                    triggerNode.parentElement || document.body
                  }
                  dropdownStyle={{ zIndex: 99999 }}
                >
                  <Select.Option
                    value="V"
                    label={
                      <MathJaxContext>
                        <span>
                          <MathJax inline dynamic>{`\\(V _k^2\\)`}</MathJax> (all node pairs formed by {selectedIds.length} nodes)
                        </span>
                      </MathJaxContext>
                    }
                  >
                    <i>
                      V<sup>2</sup>
                      <sub>k</sub>
                    </i>
                  </Select.Option>
                </Select>
              </Col>


            </Row>
          </div>
        );
    }
  }, [forceType, scope, direction, radius]);

  return (
    <div
      ref={popupRef}
      className="lasso-popup"
      onMouseDown={handleMouseDown}
      style={{
        position: "fixed",
        left: position.x,
        top: position.y,
        zIndex: 9999,
        background: "white",
        padding: "16px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
        borderRadius: "8px",
        minWidth: 300,
        transform: `scale(${1 / devicePixelRatio})`,
        transformOrigin: "top left",
        pointerEvents: "auto",
      }}
    >
      <Text
        strong
        style={{
          display: "block",
          textAlign: "center",
          width: "100%",
          fontSize: "18px",
        }}
      >
        Selected : {selectedIds.length} nodes, and {linkCount} edges among {selectedIds.length} nodes
      </Text>

      <Divider style={{ marginTop: 10, marginBottom: 0 }}>
        Set Force Type
      </Divider>
      <div
        style={{
          margin: "24px 0",
          textAlign: "center"
        }}
      >
        <Radio.Group
          value={forceType}
          onChange={(e) => handleForceTypeChange(e.target.value)}
          optionType="button"
          buttonStyle="solid"
          style={{}}
        >
          <Radio.Button value="gravity" >
            Attractive
          </Radio.Button>
          <Radio.Button value="repulsion" >
            Repulsive
          </Radio.Button>
          <Radio.Button value="central" >
            Central
          </Radio.Button>
          <Radio.Button value="collision" >
            Collisional
          </Radio.Button>
          <Radio.Button value="radial" >Radial</Radio.Button>
        </Radio.Group>
      </div>
      {/* <Divider style={{marginTop:0, marginBottom:0}}>Select Acting Range</Divider> */}

      <Divider style={{ marginTop: 0, marginBottom: 0 }}>
        Set Parameters for Selected Force
      </Divider>

      <CoefficientRow
        label=
        <MathJaxContext>
          <span>
            <MathJax inline dynamic>{`\\(\\lambda _k\\)`}</MathJax>
          </span>
        </MathJaxContext>

        min={0}
        max={20}
        value={paramValues.k}
        onChange={(v) => handleParamChange("k", v)}
      />
      <CoefficientRow
        label=<MathJaxContext>
          <span>
            <MathJax inline dynamic>{`\\(\\gamma _k\\)`}</MathJax>
          </span>
        </MathJaxContext>
        value={paramValues.alpha}
        onChange={(v) => handleParamChange("alpha", v)}
      />
      <div style={{ marginTop: "20px" }}></div>
      <Row
        wrap={false}
        align="middle"
        style={{ marginBottom: 2, width: "100%" }}>

        <Col flex="none" style={{ minWidth: 20 }}>
          <MathJaxContext>
            <span>
              <MathJax inline dynamic>{`\\(Id _{ij}\\)`}</MathJax>
            </span>
          </MathJaxContext>
        </Col>
        {true && (
          <Col flex="none" style={{ minWidth: 20, marginTop: "10px", marginLeft: "10px" }}>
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
              getPopupContainer={(triggerNode) =>
                triggerNode.parentElement || document.body
              }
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
          {ForceCardFlag ? (
            <i style={{ fontSize: "14px", marginLeft: "10px", marginBottom: "10px", textAlign: "center" }}>Power</i>
          ) : (
            null
          )}
          <InputNumber
            style={{ width: 50, marginLeft: 5 }}
            value={paramValues.beta}
            onChange={(v) => handleParamChange("beta", v ?? 0)}
          />
        </Col>

      </Row>


      {dynamicOptions}
      <Button
        type="primary"
        block
        style={{ marginTop: 0 }}
        onClick={() => {
          handleClick();
          onConfirm();
          onClose();
        }}
      >
        Configure
      </Button>
    </div>
  );
}

export default observer(LassoParamPopup);
