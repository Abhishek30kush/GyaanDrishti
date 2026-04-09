import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { motion } from 'framer-motion';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './InteractiveMap.css';

function createCustomIcon(color) {
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="
      width: 14px;
      height: 14px;
      background: ${color};
      border-radius: 50%;
      border: 3px solid white;
      box-shadow: 0 0 10px ${color}80, 0 2px 8px rgba(0,0,0,0.3);
    "></div>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10],
    popupAnchor: [0, -12]
  });
}

export default function InteractiveMap({ data }) {
  return (
    <motion.div
      className="map-wrapper"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="map-header">
        <h3>{data.title}</h3>
        <p>{data.subtitle}</p>
      </div>

      <div className="map-container">
        <MapContainer
          center={[22.5, 79.0]}
          zoom={5}
          scrollWheelZoom={true}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {data.markers.map((marker, index) => (
            <Marker
              key={index}
              position={[marker.lat, marker.lng]}
              icon={createCustomIcon(marker.color)}
            >
              <Popup>
                <div className="map-popup">
                  <h4 style={{ color: marker.color }}>{marker.name}</h4>
                  <p>{marker.description}</p>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      <div className="map-legend">
        {data.markers.map((marker, index) => (
          <div key={index} className="map-legend-item">
            <div className="map-legend-dot" style={{ background: marker.color }} />
            <span>{marker.name}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
