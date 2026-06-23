import { Button } from "antd";
import React from "react";
import "./css/CoverComponent version 1.css";

interface CoverComponentProps {
  onNavigate: (route: "cover" | "layout" | "case") => void;
}

export default function CoverComponent({ onNavigate }: CoverComponentProps) {
  return (
    <div className="cover-container">
      <div className="cover-content">
        <div className="cover-title" style={{ marginTop: "20%",width:"100%" }}>
          <h1>
            <span className="highlight">GLLA</span>
          </h1>
          <p
            style={{
              // marginLeft: "25%",
              textAlign: "center",
              fontSize: 36,
              fontFamily: "Arial",
              fontWeight: "bold",
              maxWidth: "100%",
              marginBottom: 0,
            }}
          >
            GLLA is a unified force-directed graph layout framework supporting local adjustments.
          </p>
          <p
            style={{
              // marginLeft: "25%",
              textAlign: "center",
              fontSize: 36,
              fontFamily: "Arial",
              fontWeight: "bold",
              maxWidth: "100%",
              marginTop: 10,
              marginBottom:50
              
            }}
          >
          This interactive tool assists users in applying GLLA.
          </p>
        </div>
        <div
          className="cover-buttons"
          style={{
            display: "flex",
            gap: 150,
          }}
        >
          <Button
            type="primary"
            size="large"
            style={{
              width: 240,
              fontFamily: "Arial",
              fontWeight: "bold",
              fontSize: 30,
              height:50
            }}
            onClick={() => onNavigate("layout")}
            className="main-btn"
          >
            Try GLLA
          </Button>
          <Button
            type="primary"
            size="large"
            style={{
              width: 240,
              fontFamily: "Arial",
              fontWeight: "bold",
              fontSize: 30,
              height:50
            }}
            onClick={() => onNavigate("case")}
            className="main-btn"
          >
            Use Cases
          </Button>
        </div>
      </div>
    </div>
  );
}
