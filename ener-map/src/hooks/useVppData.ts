import { useState } from 'react';

// Dummy VPP data hook for simulation
export const useVppData = () => {
  // You can later connect this to real data or props
  const [solarMW] = useState(1.8); // MW
  const [windMW] = useState(0.6); // MW
  const [besCapacity] = useState(2.0); // MWh (if needed, update unit elsewhere)
  const [demandMW] = useState(2.5); // MW

  return { solarMW, windMW, besCapacity, demandMW };
};
