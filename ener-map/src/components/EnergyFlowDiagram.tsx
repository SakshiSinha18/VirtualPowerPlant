import React from "react";
import "./EnergyFlowDiagram.css";

const EnergyFlowDiagram: React.FC = () => (
  <svg width="600" height="250" viewBox="0 0 600 250">
    {/* DERs */}
    <g>
      <circle cx="100" cy="80" r="30" fill="#FFD600" stroke="#FFF" strokeWidth="3" />
      <text x="100" y="85" textAnchor="middle" fill="#222" fontWeight="bold">Solar</text>
      <circle cx="100" cy="170" r="30" fill="#00B8D4" stroke="#FFF" strokeWidth="3" />
      <text x="100" y="175" textAnchor="middle" fill="#222" fontWeight="bold">Wind</text>
    </g>
    {/* BESS */}
    <g>
      <rect x="270" y="90" width="60" height="70" rx="15" fill="#263238" stroke="#FFF" strokeWidth="3" />
      <text x="300" y="130" textAnchor="middle" fill="#FFF" fontWeight="bold">BESS</text>
    </g>
    {/* Grid */}
    <g>
      <rect x="480" y="110" width="60" height="40" rx="10" fill="#B0BEC5" stroke="#FFF" strokeWidth="3" />
      <text x="510" y="135" textAnchor="middle" fill="#222" fontWeight="bold">Grid</text>
    </g>
    {/* Animated Arrows */}
    {/* Solar → BESS */}
    <AnimatedArrow x1={130} y1={80} x2={270} y2={125} color="#FFD600" />
    {/* Wind → BESS */}
    <AnimatedArrow x1={130} y1={170} x2={270} y2={125} color="#00B8D4" />
    {/* BESS → Grid */}
    <AnimatedArrow x1={330} y1={125} x2={480} y2={130} color="#00E676" />
  </svg>
);

const AnimatedArrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; color: string }> = ({
  x1, y1, x2, y2, color
}) => (
  <>
    <defs>
      <marker id="arrowhead" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto" markerUnits="strokeWidth">
        <polygon points="0 0, 8 3, 0 6" fill={color} />
      </marker>
    </defs>
    <line
      x1={x1} y1={y1} x2={x2} y2={y2}
      stroke={color}
      strokeWidth="6"
      markerEnd="url(#arrowhead)"
      className="energy-flow-arrow"
    />
    {/* Animated dot */}
    <circle
      className="energy-flow-dot"
      r="7"
      fill={color}
      style={{
        animationDuration: "2s",
        animationTimingFunction: "linear",
        animationIterationCount: "infinite",
        // Custom properties for animation
        // These will be used in the CSS keyframes
        "--x1": x1,
        "--y1": y1,
        "--x2": x2,
        "--y2": y2
      } as React.CSSProperties}
    />
  </>
);

export default EnergyFlowDiagram;
