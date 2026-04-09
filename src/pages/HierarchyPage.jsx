import { useState } from 'react';
import { motion } from 'framer-motion';
import { GitBranch } from 'lucide-react';
import TreeHierarchy from '../components/TreeHierarchy';
import { governmentStructure, classificationOfLife, judiciaryStructure, constitutionalBodies, defenceStructure } from '../data/content';
import { useLanguage } from '../LanguageContext';

const trees = [
  { key: 'govt', data: governmentStructure },
  { key: 'biology', data: classificationOfLife },
  { key: 'judiciary', data: judiciaryStructure },
  { key: 'bodies', data: constitutionalBodies },
  { key: 'defence', data: defenceStructure },
];

export default function HierarchyPage() {
  const [activeTree, setActiveTree] = useState('govt');
  const { language } = useLanguage();
  const isHi = language === 'hi';

  const current = trees.find(t => t.key === activeTree);

  return (
    <div className="page-container">
      <motion.div
        className="page-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--teal)', marginBottom: '8px' }}>
          <GitBranch size={24} />
        </div>
        <h1>
          <span className="teal-gradient-text">{isHi ? 'संरचना' : 'Tree Hierarchies'}</span>
        </h1>
        <p>{isHi 
          ? 'जटिल संरचनाओं को Tree Diagram में expand करके देखें और समझें' 
          : 'Expand and explore complex structures using interactive Tree Diagrams'}</p>
      </motion.div>

      {/* Tree Selector */}
      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginBottom: '32px', flexWrap: 'wrap' }}>
        {trees.map(t => (
          <button
            key={t.key}
            className={activeTree === t.key ? 'btn-primary' : 'btn-secondary'}
            onClick={() => setActiveTree(t.key)}
            style={{ fontSize: '0.9rem' }}
          >
            {t.data.title}
          </button>
        ))}
      </div>

      {/* Current Tree Title */}
      <div style={{ textAlign: 'center', marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{current.data.title}</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{current.data.subtitle}</p>
      </div>

      <TreeHierarchy data={current.data} />
    </div>
  );
}
