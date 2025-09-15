import React from "react";

const EnergyFlowArrow: React.FC<{ label?: string }> = ({ label }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", margin: "0 12px" }}>
    <svg width="60" height="30">
      <defs>
        <marker id="arrowhead" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto" markerUnits="strokeWidth">
          <polygon points="0 0, 8 3, 0 6" fill="#00E676" />
        </marker>
      </defs>
      <line
        x1="5" y1="15" x2="55" y2="15"
        stroke="#00E676"
        strokeWidth="6"
        markerEnd="url(#arrowhead)"
        style={{ filter: "drop-shadow(0 0 6px #00E67688)" }}
      />
    </svg>
    {label && <div style={{ color: "#00E676", fontWeight: 600, fontSize: 13 }}>{label}</div>}
  </div>
);

export default EnergyFlowArrow;
