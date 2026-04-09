import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import InteractiveMap from '../components/InteractiveMap';
import { majorRivers, historicalSites, nationalParks, mountainPasses, majorDams, nuclearPlants, majorPorts, mineralResources } from '../data/content';
import { useLanguage } from '../LanguageContext';

const mapGroups = [
  { key: 'rivers', labelEn: 'Rivers', labelHi: 'नदियाँ', data: majorRivers },
  { key: 'historical', labelEn: 'Historical Sites', labelHi: 'ऐतिहासिक स्थल', data: historicalSites },
  { key: 'parks', labelEn: 'National Parks', labelHi: 'राष्ट्रीय उद्यान', data: nationalParks },
  { key: 'passes', labelEn: 'Mountain Passes', labelHi: 'दर्रे', data: mountainPasses },
  { key: 'dams', labelEn: 'Dams', labelHi: 'बांध', data: majorDams },
  { key: 'nuclear', labelEn: 'Nuclear Plants', labelHi: 'परमाणु संयंत्र', data: nuclearPlants },
  { key: 'ports', labelEn: 'Major Ports', labelHi: 'प्रमुख बंदरगाह', data: majorPorts },
  { key: 'minerals', labelEn: 'Mineral Resources', labelHi: 'खनिज संसाधन', data: mineralResources },
];

export default function MapsPage() {
  const [activeMap, setActiveMap] = useState('rivers');
  const { language } = useLanguage();
  const isHi = language === 'hi';

  const current = mapGroups.find(m => m.key === activeMap);

  return (
    <div className="page-container">
      <motion.div
        className="page-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--purple)', marginBottom: '8px' }}>
          <MapPin size={24} />
        </div>
        <h1>
          Interactive <span className="gradient-text">{isHi ? 'नक्शे' : 'Maps'}</span>
        </h1>
        <p>{isHi 
          ? 'भारत के भूगोल और ऐतिहासिक स्थलों को Map पर Explore करें' 
          : 'Explore India’s geography and historical sites on the map'}</p>
      </motion.div>

      {/* Map Selector Tabs */}
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '32px', flexWrap: 'wrap' }}>
        {mapGroups.map(m => (
          <button
            key={m.key}
            className={activeMap === m.key ? 'btn-primary' : 'btn-secondary'}
            onClick={() => setActiveMap(m.key)}
            style={{ fontSize: '0.85rem', padding: '8px 16px' }}
          >
            {isHi ? m.labelHi : m.labelEn}
          </button>
        ))}
      </div>

      <div className="maps-grid">
        <InteractiveMap data={current.data} />
      </div>
    </div>
  );
}
