import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, ArrowRight, Layers } from 'lucide-react';
import { gsCategories } from '../data/content';
import { useLanguage } from '../LanguageContext';
import './Topics.css';

export default function GSPage() {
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
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--teal)', marginBottom: '8px' }}>
          <GraduationCap size={24} />
        </div>
        <h1>
          <span className="teal-gradient-text">{isHi ? 'सामान्य अध्ययन' : 'General Studies'}</span>
        </h1>
        <p>{isHi 
          ? 'UPSC GS Papers I-IV — हर Paper के Topics को Visual तरीके से समझें और पढ़ें' 
          : 'UPSC GS Papers I-IV — Understand and study every topic visually'}</p>
      </motion.div>

      <div className="topic-cards-grid">
        {gsCategories.map((cat, index) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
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
                  Study Now <ArrowRight size={14} />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
