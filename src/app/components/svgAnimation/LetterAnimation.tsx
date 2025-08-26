"use client";
import { animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const letters = [
  //A
  "M158.15 189L147.125 153.075H106.7L95.75 189H84.275L118.85 78H135.275L169.85 189H158.15ZM109.85 142.875H144.05L126.95 86.925L109.85 142.875Z",
  //Q
  "M167.425 133.5C167.425 150.8 164.55 164.175 158.8 173.625C153.1 183.075 144.675 188.25 133.525 189.15C142.975 192.5 153.7 194.775 165.7 195.975L163.6 205.95C144.2 203.1 129.1 198.95 118.3 193.5C107.55 188.05 99.875 180.6 95.275 171.15C90.725 161.7 88.45 149.15 88.45 133.5C88.45 95.55 101.625 76.575 127.975 76.575C154.275 76.575 167.425 95.55 167.425 133.5ZM100.45 133.125C100.45 144.875 101.55 154.225 103.75 161.175C105.95 168.075 109.05 173 113.05 175.95C117.1 178.85 122.075 180.3 127.975 180.3C133.825 180.3 138.75 178.85 142.75 175.95C146.8 173.05 149.925 168.2 152.125 161.4C154.325 154.55 155.425 145.375 155.425 133.875C155.425 122.125 154.325 112.8 152.125 105.9C149.925 98.95 146.825 94.025 142.825 91.125C138.825 88.175 133.875 86.7 127.975 86.7C122.075 86.7 117.1 88.15 113.05 91.05C109.05 93.95 105.95 98.825 103.75 105.675C101.55 112.475 100.45 121.625 100.45 133.125Z",
  //U
  "M127.5 190.425C119.1 190.425 112.225 189 106.875 186.15C101.575 183.25 97.625 178.825 95.025 172.875C92.475 166.875 91.2 159.2 91.2 149.85V78H102.75V151.275C102.75 161.275 104.7 168.6 108.6 173.25C112.55 177.9 118.85 180.225 127.5 180.225C136.1 180.225 142.35 177.9 146.25 173.25C150.2 168.6 152.175 161.275 152.175 151.275V78H163.425V149.85C163.425 159.2 162.15 166.875 159.6 172.875C157.1 178.825 153.2 183.25 147.9 186.15C142.65 189 135.85 190.425 127.5 190.425Z",
  //A
  "M158.15 189L147.125 153.075H106.7L95.75 189H84.275L118.85 78H135.275L169.85 189H158.15ZM109.85 142.875H144.05L126.95 86.925L109.85 142.875Z",
  //R
  "M156.15 189L124.575 142.875C122.475 143.025 120.275 143.1 117.975 143.1C113.875 143.1 109.95 142.975 106.2 142.725V189H94.8V79.275C99.25 78.475 103.5 77.875 107.55 77.475C111.6 77.025 115.9 76.8 120.45 76.8C133.75 76.8 143.675 79.55 150.225 85.05C156.825 90.5 160.125 98.675 160.125 109.575C160.175 117.875 158.125 124.675 153.975 129.975C149.825 135.275 143.75 138.975 135.75 141.075L168.825 189H156.15ZM117.675 133.5C128.525 133.5 136.45 131.6 141.45 127.8C146.5 123.95 149.025 117.925 149.025 109.725C149.025 101.775 146.8 95.925 142.35 92.175C137.95 88.375 130.9 86.475 121.2 86.475C115.85 86.475 110.85 86.875 106.2 87.675V133.05C110.6 133.35 114.425 133.5 117.675 133.5Z",
  //I
  "M121.8 189V78H133.35V189H121.8Z",
  //U
  "M127.5 190.425C119.1 190.425 112.225 189 106.875 186.15C101.575 183.25 97.625 178.825 95.025 172.875C92.475 166.875 91.2 159.2 91.2 149.85V78H102.75V151.275C102.75 161.275 104.7 168.6 108.6 173.25C112.55 177.9 118.85 180.225 127.5 180.225C136.1 180.225 142.35 177.9 146.25 173.25C150.2 168.6 152.175 161.275 152.175 151.275V78H163.425V149.85C163.425 159.2 162.15 166.875 159.6 172.875C157.1 178.825 153.2 183.25 147.9 186.15C142.65 189 135.85 190.425 127.5 190.425Z",
  //M
  "M161.15 78H174.95V189H164.075V96.375L132.125 173.625H121.925L89.975 97.2V189H79.1V78H92.9L127.25 161.1L161.15 78Z",
];

export default function LetterAnimation() {
  const [index, setIndex] = useState<number>(0);
  const circles = useRef<(SVGCircleElement | null)[]>([]);
  const paths = useRef<(SVGPathElement | null)[]>([]);
  const nbOfCircles: number = 40;
  const radius: number = 10;

  // Automated animation effect
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setIndex((prevIndex) => (prevIndex + 1) % letters.length);
  //   }, 2000); // Change letter every 2 seconds

  //   return () => clearInterval(interval);
  // }, []);

  // useEffect(() => {
  //   // Last circle starts at: (nbOfCircles - 1) * delay, then animates for duration
  //   const animationDuration = ((nbOfCircles - 1) * 0.025 + 0.2) * 1000 + 200; // +200ms buffer

  //   const interval = setInterval(() => {
  //     setIndex((prevIndex) => {
  //       const nextIndex = prevIndex + 1;
  //       if (nextIndex >= letters.length) {
  //         clearInterval(interval); // Stop the animation when finished
  //         return prevIndex; // Stay on last letter
  //       }
  //       return nextIndex;
  //     });
  //   }, animationDuration);

  //   return () => clearInterval(interval);
  // }, [nbOfCircles]);

  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return; // Don't start interval when paused

    const animationDuration = ((nbOfCircles - 1) * 0.025 + 0.2) * 1000 + 200;

    const interval = setInterval(() => {
      setIndex((prevIndex) => {
        const nextIndex = prevIndex + 1;
        if (nextIndex >= letters.length) {
          clearInterval(interval);
          setIsPaused(true);

          // Resume after 3 seconds (or whatever duration you want)
          setTimeout(() => {
            setIsPaused(false);
            setIndex(0); // Reset to first letter
          }, 2000);

          return prevIndex;
        }
        return nextIndex;
      });
    }, animationDuration);

    return () => clearInterval(interval);
  }, [nbOfCircles, isPaused]);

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
        {
          delay: i * 0.025,
          duration: 0.4, // Faster duration (default is usually 0.6-0.8)
          ease: "easeOut",
        }
      );
    });
  }, [index, nbOfCircles]);
  const hexToNormalizedRgb = (hex: string) => {
    const r = parseInt(hex.substring(1, 3), 16) / 255;
    const g = parseInt(hex.substring(3, 5), 16) / 255;
    const b = parseInt(hex.substring(5, 7), 16) / 255;
    return { r, g, b };
  };

  const targetHexColor = "#1A2A64";
  const { r, g, b } = hexToNormalizedRgb(targetHexColor);

  return (
    <div className="relative">
      <svg
        className="numberAnimation"
        viewBox="0 0 256 256"
        style={{ backgroundColor: "#96b5cf" }}
      >
        <defs>
          <filter id="filter" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceAlpha" stdDeviation={10} result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              colorInterpolationFilters="sRGB" // Add this attribute to correctly interpret the sRGB values
              values={`0 0 0 ${r} 0  0 0 0 ${g} 0  0 0 0 ${b} 0  0 0 0 25 -15`}
              result="filter"
            />
          </filter>
        </defs>
        <g>
          {letters.map((path, i) => {
            return (
              <path
                key={`p_${i}`}
                ref={(ref) => {
                  paths.current[i] = ref;
                }}
                d={path}
                fill="none"
                stroke="none"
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
                fill="white" // Keep this as 'white' for strongest alpha input to blur
              />
            );
          })}
        </g>
      </svg>
      <div className="absolute inset-0 backdrop-blur-sm pointer-events-none"></div>
    </div>
  );
}
