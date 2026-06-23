import { Button, Select } from "antd";
import React, { useState, useRef, useEffect } from "react";
import { Carousel } from "antd";
import "./css/CoverComponent version 2.css";
import case13 from "./assert/case1-3.png";
import case4 from "./assert/case4.png";

interface CoverComponentProps {
  onNavigate?: (panelId: number) => void;
}

const options = [
  { label: "Layout", value: 0 },
  { label: "Demo 1", value: 1 },
  { label: "Demo 2", value: 2 },
  { label: "Demo 3", value: 3 },
  { label: "Demo 4", value: 4 },
];

const carouselImages = [case13, case4];

export default function CoverComponent({ onNavigate }: CoverComponentProps) {
  const [selected, setSelected] = useState(0);
  const carouselRef = useRef<any>(null);

  const handleNavigate = () => {
    onNavigate && onNavigate(selected);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (carouselRef.current) {
        if (event.key === "ArrowLeft") {
          carouselRef.current.prev();
        } else if (event.key === "ArrowRight") {
          carouselRef.current.next();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handlePrev = () => {
    carouselRef.current?.prev();
  };

  const handleNext = () => {
    carouselRef.current?.next();
  };

  return (
    <div className="cover-container">
      <div className="cover-content">
        <div className="cover-left-section">
          <div className="cover-title">
            <h1>
              <span className="highlight">GLLA-Layout</span>
            </h1>
            <p style={{ textAlign: "left", fontSize: "30px" }}>
              GLLA is a unified force-directed graph layout framework supporting
              local adjustments required for generating specific graph layouts.
            </p>
          </div>
          <div className="cover-buttons">
            <Select
              value={selected}
              options={options}
              onChange={setSelected}
              size="large"
              style={{
                width: "100%",
                marginBottom: 16,
                textAlign: "center",
                fontSize: "80px",
              }}
              className="first-btn"
            />
            <Button
              type="primary"
              size="large"
              style={{
                width: "100%",
                textAlign: "center",
              }}
              onClick={handleNavigate}
              className="main-btn"
            >
              Get started
            </Button>
          </div>
        </div>
        <div className="cover-right-section">
          <div className="carousel-container">
            <Carousel ref={carouselRef} autoplay dots arrows={false}>
              {carouselImages.map((src, idx) => (
                <div key={idx}>
                  <img
                    src={src}
                    alt={`carousel-${idx}`}
                    style={{
                      width: "100%",
                      height: "auto",
                      borderRadius: 12,
                      objectFit: "contain",
                    }}
                  />
                </div>
              ))}
            </Carousel>

            <div className="carousel-controls">
              <button
                className="carousel-arrow carousel-arrow-left"
                onClick={handlePrev}
                aria-label="Previous slide"
              >
                ‹
              </button>
              <button
                className="carousel-arrow carousel-arrow-right"
                onClick={handleNext}
                aria-label="Next slide"
              >
                ›
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
