import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';
import Timeline from '../components/Timeline';
import { indianHistoryTimeline, constitutionTimeline, freedomMovementTimeline, scienceTechTimeline } from '../data/content';
import { useLanguage } from '../LanguageContext';

const timelines = [
  { key: 'history', data: indianHistoryTimeline },
  { key: 'constitution', data: constitutionTimeline },
  { key: 'freedom', data: freedomMovementTimeline },
  { key: 'scitech', data: scienceTechTimeline },
];

export default function TimelinesPage() {
  const [activeTimeline, setActiveTimeline] = useState('history');
  const { language } = useLanguage();
  const isHi = language === 'hi';

  const current = timelines.find(t => t.key === activeTimeline);

  return (
    <div className="page-container">
      <motion.div
        className="page-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--accent-primary)', marginBottom: '8px' }}>
          <Clock size={24} />
        </div>
        <h1>
          <span className="gradient-text">{isHi ? 'इंटरैक्टिव टाइमलाइन' : 'Interactive Timelines'}</span>
        </h1>
        <p>{isHi 
          ? 'इतिहास की प्रमुख घटनाओं को समय-रेखा पर देखें और समझें' 
          : 'Visualize and understand major historical events on an interactive timeline'}</p>
      </motion.div>

      {/* Timeline Selector */}
      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginBottom: '32px', flexWrap: 'wrap' }}>
        {timelines.map(t => (
          <button
            key={t.key}
            className={activeTimeline === t.key ? 'btn-primary' : 'btn-secondary'}
            onClick={() => setActiveTimeline(t.key)}
            style={{ fontSize: '0.9rem' }}
          >
            {t.data.title}
          </button>
        ))}
      </div>

      {/* Current Timeline Title */}
      <div style={{ textAlign: 'center', marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{current.data.title}</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{current.data.subtitle}</p>
      </div>

      <Timeline data={current.data} />
    </div>
  );
}
