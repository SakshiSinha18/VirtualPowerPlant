import React from "react";

export type EnergyNodeStatus = "active" | "idle" | "dispatching" | "offline";

export type EnergyNodeProps = {
  type: "DER" | "BESS" | "VPP" | "Grid" | "DataCenter";
  status: EnergyNodeStatus;
  prompt: string;
  liveData?: string;
};

const icons: Record<string, string> = {
  DER: "☀️🌬️",
  BESS: "🔋",
  VPP: "⚡",
  Grid: "🔌",
  DataCenter: "🏢"
};

const labels: Record<string, string> = {
  DER: "Renewables",
  BESS: "BESS",
  VPP: "VPP",
  Grid: "Grid",
  DataCenter: "Data Center"
};

const statusColors: Record<EnergyNodeStatus, string> = {
  active: "#00E676",
  idle: "#FFD600",
  dispatching: "#2979FF",
  offline: "#B0BEC5"
};

const EnergyNode: React.FC<EnergyNodeProps> = ({ type, status, prompt, liveData }) => (
  <div style={{
    background: "#23272f",
    borderRadius: 16,
    padding: 24,
    minWidth: 200,
    minHeight: 170,
    margin: 8,
    boxShadow: "0 2px 12px #0004",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    position: "relative"
  }}>
    <div style={{ fontSize: 40, marginBottom: 8 }}>{icons[type]}</div>
    <div style={{ fontWeight: 700, color: "#fff", marginBottom: 10 }}>{labels[type]}</div>
    <span style={{
      position: "absolute",
      top: 12,
      right: 18,
      background: statusColors[status],
      color: "#222",
      borderRadius: 8,
      fontWeight: 600,
      fontSize: 13,
      padding: "2px 10px"
    }}>{status.charAt(0).toUpperCase() + status.slice(1)}</span>
    <div style={{ color: "#b0bec5", fontSize: 15, textAlign: "center", margin: "10px 0" }}>{prompt}</div>
    {liveData && <div style={{ color: "#80cbc4", fontSize: 14, marginTop: 8 }}>{liveData}</div>}
  </div>
);

export default EnergyNode;
