import React, { useState, useEffect, useCallback, useRef } from 'react';

// Minimal Tesla-inspired energy diagram for EnerMap
const nodeData = [
  {
    id: 'solar', label: 'Solar', value: 2.5, unit: 'MW', color: '#FFB900', icon: '☀️', pos: { x: 15, y: 20 }
  },
  {
    id: 'wind', label: 'Wind', value: 3.2, unit: 'MW', color: '#00BCF2', icon: '🌬️', pos: { x: 85, y: 25 }
  },
  {
    id: 'battery', label: 'BESS', value: 85, unit: '%', color: '#107C10', icon: '🔋', pos: { x: 20, y: 75 }
  },
  {
    id: 'datacenter1', label: 'Data Center 1', value: 4.1, unit: 'MW', color: '#0078D4', icon: '🏢', pos: { x: 75, y: 70 }
  },
  {
    id: 'datacenter2', label: 'Data Center 2', value: 2.8, unit: 'MW', color: '#0078D4', icon: '🏢', pos: { x: 85, y: 75 }
  },
  {
    id: 'grid', label: 'Grid', value: 1.8, unit: 'MW', color: '#8764B8', icon: '⚡', pos: { x: 50, y: 10 }
  },
];

const flows = [
  { from: 'solar', to: 'hub' },
  { from: 'wind', to: 'hub' },
  { from: 'battery', to: 'hub' },
  { from: 'hub', to: 'datacenter1' },
  { from: 'hub', to: 'datacenter2' },
  { from: 'grid', to: 'hub' },
];

const EnergyDiagram = () => {
  const svgRef = useRef(null);
  // Simple animation state for flow
  const [frame, setFrame] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setFrame(f => f + 1), 60);
    return () => clearInterval(t);
  }, []);

  // Helper to get node position in %
  const getPos = (id: string) =>
    id === 'hub' ? { x: 50, y: 50 } : nodeData.find(n => n.id === id)?.pos || { x: 50, y: 50 };

  // Draw a curved path between two nodes
  const getPath = (from: string, to: string) => {
    const a = getPos(from), b = getPos(to);
    const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2 - 10;
    return `M${a.x},${a.y} Q${mx},${my} ${b.x},${b.y}`;
  };

  return (
    <div style={{ position: 'relative', width: '100%', minHeight: 420, background: 'rgba(255,255,255,0.7)', borderRadius: 18, boxShadow: '0 4px 24px #b2dfdb33', margin: 'auto', maxWidth: 700 }}>
      <svg ref={svgRef} viewBox="0 0 100 100" style={{ width: '100%', height: 420, position: 'absolute', top: 0, left: 0 }}>
        {/* Flows */}
        {flows.map((f, i) => (
          <>
            <path key={i} d={getPath(f.from, f.to)} stroke="#00bcf2" strokeWidth="1.2" fill="none" opacity="0.5" />
            {/* Animated dot */}
            <circle>
              <animateMotion dur="2s" repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="linear">
                <mpath xlinkHref={`#${f.from}-${f.to}`} />
              </animateMotion>
            </circle>
          </>
        ))}
      </svg>
      {/* Central hub */}
      <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', width: 110, height: 110, borderRadius: '50%', background: 'linear-gradient(135deg,#0078d4 0%,#43cea2 100%)', boxShadow: '0 8px 32px #43cea288', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 22, border: '4px solid #fff' }}>
        <span style={{ fontSize: 32 }}>⚡</span>
        VPP HUB
      </div>
      {/* Nodes */}
      {nodeData.map(node => (
        <div key={node.id} style={{ position: 'absolute', left: `${node.pos.x}%`, top: `${node.pos.y}%`, transform: 'translate(-50%,-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 2 }}>
          <div style={{ width: 64, height: 64, borderRadius: '50%', background: node.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, color: '#fff', boxShadow: '0 4px 16px #0002', marginBottom: 6, border: '3px solid #fff' }}>{node.icon}</div>
          <div style={{ fontWeight: 600, color: '#333', background: '#fff', borderRadius: 8, padding: '2px 10px', fontSize: 13, boxShadow: '0 2px 8px #b2dfdb33' }}>{node.label}</div>
          <div style={{ fontWeight: 500, color: node.color, background: '#fff', borderRadius: 8, padding: '1px 8px', fontSize: 12, marginTop: 2 }}>{node.value} {node.unit}</div>
        </div>
      ))}
    </div>
  );
};

export default EnergyDiagram;
