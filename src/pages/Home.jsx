import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, GitBranch, BarChart3, MapPin, Sparkles, ArrowRight, BookOpen, GraduationCap } from 'lucide-react';
import { examCategories } from '../data/content';
import { useLanguage } from '../LanguageContext';
import './Home.css';

const features = [
  {
    icon: <Clock size={28} />,
    title: { en: 'Interactive Timelines', hi: 'इंटरएक्टिव टाइमलाइन' },
    desc: { en: 'View historical events on a timeline. From Ancient to Modern India.', hi: 'इतिहास की घटनाओं को समय-रेखा पर देखें। प्राचीन से आधुनिक भारत तक।' },
    color: '#f97316',
    path: '/timelines'
  },
  {
    icon: <GitBranch size={28} />,
    title: { en: 'Tree Hierarchies', hi: 'ट्री स्ट्रक्चर' },
    desc: { en: 'Structure of Govt, classification of life — understand via Tree Diagrams.', hi: 'सरकार की संरचना, जीवों का वर्गीकरण — Tree Diagram में समझें।' },
    color: '#14b8a6',
    path: '/hierarchy'
  },
  {
    icon: <BarChart3 size={28} />,
    title: { en: 'Charts & Graphs', hi: 'चार्ट और ग्राफ' },
    desc: { en: 'GDP, Budget, Census — visualize data with interactive charts.', hi: 'GDP, बजट, जनगणना — Interactive Charts से Data को विज़ुअल करें।' },
    color: '#3b82f6',
    path: '/charts'
  },
  {
    icon: <MapPin size={28} />,
    title: { en: 'Interactive Maps', hi: 'इंटरएक्टिव मैप्स' },
    desc: { en: 'Rivers of India, historical sites — explore on clickable maps.', hi: 'भारत की नदियाँ, ऐतिहासिक स्थल — Clickable Maps पर Explore करें।' },
    color: '#a78bfa',
    path: '/maps'
  }
];

const stats = [
  { value: '50+', label: { en: 'Visual Topics', hi: 'विज़ुअल विषय' }, color: '#f97316' },
  { value: '8+', label: { en: 'Exam Categories', hi: 'परीक्षा श्रेणियां' }, color: '#14b8a6' },
  { value: '100+', label: { en: 'Data Points', hi: 'डेटा पॉइंट्स' }, color: '#3b82f6' },
  { value: '∞', label: { en: 'Free & Open', hi: 'मुफ्त और ओपन' }, color: '#a78bfa' }
];

export default function Home() {
  const { language } = useLanguage();
  const isHi = language === 'hi';

  const t = {
    heroTitleGovt: isHi ? 'सरकारी परीक्षा' : 'Government Exam',
    heroTitlePrep: isHi ? 'की तैयारी,' : 'Preparation,',
    heroTitleVisual: isHi ? 'दृश्य रूप में' : 'Visualized',
    heroSubtitle: isHi 
      ? 'Timelines, Tree Diagrams, Charts और Maps के ज़रिए GK/GS के कठिन Topics को आसानी से समझें। UPSC, SSC, Railways — हर परीक्षा के लिए।'
      : 'Understand complex GK/GS topics easily using Timelines, Tree Diagrams, Charts, and Maps. For UPSC, SSC, Railways and more.',
    heroQuote: isHi 
      ? '"जो दिखता है, वो याद रहता है" — Visual Learning से बनाएं अपनी तैयारी मज़बूत'
      : '"What you see, you remember" — Strengthen your prep with Visual Learning',
    btnLearn: isHi ? 'सीखना शुरू करें' : 'Start Learning',
    btnBrowse: isHi ? 'GK विषय ब्राउज़ करें' : 'Browse GK Topics',
    badge: isHi ? 'सरकारी परीक्षाओं के लिए विज़ुअल लर्निंग' : 'Visual Learning Platform for Govt Exams',
    
    toolsTitle: isHi ? 'दृश्य उपकरण' : 'Visual Tools',
    toolsSuffix: isHi ? ' जो बनाएं तैयारी आसान' : ' for Easier Prep',
    toolsSub: isHi ? 'हर concept को interact करके समझें, न कि सिर्फ़ पढ़कर' : 'Interact with every concept to understand, not just read',
    
    examsTitle: isHi ? 'हर ' : 'For Every ',
    examsHighlight: isHi ? 'परीक्षा' : 'Exam',
    examsSuffix: isHi ? ' के लिए' : '',
    examsSub: isHi ? 'UPSC से लेकर State PSC तक — सभी सरकारी परीक्षाओं की तैयारी' : 'From UPSC to State PSC — Preparation for all govt exams',
    
    ctaTitle: isHi ? 'आज ही शुरू करें' : 'Start Today',
    ctaHighlight: isHi ? ' अपनी Visual Journey' : ' Your Visual Journey',
    ctaSub: isHi ? 'GK/GS को रटने की ज़रूरत नहीं — देखकर, interact करके, समझकर याद करें।' : 'No need to rote-learn GK/GS — remember by seeing, interacting, and understanding.',
    ctaBtn: isHi ? 'टाइमलाइन देखें' : 'Explore Timelines'
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="home-hero">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="hero-badge">
            <Sparkles size={16} />
            {t.badge}
          </div>
          
          <h1 className="hero-title">
            <span className="gradient-text">{t.heroTitleGovt}</span> {t.heroTitlePrep}{' '}
            <span className="teal-gradient-text">{t.heroTitleVisual}</span>
          </h1>

          <p className="hero-subtitle">
            {t.heroSubtitle}
          </p>

          <p className="hero-hindi">
            {t.heroQuote}
          </p>

          <div className="hero-actions">
            <Link to="/timelines" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
              <BookOpen size={18} />
              {t.btnLearn}
              <ArrowRight size={16} />
            </Link>
            <Link to="/gk" className="btn-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
              <GraduationCap size={18} />
              {t.btnBrowse}
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-2xl)' }}>
          <h2 className="section-title">
            <span className="gradient-text">{t.toolsTitle}</span>{t.toolsSuffix}
          </h2>
          <p className="section-subtitle">
            {t.toolsSub}
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link to={feature.path} className="feature-card" style={{ '--card-accent': feature.color }}>
                <div className="feature-icon" style={{
                  background: `${feature.color}15`,
                  color: feature.color
                }}>
                  {feature.icon}
                </div>
                <h3>{isHi ? feature.title.hi : feature.title.en}</h3>
                <p>{isHi ? feature.desc.hi : feature.desc.en}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="stat-item"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <h3 style={{ color: stat.color }}>{stat.value}</h3>
              <p>{isHi ? stat.label.hi : stat.label.en}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Exam Categories */}
      <section className="exams-section">
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-2xl)' }}>
          <h2 className="section-title">
            {t.examsTitle}<span className="gradient-text">{t.examsHighlight}</span>{t.examsSuffix}
          </h2>
          <p className="section-subtitle">
            {t.examsSub}
          </p>
        </div>

        <div className="exams-grid">
          {examCategories.map((exam, index) => (
            <motion.div
              key={index}
              className="exam-card"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              style={{ borderLeftColor: exam.color, borderLeftWidth: '3px' }}
            >
              <span className="exam-icon">{exam.icon}</span>
              <div className="exam-info">
                <h4>{exam.name}</h4>
                <p>{exam.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <motion.div
          className="cta-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2>
            <span className="gradient-text">{t.ctaTitle}</span>{t.ctaHighlight}
          </h2>
          <p>
            {t.ctaSub}
          </p>
          <Link to="/timelines" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none', position: 'relative' }}>
            {t.ctaBtn}
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
