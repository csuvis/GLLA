import { FloatButton } from "antd";
import { useEffect, useRef, useState } from "react";
import { QuestionCircleOutlined } from "@ant-design/icons";
import { MathJax, MathJaxContext } from "better-react-mathjax";

function HelpInfoComponent() {
  const [showHelp, setShowHelp] = useState(true);
  const helpRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleDocumentClick = () => {
      setShowHelp(false);
    };

    if (showHelp) {
      document.addEventListener("click", handleDocumentClick);
    }

    return () => {
      document.removeEventListener("click", handleDocumentClick);
    };
  }, [showHelp]);

  const handlePanelClick = (e: React.MouseEvent) => {
    setShowHelp(!showHelp);
    e.stopPropagation();
  };

  return (
    <div>
      <FloatButton
        icon={<QuestionCircleOutlined />}
        type="default"
        style={{
          position: "absolute",
          top: 10,
          left: 10,
          zIndex: 1000,
        }}
        onClick={(e) => {
          e.stopPropagation();
          setShowHelp(!showHelp);
        }}
      />
      {showHelp && (
        <div
          ref={helpRef}
          className="help-panel"
          onClick={handlePanelClick}
          style={{
            position: "absolute",
            top: 60,
            left: 10,
            backgroundColor: "rgba(255, 255, 255, 0.95)",
            padding: "16px",
            borderRadius: "8px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            zIndex: 999,
            maxWidth: "610px",
            border: "1px solid #e8e8e8",
            animation: "panelSlide 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
          }}
        >
          <div style={{ fontSize: "16px", lineHeight: "1.6" }}>
            <h4 style={{ marginTop: 0 }}>Quick Help</h4>
            <ul style={{ paddingLeft: "18px" }}>
              <li> <b>GLLA's Unified Parametric Expressions</b>
                <ul style={{ listStyleType: "disc" }}>
                  <li style={{ fontSize: "14px" }}><b>Unified Parametric Expression for Attractive Force</b> <br />
                    <MathJaxContext>
                      <MathJax>
                        {"\\(IF_{}^a = {\\sum\\nolimits_{\\{ i,j\\}  \\in {\\Phi _k^a}} \\lambda  _k^a}\\frac{{||{x_i} - {x_j}|{|^{{\\gamma _k^a}}}}}{{Id_{ij}^{a}}}*{e_{i,j}}\\)"},
                      </MathJax>
                      <span style={{ display: "inline-block", width: "100%", textAlign: "justify" }}>
                       where <MathJax inline dynamic>{"\\(||{x_i} - {x_j}||\\)"}</MathJax> denotes the Euclidean distance between nodes <MathJax inline dynamic>{"\\(i\\)"}</MathJax> and <MathJax inline dynamic>{"\\(j\\)"}</MathJax>, and <MathJax inline dynamic>{"\\(e_{i,j}\\)"}</MathJax> is a unit vector. <MathJax inline dynamic>{"\\(\\Phi _k^a\\)"}</MathJax> represents the acting range of the attractive force. <MathJax inline dynamic>{"\\(\\lambda_k^a\\)"}</MathJax> is a weight coefficient that scales the magnitude of the attractive force. <MathJax inline dynamic>{"\\(\\gamma_k^a\\)"}</MathJax> is the power applied to <MathJax inline dynamic>{"\\(||{x_i} - {x_j}||\\)"}</MathJax>, and can also scale the magnitude of the attractive force. <MathJax inline dynamic>{"\\(I{d_{ij}^a}\\)"}</MathJax> is an improved graph-theoretical distance, which can be the classic graph-theoretical distance, a user-defined constant value, or other related graph-theoretical attributes, such as, node degree distance, betweenness distance, and so on.
                      </span>
                    </MathJaxContext>
                  </li>
                  <li style={{ fontSize: "14px" }}><b>Unified Parametric Expression for Repulsive Force</b> <br />
                    <MathJaxContext>
                      <MathJax>
                        {"\\(IF_{}^r = {\\sum\\nolimits_{\\{ i,j\\}  \\in {\\Phi _k^r}} -\\lambda  _k^r}\\frac{{||{x_i} - {x_j}|{|^{{\\gamma _k^r}}}}}{{Id_{ij}^{r}}}*{e_{i,j}}\\)"},
                      </MathJax>
                      <span style={{ display: "inline-block", width: "100%", textAlign: "justify" }}>where <MathJax inline dynamic>{"\\(||{x_i} - {x_j}||\\)"}</MathJax> denotes the Euclidean distance between nodes <MathJax inline dynamic>{"\\(i\\)"}</MathJax> and <MathJax inline dynamic>{"\\(j\\)"}</MathJax>, and <MathJax inline dynamic>{"\\(e_{i,j}\\)"}</MathJax> is a unit vector. <MathJax inline dynamic>{"\\(\\Phi _k\\)"}</MathJax> represents the acting range of the repulsive force. <MathJax inline dynamic>{"\\(\\lambda_k\\)"}</MathJax> is a weight coefficient that scales the magnitude of the repulsive force. <MathJax inline dynamic>{"\\(\\gamma_k\\)"}</MathJax> is the power applied to <MathJax inline dynamic>{"\\(||{x_i} - {x_j}||\\)"}</MathJax>, and can also scale the magnitude of the repulsive force. <MathJax inline dynamic>{"\\(I{d_{ij}}\\)"}</MathJax> is an improved graph-theoretical distance, which can be the classic graph-theoretical distance, a user-defined constant value, or other related graph-theoretical attributes, such as, node degree distance, betweenness distance, and so on.
                      </span>
                    </MathJaxContext>
                  </li>
                </ul>
              </li>
              <li>
                <b>Interactive Shortcuts</b>
                <ul style={{ listStyleType: "disc" }}>
                  <li style={{ fontSize: "14px" }}>
                    <b>Z</b>: Switch between <b>drag</b> and{" "}
                    <b>lasso</b> modes to interact with the graph layout.
                  </li>
                  <li style={{ fontSize: "14px" }}>
                    <b>X</b>: Switch between <b> dynamic</b> and{" "}
                    <b>static</b> modes to control how the layout is generated.
                  </li>
                </ul>
              </li>
            </ul>
            <p>Click anywhere outside this panel to close it.</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default HelpInfoComponent;
