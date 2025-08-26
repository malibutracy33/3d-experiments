"use client";
import { animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const numbers = [
  "M87.9,79.2c1.1-0.4,53.7-39.2,54.9-39.1v180.5",
  "M81.7,85.7c-1.4-67,112.3-55.1,90.2,11.6c-12.6,32-70.6,83.7-88.8,113.7h105.8",
  "M74.8,178.5c3,39.4,63.9,46.7,88.6,23.7c34.3-35.1,5.4-75.8-41.7-77c29.9,5.5,68.7-43.1,36.5-73.7 c-23.4-21.5-76.5-11.1-78.6,25",
  "M161.9,220.8 161.9,41 72.6,170.9 208.2,170.9",
  "M183.2,43.7H92.1l-10,88.3c0,0,18.3-21.9,51-21.9s49.4,32.6,49.4,48.2c0,22.2-9.5,57-52.5,57s-51.4-36.7-51.4-36.7",
];

export default function NumberAnimation() {
  const [index, setIndex] = useState<number>(0);
  const [blurAmount, setBlurAmount] = useState<number>(20);
  const [filterX, setFilterX] = useState<number>(-50);
  const [filterY, setFilterY] = useState<number>(-50);
  const [filterWidth, setFilterWidth] = useState<number>(200);
  const [filterHeight, setFilterHeight] = useState<number>(200);

  const circles = useRef<(SVGCircleElement | null)[]>([]);
  const paths = useRef<(SVGPathElement | null)[]>([]);
  const nbOfCircles: number = 30;
  const radius: number = 20;

  useEffect(() => {
    const currentPath = paths.current[index];
    if (!currentPath) return;

    const length = currentPath.getTotalLength();
    const step = length / nbOfCircles;

    circles.current.forEach((circle, i) => {
      if (!circle) return;

      const point = currentPath.getPointAtLength(i * step);
      animate(
        circle,
        { cx: point.x, cy: point.y },
        { delay: i * 0.025, ease: "easeOut" }
      );
    });
  }, [index, nbOfCircles]);

  return (
    <>
      <div className="numbers">
        {numbers.map((_, i) => {
          return (
            <p
              key={i}
              style={{
                color: i === index ? "red" : "black",
                cursor: "pointer",
              }}
              onClick={() => {
                setIndex(i);
              }}
            >
              {i + 1}
            </p>
          );
        })}
      </div>

      {/* Control Panel */}
      <div
        style={{
          padding: "20px",
          border: "1px solid #ccc",
          marginBottom: "20px",
          display: "flex",
          flexWrap: "wrap",
          gap: "15px",
        }}
      >
        <div>
          <label>Blur Amount: {blurAmount}</label>
          <input
            type="range"
            min="0"
            max="100"
            value={blurAmount}
            onChange={(e) => setBlurAmount(Number(e.target.value))}
          />
        </div>
        <div>
          <label>Filter X: {filterX}%</label>
          <input
            type="range"
            min="-200"
            max="0"
            value={filterX}
            onChange={(e) => setFilterX(Number(e.target.value))}
          />
        </div>
        <div>
          <label>Filter Y: {filterY}%</label>
          <input
            type="range"
            min="-200"
            max="0"
            value={filterY}
            onChange={(e) => setFilterY(Number(e.target.value))}
          />
        </div>
        <div>
          <label>Filter Width: {filterWidth}%</label>
          <input
            type="range"
            min="100"
            max="500"
            value={filterWidth}
            onChange={(e) => setFilterWidth(Number(e.target.value))}
          />
        </div>
        <div>
          <label>Filter Height: {filterHeight}%</label>
          <input
            type="range"
            min="100"
            max="500"
            value={filterHeight}
            onChange={(e) => setFilterHeight(Number(e.target.value))}
          />
        </div>
      </div>

      <svg className="numberAnimation" viewBox="0 0 256 256">
        <defs>
          <filter
            id="filter"
            x={`${filterX}%`}
            y={`${filterY}%`}
            width={`${filterWidth}%`}
            height={`${filterHeight}%`}
          >
            <feGaussianBlur
              in="SourceAlpha"
              stdDeviation={blurAmount}
              result="blur"
            />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 25 -15"
              result="filter"
            />
          </filter>
        </defs>
        <g>
          {numbers.map((path, i) => {
            return (
              <path
                key={`p_${i}`}
                ref={(ref) => {
                  paths.current[i] = ref;
                }}
                d={path}
              />
            );
          })}
        </g>
        <g filter="url(#filter)">
          {[...Array(nbOfCircles)].map((_, i) => {
            return (
              <circle
                key={`c_${i}`}
                ref={(ref) => {
                  circles.current[i] = ref;
                }}
                cx="128"
                cy="128"
                r={radius}
              />
            );
          })}
        </g>
      </svg>
    </>
  );
}
