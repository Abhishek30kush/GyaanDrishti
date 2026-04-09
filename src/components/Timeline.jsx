import { useState } from 'react';
import { motion } from 'framer-motion';
import './Timeline.css';

export default function Timeline({ data }) {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [activeEra, setActiveEra] = useState('all');

  const eras = ['all', ...new Set(data.items.map(item => item.era))];
  const filteredItems = activeEra === 'all' 
    ? data.items 
    : data.items.filter(item => item.era === activeEra);

  const eraLabels = {
    all: 'सभी',
    ancient: 'प्राचीन',
    classical: 'शास्त्रीय',
    medieval: 'मध्यकालीन',
    colonial: 'औपनिवेशिक',
    freedom: 'स्वतंत्रता',
    modern: 'आधुनिक',
    formation: 'निर्माण',
    implementation: 'कार्यान्वयन',
    amendment: 'संशोधन',
  };

  return (
    <div>
      <div className="timeline-era-filter">
        {eras.map(era => (
          <button
            key={era}
            className={`era-btn ${activeEra === era ? 'active' : ''}`}
            onClick={() => setActiveEra(era)}
          >
            {eraLabels[era] || era}
          </button>
        ))}
      </div>

      <div className="timeline-container">
        <div className="timeline-line" />
        {filteredItems.map((item, index) => (
          <motion.div
            key={index}
            className="timeline-item"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
          >
            <div
              className="timeline-dot"
              style={{ background: item.color }}
            />
            <div
              className={`timeline-card ${expandedIndex === index ? 'expanded' : ''}`}
              style={{ '--card-color': item.color }}
              onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
            >
              <div className="timeline-card" style={{ 
                '--card-color': item.color, 
                border: 'none', 
                padding: 0, 
                background: 'none',
                backdropFilter: 'none'
              }}>
                <div className="timeline-year" style={{ color: item.color }}>
                  {item.year}
                </div>
                <h3>{item.title}</h3>
                <div className="title-en">{item.titleEn}</div>
                {expandedIndex === index && (
                  <p>{item.description}</p>
                )}
                <div className="tags">
                  {item.tags.map((tag, i) => (
                    <span key={i} className="tag" style={{
                      background: `${item.color}20`,
                      color: item.color
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
