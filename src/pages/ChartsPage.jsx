import { motion } from 'framer-motion';
import { BarChart3 } from 'lucide-react';
import StatsChart from '../components/StatsChart';
import { budgetData, populationData, gdpGrowthData, literacyData } from '../data/content';
import { useLanguage } from '../LanguageContext';

const charts = [budgetData, populationData, gdpGrowthData, literacyData];

export default function ChartsPage() {
  const { language } = useLanguage();
  const isHi = language === 'hi';

  return (
    <div className="page-container">
      <motion.div
        className="page-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--blue)', marginBottom: '8px' }}>
          <BarChart3 size={24} />
        </div>
        <h1>
          {isHi ? 'चार्ट और' : 'Charts &'} <span className="gradient-text">{isHi ? 'ग्राफ' : 'Graphs'}</span>
        </h1>
        <p>{isHi 
          ? 'भारत की अर्थव्यवस्था, जनसंख्या और विकास को Interactive Charts में देखें' 
          : 'Visualize India’s Economy, Population, and Growth with Interactive Charts'}</p>
      </motion.div>

      <div className="charts-grid">
        {charts.map((chart, index) => (
          <StatsChart key={index} data={chart} />
        ))}
      </div>
    </div>
  );
}
