import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, ArrowRight, RotateCcw, Award, ArrowLeft } from 'lucide-react';
import { questionBank } from '../data/content';
import { useLanguage } from '../LanguageContext';
import './StudyDocs.css';

export default function PracticeTest() {
  const { topicId } = useParams();
  const { language } = useLanguage();
  const isHi = language === 'hi';
  const questions = questionBank[topicId] || [];
  
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const handleAnswer = (optionIdx) => {
    if (isAnswered) return;
    
    setSelectedOption(optionIdx);
    setIsAnswered(true);
    
    const currentQ = questions[currentIdx];
    const correctIdx = currentQ.correct !== undefined ? currentQ.correct : currentQ.answer;

    if (optionIdx === correctIdx) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(currentIdx + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentIdx(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
    setIsAnswered(false);
  };

  if (questions.length === 0) {
    return (
      <div className="quiz-container">
        <div style={{ textAlign: 'center', padding: '100px 0' }}>
          <h2>{isHi ? 'क्विज़ उपलब्ध नहीं है' : 'Quiz Not Available'}</h2>
          <p>{isHi ? 'इस विषय के लिए अभ्यास प्रश्न अपडेट किए जा रहे हैं। जल्द ही वापस आएं!' : 'Practice questions for this topic are being updated. Check back soon!'}</p>
          <Link to="/gk" className="btn-secondary" style={{ marginTop: '20px', display: 'inline-flex' }}>
            {isHi ? 'GK पर वापस जाएं' : 'Back to GK'}
          </Link>
        </div>
      </div>
    );
  }

  if (showResult) {
    const percentage = (score / questions.length) * 100;
    return (
      <div className="quiz-container">
        <motion.div 
          className="quiz-card score-display"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <Award size={80} color="var(--accent-primary)" style={{ margin: '0 auto 20px' }} />
          <h2>{isHi ? 'परीक्षण संपन्न!' : 'Test Completed!'}</h2>
          <div className="score-number gradient-text">{score} / {questions.length}</div>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>
            {isHi ? 'आपका स्कोर' : 'Your Score'}: {percentage.toFixed(0)}%
            <br />
            {percentage >= 80 
              ? (isHi ? "उत्कृष्ट तैयारी! आप UPSC के लिए तैयार हैं।" : "Excellent preparation! You are UPSC ready.") 
              : percentage >= 50 
                ? (isHi ? "अच्छा प्रयास, लेकिन विवरणों पर अधिक ध्यान देने की आवश्यकता है।" : "Good effort, but needs more focus on details.") 
                : (isHi ? "अधिक अध्ययन की आवश्यकता है। स्पष्टीकरण को फिर से पढ़ें।" : "More study required. Review the explanation again.")}
          </p>
          
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
            <button onClick={resetQuiz} className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <RotateCcw size={18} /> {isHi ? 'पुनः प्रयास करें' : 'Retake Test'}
            </button>
            <Link to={`/study/${topicId}`} className="btn-primary" style={{ textDecoration: 'none' }}>
              {isHi ? 'सामग्री की समीक्षा करें' : 'Review Material'}
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  const currentQ = questions[currentIdx];
  const displayQuestion = isHi ? (currentQ.questionHi || currentQ.question) : (currentQ.questionEn || currentQ.question);
  const displayOptions = isHi ? (currentQ.optionsHi || currentQ.options) : (currentQ.optionsEn || currentQ.options);
  const displayExplanation = isHi ? (currentQ.explanationHi || currentQ.explanation) : (currentQ.explanationEn || currentQ.explanation);
  const correctIdx = currentQ.correct !== undefined ? currentQ.correct : currentQ.answer;

  return (
    <div className="quiz-container">
      <Link 
        to={`/subject/${topicId.split('-')[0]}`} 
        className="btn-secondary" 
        style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '32px', border: 'none', background: 'none', padding: 0 }}
      >
        <ArrowLeft size={18} /> {isHi ? 'रोडमैप पर वापस जाएं' : 'Exit to Roadmap'}
      </Link>

      <div className="quiz-card">
        <div className="quiz-progress">
          <div 
            className="quiz-progress-fill" 
            style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          <span>{isHi ? `प्रश्न ${currentIdx + 1} का ${questions.length}` : `Question ${currentIdx + 1} of ${questions.length}`}</span>
          <span>{isHi ? 'विषय' : 'Topic'}: {currentQ.topic}</span>
        </div>

        <h3 className="question-text">{displayQuestion}</h3>

        <div className="options-grid">
          {displayOptions.map((option, idx) => {
            let className = 'option-btn';
            if (isAnswered) {
              if (idx === correctIdx) className += ' correct';
              else if (idx === selectedOption) className += ' wrong';
            } else if (idx === selectedOption) {
              className += ' selected';
            }

            return (
              <button
                key={idx}
                className={className}
                onClick={() => handleAnswer(idx)}
                disabled={isAnswered}
              >
                <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifySelf: 'center', fontSize: '0.8rem', fontWeight: 700, flexShrink: 0 }}>
                   {String.fromCharCode(65 + idx)}
                </div>
                {option}
                <div style={{ marginLeft: 'auto' }}>
                  {isAnswered && idx === correctIdx && <CheckCircle2 size={20} color="var(--green)" />}
                  {isAnswered && idx === selectedOption && idx !== correctIdx && <XCircle size={20} color="var(--red)" />}
                </div>
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`explanation-box ${selectedOption === correctIdx ? 'success' : 'error'}`}
            style={{ marginTop: '20px', padding: '15px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', borderLeft: `4px solid ${selectedOption === correctIdx ? 'var(--green)' : 'var(--red)'}` }}
          >
            <p style={{ fontWeight: 600, marginBottom: '8px' }}>
              {selectedOption === correctIdx ? (isHi ? 'सही उत्तर!' : 'Correct Answer!') : (isHi ? 'गलत उत्तर' : 'Incorrect Answer')}
            </p>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{displayExplanation}</p>
          </motion.div>
        )}

        <div className="quiz-footer">
          <div style={{ color: 'var(--text-muted)' }}>
            {isAnswered && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                {selectedOption === currentQ.correct 
                  ? (isHi ? "सही! 🌟" : "Correct! 🌟") 
                  : (isHi ? "गलत। सीखते रहें! 📚" : "Incorrect. Keep learning! 📚")}
              </motion.p>
            )}
          </div>
          
          <button 
            className="btn-primary" 
            onClick={nextQuestion}
            disabled={!isAnswered}
            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            {currentIdx + 1 === questions.length 
              ? (isHi ? 'परीक्षण समाप्त करें' : 'Finish Test') 
              : (isHi ? 'अगला प्रश्न' : 'Next Question')}
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
