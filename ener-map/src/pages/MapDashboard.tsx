import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import * as L from 'leaflet';

import dataCenters from '../data/dataCenters.json';
import DataCenterModal from '../components/DataCenterModal';

// Fix default marker icon issue
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const MapDashboard = () => {
  const [selectedCenter, setSelectedCenter] = useState<any>(null);
  const navigate = useNavigate();

  return (
    <div style={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'flex-start', width: '100%', minHeight: '100vh' }}>
      <div style={{ width: '80%', marginLeft: '10%', boxShadow: '0 2px 16px rgba(67,206,162,0.07)', borderRadius: '18px', overflow: 'hidden', background: '#fff' }}>
        <MapContainer center={[22.9734, 78.6569]} zoom={5} style={{ height: '100vh', width: '100%' }}>
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
            attribution='&copy; <a href="https://carto.com/attributions">CARTO</a>'
          />
          {dataCenters.map(dc => (
            <Marker
              key={dc.id}
              position={[dc.coordinates.lat, dc.coordinates.lng]}
              eventHandlers={{
                click: () => {
                  navigate('/vpp-simulation', { state: { location: dc.city } });
                },
              }}
            >
              <Popup>
                <strong>{dc.name}</strong><br />
                {dc.city}, {dc.state}
              </Popup>
            </Marker>
          ))}
        </MapContainer>
        <DataCenterModal data={selectedCenter} onClose={() => setSelectedCenter(null)} />
      </div>
    </div>
  );
};

export default MapDashboard;