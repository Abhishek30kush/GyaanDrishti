import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, GraduationCap, CheckCircle, Circle } from 'lucide-react';
import { gkCategories, gsCategories } from '../data/content';
import { useLanguage } from '../LanguageContext';
import './SubjectHub.css';

export default function SubjectHub() {
  const { subjectId } = useParams();
  const { language } = useLanguage();
  const isHi = language === 'hi';
  
  // Search in both GK and GS categories
  const subject = gkCategories.find(c => c.id === subjectId) || gsCategories.find(c => c.id === subjectId);
  const isGS = gsCategories.some(c => c.id === subjectId);

  if (!subject) return <div>Subject not found</div>;

  return (
    <motion.div 
      className="subject-hub-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <Link to={isGS ? "/gs" : "/gk"} className="btn-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '32px', border: 'none', background: 'none', padding: 0 }}>
        <ArrowLeft size={18} /> Back to {isGS ? 'GS' : 'GK'}
      </Link>

      <div className="subject-header">
        <span className="subject-badge" style={{ background: `${subject.color}20`, color: subject.color }}>
          {isHi ? 'UPSC परीक्षा की तैयारी' : 'UPSC Exam Prep'}
        </span>
        <h1 className="subject-title">{isHi && subject.titleEn ? subject.titleEn : subject.title} {subject.icon}</h1>
        <p className="subject-subtitle">{subject.description}</p>
      </div>

      <div className="progress-track">
        <div className="progress-bar-wide">
          <div className="progress-fill-wide" style={{ width: '0%' }}></div>
        </div>
        <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>0% Syllabus Completed</div>
      </div>

      <div className="roadmap-container">
        {subject.chapters && subject.chapters.map((chapter, idx) => (
          <motion.div 
            key={chapter.id}
            className="chapter-node"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
          >
            <div className="chapter-card">
              <div className="chapter-info">
                <h3>{idx + 1}. {chapter.title}</h3>
                <p>{chapter.description}</p>
                <div className="topic-pills">
                  {chapter.topics.map(topic => (
                    <span key={topic} className="topic-pill">{topic}</span>
                  ))}
                </div>
              </div>
              <div className="chapter-actions">
                <Link to={`/study/${chapter.id}`} className="btn-primary" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
                  <BookOpen size={16} /> {isHi ? 'स्टडी मटीरियल पढ़ें' : 'Read Study Material'}
                </Link>
                <Link to={`/practice/${chapter.id}`} className="btn-secondary" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
                  <GraduationCap size={16} /> {isHi ? 'क्विज़ लें' : 'Take Quiz'}
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
