import React from 'react';
import './DataCenterModal.css'; // Optional: create basic styling

const DataCenterModal = ({ data, onClose }: any) => {
  if (!data) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>{data.name}</h2>
        <p><strong>Location:</strong> {data.city}, {data.state}</p>
        <p><strong>Climate:</strong> {data.climate}</p>
        <p><strong>Terrain:</strong> {data.terrain}</p>
        <p><strong>Feasibility Score:</strong> {data.renewableFeasibility}</p>
        <p><strong>Energy Mix:</strong> Solar {data.energyMix.solar}%, Wind {data.energyMix.wind}%</p>
  <p><strong>Estimated Generation:</strong> {data.estimatedGeneration.min_MW}–{data.estimatedGeneration.max_MW} MW</p>
        <p><strong>BES Feasibility:</strong> {data.besFeasibility}</p>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default DataCenterModal;