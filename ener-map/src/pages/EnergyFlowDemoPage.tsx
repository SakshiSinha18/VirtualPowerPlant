import React from "react";
import EnergyFlowDiagram from "../components/EnergyFlowDiagram";

const EnergyFlowDemoPage: React.FC = () => (
  <div style={{ background: "#181c20", minHeight: "100vh", padding: 40 }}>
    <h2 style={{ color: "#fff", textAlign: "center", marginBottom: 30 }}>
      Tesla-Style Energy Flow Demo
    </h2>
    <div style={{ display: "flex", justifyContent: "center" }}>
      <EnergyFlowDiagram />
    </div>
  </div>
);

export default EnergyFlowDemoPage;
