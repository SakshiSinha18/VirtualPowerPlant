import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import EnergyNode, { EnergyNodeStatus } from "../components/EnergyNode";
import EnergyFlowArrow from "../components/EnergyFlowArrow";


// Dummy data for each location, now with VPP and Data Center
const locationData = {
  Pune: {
    derStates: [
      { status: "active", prompt: "Solar farm generating 4,200 kWh — optimal conditions", liveData: "Output: 4,200 kWh | Wind: 2,800 kWh" },
      { status: "active", prompt: "Renewable generation exceeds local demand — storing excess", liveData: "Output: 3,800 kWh | Wind: 2,500 kWh" },
      { status: "idle", prompt: "DERs offline due to weather constraints", liveData: "Output: 0 kWh | Wind: 0 kWh" },
      { status: "active", prompt: "Wind turbine output reduced due to low wind speed", liveData: "Output: 4,200 kWh | Wind: 900 kWh" }
    ],
    bessStates: [
      { status: "charging", prompt: "Charging BESS with surplus solar and wind energy", liveData: "Charge: 55% | Capacity: 5 MWh" },
      { status: "active", prompt: "BESS at 80% capacity — ready for dispatch", liveData: "Charge: 80% | Capacity: 5 MWh" },
      { status: "dispatching", prompt: "Discharging BESS to support VPP during peak hours", liveData: "Charge: 68% | Capacity: 5 MWh" },
      { status: "idle", prompt: "BESS idle — awaiting renewable input", liveData: "Charge: 40% | Capacity: 5 MWh" }
    ],
    vppStates: [
      { status: "active", prompt: "VPP aggregating energy from BESS and renewables", liveData: "Total Input: 7,000 kWh" },
      { status: "dispatching", prompt: "VPP dispatching energy to grid and data centers", liveData: "Dispatch: 6,200 kWh" },
      { status: "idle", prompt: "VPP idle — low input from sources", liveData: "Total Input: 0 kWh" },
      { status: "active", prompt: "VPP balancing supply and demand", liveData: "Dispatch: 5,100 kWh" }
    ],
    gridStates: [
      { status: "active", prompt: "Grid demand spike detected — receiving VPP energy", liveData: "Frequency: 49.7 Hz | Demand: 3.2 MW" },
      { status: "dispatching", prompt: "Grid frequency unstable — VPP support active", liveData: "Frequency: 49.2 Hz | Demand: 3.8 MW" },
      { status: "active", prompt: "Grid operating normally — no dispatch required", liveData: "Frequency: 50.0 Hz | Demand: 2.1 MW" },
      { status: "idle", prompt: "Grid congestion high — prioritizing local VPP dispatch", liveData: "Frequency: 49.5 Hz | Demand: 3.5 MW" }
    ],
    dcStates: [
      { status: "active", prompt: "Data center running on VPP power", liveData: "Load: 2.1 MW | CO₂ offset: 1.2 tons" },
      { status: "active", prompt: "Hybrid mode — VPP and grid powering data center", liveData: "Load: 2.3 MW | CO₂ offset: 1.0 tons" },
      { status: "idle", prompt: "Data center on backup — VPP idle", liveData: "Load: 1.8 MW | CO₂ offset: 0.7 tons" },
      { status: "active", prompt: "Data center powered by renewables via VPP", liveData: "Load: 2.0 MW | CO₂ offset: 1.1 tons" }
    ]
  },
  Hyderabad: {
    derStates: [
      { status: "active", prompt: "Solar farm generating 3,900 kWh — sunny day", liveData: "Output: 3,900 kWh | Wind: 2,100 kWh" },
      { status: "active", prompt: "Wind turbine output reduced due to low wind speed", liveData: "Output: 3,900 kWh | Wind: 700 kWh" },
      { status: "idle", prompt: "DERs offline due to weather constraints", liveData: "Output: 0 kWh | Wind: 0 kWh" },
      { status: "active", prompt: "Renewable generation exceeds local demand — storing excess", liveData: "Output: 3,500 kWh | Wind: 2,000 kWh" }
    ],
    bessStates: [
      { status: "charging", prompt: "Charging BESS with surplus solar and wind energy", liveData: "Charge: 60% | Capacity: 4.5 MWh" },
      { status: "active", prompt: "BESS at 75% capacity — ready for dispatch", liveData: "Charge: 75% | Capacity: 4.5 MWh" },
      { status: "dispatching", prompt: "Discharging BESS to support VPP during peak hours", liveData: "Charge: 62% | Capacity: 4.5 MWh" },
      { status: "idle", prompt: "BESS idle — awaiting renewable input", liveData: "Charge: 38% | Capacity: 4.5 MWh" }
    ],
    vppStates: [
      { status: "active", prompt: "VPP aggregating energy from BESS and renewables", liveData: "Total Input: 6,000 kWh" },
      { status: "dispatching", prompt: "VPP dispatching energy to grid and data centers", liveData: "Dispatch: 5,200 kWh" },
      { status: "idle", prompt: "VPP idle — low input from sources", liveData: "Total Input: 0 kWh" },
      { status: "active", prompt: "VPP balancing supply and demand", liveData: "Dispatch: 4,100 kWh" }
    ],
    gridStates: [
      { status: "active", prompt: "Grid demand spike detected — receiving VPP energy", liveData: "Frequency: 49.8 Hz | Demand: 2.9 MW" },
      { status: "dispatching", prompt: "Grid frequency unstable — VPP support active", liveData: "Frequency: 49.3 Hz | Demand: 3.5 MW" },
      { status: "active", prompt: "Grid operating normally — no dispatch required", liveData: "Frequency: 50.1 Hz | Demand: 1.9 MW" },
      { status: "idle", prompt: "Grid congestion high — prioritizing local VPP dispatch", liveData: "Frequency: 49.6 Hz | Demand: 2.7 MW" }
    ],
    dcStates: [
      { status: "active", prompt: "Data center running on VPP power", liveData: "Load: 1.9 MW | CO₂ offset: 1.0 tons" },
      { status: "active", prompt: "Hybrid mode — VPP and grid powering data center", liveData: "Load: 2.0 MW | CO₂ offset: 0.8 tons" },
      { status: "idle", prompt: "Data center on backup — VPP idle", liveData: "Load: 1.5 MW | CO₂ offset: 0.5 tons" },
      { status: "active", prompt: "Data center powered by renewables via VPP", liveData: "Load: 1.8 MW | CO₂ offset: 0.9 tons" }
    ]
  },
  Chennai: {
    derStates: [
      { status: "active", prompt: "Solar farm generating 4,100 kWh — optimal conditions", liveData: "Output: 4,100 kWh | Wind: 2,600 kWh" },
      { status: "active", prompt: "Renewable generation exceeds local demand — storing excess", liveData: "Output: 3,700 kWh | Wind: 2,200 kWh" },
      { status: "idle", prompt: "DERs offline due to weather constraints", liveData: "Output: 0 kWh | Wind: 0 kWh" },
      { status: "active", prompt: "Wind turbine output reduced due to low wind speed", liveData: "Output: 4,100 kWh | Wind: 800 kWh" }
    ],
    bessStates: [
      { status: "charging", prompt: "Charging BESS with surplus solar and wind energy", liveData: "Charge: 58% | Capacity: 4.8 MWh" },
      { status: "active", prompt: "BESS at 78% capacity — ready for dispatch", liveData: "Charge: 78% | Capacity: 4.8 MWh" },
      { status: "dispatching", prompt: "Discharging BESS to support VPP during peak hours", liveData: "Charge: 65% | Capacity: 4.8 MWh" },
      { status: "idle", prompt: "BESS idle — awaiting renewable input", liveData: "Charge: 36% | Capacity: 4.8 MWh" }
    ],
    vppStates: [
      { status: "active", prompt: "VPP aggregating energy from BESS and renewables", liveData: "Total Input: 6,800 kWh" },
      { status: "dispatching", prompt: "VPP dispatching energy to grid and data centers", liveData: "Dispatch: 5,900 kWh" },
      { status: "idle", prompt: "VPP idle — low input from sources", liveData: "Total Input: 0 kWh" },
      { status: "active", prompt: "VPP balancing supply and demand", liveData: "Dispatch: 4,900 kWh" }
    ],
    gridStates: [
      { status: "active", prompt: "Grid demand spike detected — receiving VPP energy", liveData: "Frequency: 49.6 Hz | Demand: 3.0 MW" },
      { status: "dispatching", prompt: "Grid frequency unstable — VPP support active", liveData: "Frequency: 49.1 Hz | Demand: 3.6 MW" },
      { status: "active", prompt: "Grid operating normally — no dispatch required", liveData: "Frequency: 50.2 Hz | Demand: 2.0 MW" },
      { status: "idle", prompt: "Grid congestion high — prioritizing local VPP dispatch", liveData: "Frequency: 49.4 Hz | Demand: 2.8 MW" }
    ],
    dcStates: [
      { status: "active", prompt: "Data center running on VPP power", liveData: "Load: 2.0 MW | CO₂ offset: 1.1 tons" },
      { status: "active", prompt: "Hybrid mode — VPP and grid powering data center", liveData: "Load: 2.2 MW | CO₂ offset: 0.9 tons" },
      { status: "idle", prompt: "Data center on backup — VPP idle", liveData: "Load: 1.6 MW | CO₂ offset: 0.6 tons" },
      { status: "active", prompt: "Data center powered by renewables via VPP", liveData: "Load: 1.9 MW | CO₂ offset: 1.0 tons" }
    ]
  }
};

const statusMap: Record<string, EnergyNodeStatus> = {
  charging: "active"
};


const VppSimulationPage: React.FC = () => {
  const routerLocation = useLocation();
  const [location, setLocation] = useState<"Pune" | "Hyderabad" | "Chennai">("Pune");
  const [step, setStep] = useState(0);

  // On mount, set location from navigation state if present
  useEffect(() => {
    if (routerLocation.state && typeof routerLocation.state === 'object' && 'location' in routerLocation.state) {
      const loc = (routerLocation.state as any).location;
      if (["Pune", "Hyderabad", "Chennai"].includes(loc)) {
        setLocation(loc);
      }
    }
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % locationData[location].derStates.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [location]);

  const der = locationData[location].derStates[step];
  const bess = locationData[location].bessStates[step];
  const vpp = locationData[location].vppStates[step];
  const grid = locationData[location].gridStates[step];
  const dc = locationData[location].dcStates[step];

  return (
    <div style={{
      background: "#181c20",
      minHeight: "100vh",
      padding: "40px 0",
      display: "flex",
      flexDirection: "column",
      alignItems: "center"
    }}>
      <h2 style={{ color: "#fff", marginBottom: 30 }}>VPP Energy Flow Simulation</h2>
      <div style={{ marginBottom: 24 }}>
        <label style={{ color: '#fff', fontWeight: 600, marginRight: 10 }}>Location:</label>
        <select
          value={location}
          onChange={e => { setLocation(e.target.value as any); setStep(0); }}
          style={{ fontSize: 16, padding: '6px 16px', borderRadius: 8 }}
        >
          <option value="Pune">Pune</option>
          <option value="Hyderabad">Hyderabad</option>
          <option value="Chennai">Chennai</option>
        </select>
      </div>
      <div style={{ width: '100%', maxWidth: 900, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0 }}>
        {/* Row 1: DER and BESS side by side */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 24 }}>
          <EnergyNode type="DER" status={der.status as EnergyNodeStatus} prompt={der.prompt} liveData={der.liveData} />
          <EnergyNode type="BESS" status={(statusMap[bess.status as string] || bess.status) as EnergyNodeStatus} prompt={bess.prompt} liveData={bess.liveData} />
        </div>
        {/* Row 2: VPP centered below */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
          <EnergyNode type="VPP" status={vpp.status as EnergyNodeStatus} prompt={vpp.prompt} liveData={vpp.liveData} />
        </div>
        {/* Row 3: Grid and Data Center side by side */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 40, marginTop: 0 }}>
          <EnergyNode type="Grid" status={grid.status as EnergyNodeStatus} prompt={grid.prompt} liveData={grid.liveData} />
          <EnergyNode type="DataCenter" status={dc.status as EnergyNodeStatus} prompt={dc.prompt} liveData={dc.liveData} />
        </div>
      </div>
    </div>
  );
};

export default VppSimulationPage;
