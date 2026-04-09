import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Layers, ArrowRight } from 'lucide-react';
import { gkCategories } from '../data/content';
import { useLanguage } from '../LanguageContext';
import './Topics.css';

export default function GKPage() {
  const { language } = useLanguage();
  const isHi = language === 'hi';

  const t = {
    titleEn: 'General Knowledge',
    titleHi: 'सामान्य ज्ञान',
    subtitleEn: 'Understand every topic interactively with Visual Tools',
    subtitleHi: 'हर विषय को Visual Tools के ज़रिए आसानी से समझें — Interactive तरीके से'
  };

  return (
    <div className="page-container">
      <motion.div
        className="page-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--accent-primary)', marginBottom: '8px' }}>
          <BookOpen size={24} />
        </div>
        <h1>
          <span className="gradient-text">{isHi ? t.titleHi : t.titleEn}</span>
        </h1>
        <p>{isHi ? t.subtitleHi : t.subtitleEn}</p>
      </motion.div>

      <div className="topic-cards-grid">
        {gkCategories.map((cat, index) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
          >
            <Link to={`/subject/${cat.id}`} className="topic-card">
              <div className="topic-card-header">
                <div className="topic-card-icon" style={{
                  background: `${cat.color}15`,
                  color: cat.color
                }}>
                  {cat.icon}
                </div>
                <div className="topic-card-titles">
                  {isHi ? (
                    <>
                      <h3>{cat.titleEn}</h3>
                      <span>{cat.title}</span>
                    </>
                  ) : (
                    <>
                      <h3>{cat.title}</h3>
                      <span>{cat.titleEn}</span>
                    </>
                  )}
                </div>
              </div>
              <p>{cat.description}</p>
              <div className="topic-card-footer">
                <div className="topic-card-meta">
                  <Layers size={14} />
                  <span>{cat.chapters ? cat.chapters.length : 0} Chapters</span>
                </div>
                <div className="topic-visual-badge" style={{
                  background: `${cat.color}15`,
                  color: cat.color
                }}>
                  {isHi ? 'पढ़ना शुरू करें' : 'Study Now'} <ArrowRight size={14} />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
