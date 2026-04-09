import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, Lightbulb, GraduationCap, Clock, AlertCircle } from 'lucide-react';
import { detailedContent, gkCategories, gsCategories } from '../data/content';
import { useLanguage } from '../LanguageContext';
import './StudyDocs.css';

export default function StudyDetail() {
  const { topicId } = useParams();
  const { language } = useLanguage();
  const isHi = language === 'hi';
  
  const allSubjects = [...gkCategories, ...gsCategories];
  let foundChapter = null;
  let foundSubject = null;
  
  for (let subj of allSubjects) {
    const ch = subj.chapters?.find(c => c.id === topicId);
    if (ch) {
      foundChapter = ch;
      foundSubject = subj;
      break;
    }
  }

  const hardcodedContent = detailedContent[topicId];

  if (!hardcodedContent && !foundChapter) {
    return (
      <div className="study-container">
        <div style={{ textAlign: 'center', padding: '100px 0' }}>
          <h2>{isHi ? 'विषय नहीं मिला' : 'Topic Not Found'}</h2>
          <p>{isHi ? 'इस विषय के लिए अध्ययन सामग्री नहीं मिल सकी।' : 'The study material for this topic could not be located.'}</p>
          <Link to="/" className="btn-secondary" style={{ marginTop: '20px', display: 'inline-flex' }}>
            {isHi ? 'होम पर वापस जाएं' : 'Back to Home'}
          </Link>
        </div>
      </div>
    );
  }

  // Use hardcoded if available, else derive from categories
  const displayTitle = isHi 
    ? (hardcodedContent?.titleHi || foundChapter?.titleEn || hardcodedContent?.title || foundChapter?.title)
    : (hardcodedContent?.title || foundChapter?.title);

  const displaySubtitle = isHi
    ? (hardcodedContent?.subtitleHi || foundChapter?.descriptionHi || hardcodedContent?.subtitle || foundChapter?.description)
    : (hardcodedContent?.subtitle || foundChapter?.description);

  const displayCategory = isHi
    ? (foundSubject?.titleEn || foundSubject?.title)
    : (foundSubject?.title);

  const defaultBody = `
    <div class="study-section placeholder-section">
      <div style="background: rgba(255,255,255,0.05); padding: 30px; border-radius: 12px; border: 1px dashed var(--border-color); text-align: center;">
        <h2 style="margin-top: 0;">${isHi ? 'सामग्री जल्द आ रही है' : 'Content Coming Soon'}</h2>
        <p>${isHi 
          ? `हमारे विशेषज्ञ शिक्षक वर्तमान में <strong>${displayTitle}</strong> के लिए विस्तृत अध्ययन मॉड्यूल तैयार कर रहे हैं।`
          : `Our expert educators are currently preparing the detailed study modules for <strong>${displayTitle}</strong>.`}</p>
        <p style="margin-top: 15px;">${isHi
          ? 'इस बीच, आप अन्य अध्यायों के लिए रोडमैप देख सकते हैं या अभ्यास परीक्षण दे सकते हैं।'
          : 'In the meantime, you can explore the roadmap or practice quizzes for other chapters.'}</p>
      </div>
    </div>
  `;
  const displayBody = isHi 
    ? (hardcodedContent?.contentHi || hardcodedContent?.bodyHi || hardcodedContent?.content || hardcodedContent?.body || defaultBody)
    : (hardcodedContent?.content || hardcodedContent?.body || defaultBody);

  const takeaways = isHi 
    ? (hardcodedContent?.takeawaysHi || [`${displayTitle} के लिए मुख्य बिंदुओं की प्रतीक्षा करें।`, "यह खंड UPSC की तैयारी के लिए सबसे महत्वपूर्ण बिंदुओं को उजागर करेगा।"])
    : (hardcodedContent?.takeaways || [`Stay tuned for key takeaways for ${displayTitle}.`, "This section will highlight the most crucial points for UPSC prep."]);

  const returnPath = foundSubject ? `/subject/${foundSubject.id}` : "/";

  return (
    <motion.div 
      className="study-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Link 
        to={returnPath} 
        className="btn-secondary" 
        style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '32px', border: 'none', background: 'none', padding: 0 }}
      >
        <ArrowLeft size={18} /> {isHi ? 'पीछे जाएं' : 'Back to'} {foundSubject ? (isHi ? foundSubject.titleEn : foundSubject.title) : (isHi ? 'रोडमैप' : 'Roadmap')}
      </Link>

      <div className="study-meta">
        <span className="tag tag-orange">{displayCategory}</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Clock size={14} /> {hardcodedContent?.readingTime || 5} {isHi ? 'मिनट' : 'min read'}
        </span>
      </div>

      <h1 className="study-title">{displayTitle}</h1>
      <p className="study-subtitle">{displaySubtitle}</p>

      <div className="study-content" dangerouslySetInnerHTML={{ __html: displayBody }} />

      <div className="key-takeaways">
        <h4><Lightbulb size={20} color="var(--accent-primary)" /> {isHi ? 'UPSC के लिए मुख्य बिंदु' : 'Key Takeaways for UPSC'}</h4>
        <ul>
          {takeaways.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="study-actions" style={{ flexWrap: 'wrap' }}>
        <Link to={`/practice/${topicId}`} className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
          <GraduationCap size={18} />
          {isHi ? 'अभ्यास परीक्षण दें' : 'Take Practice Test'}
        </Link>
        <Link 
          to={returnPath} 
          className="btn-secondary"
          style={{ textDecoration: 'none' }}
        >
          {isHi ? 'अध्याय सूची पर वापस जाएं' : 'Back to Chapter List'}
        </Link>
      </div>
    </motion.div>
  );
}
