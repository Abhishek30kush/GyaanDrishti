import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, BookOpen, Clock, GitBranch, BarChart3, Map, GraduationCap, Sparkles, Globe } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import './Navbar.css';

const navItems = [
  { path: '/', label: 'Home', hiLabel: 'होम', icon: Sparkles },
  { path: '/timelines', label: 'Timelines', hiLabel: 'टाइमलाइन', icon: Clock },
  { path: '/hierarchy', label: 'Hierarchy', hiLabel: 'संरचना', icon: GitBranch },
  { path: '/charts', label: 'Charts', hiLabel: 'चार्ट', icon: BarChart3 },
  { path: '/maps', label: 'Maps', hiLabel: 'नक्शे', icon: Map },
  { path: '/gk', label: 'GK', hiLabel: 'सामान्य ज्ञान', icon: BookOpen },
  { path: '/gs', label: 'GS', hiLabel: 'सामान्य अध्ययन', icon: GraduationCap },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { language, toggleLanguage } = useLanguage();

  return (
    <>
      <nav className="navbar">
        <div className="navbar-inner">
          <Link to="/" className="navbar-logo">
            <div className="navbar-logo-icon">📚</div>
            <div>
              <span className="navbar-logo-text">GyaanDrishti</span>
              <span className="navbar-logo-sub">ज्ञानदृष्टि • Visual Learning</span>
            </div>
          </Link>

          <ul className="navbar-links">
            {navItems.map(({ path, label, hiLabel, icon: Icon }) => (
              <li key={path}>
                <Link
                  to={path}
                  className={location.pathname === path ? 'active' : ''}
                >
                  <Icon size={16} />
                  {language === 'hi' ? hiLabel : label}
                </Link>
              </li>
            ))}
          </ul>

          <div style={{display: 'flex', alignItems: 'center', gap: '16px'}}>
            <button 
              onClick={toggleLanguage}
              className="lang-toggle-btn"
              style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'var(--bg-glass)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', padding: '6px 12px', borderRadius: 'var(--radius-full)', cursor: 'pointer', fontSize: '0.85rem', fontWeight: '600' }}
            >
              <Globe size={14} />
              {language === 'hi' ? 'हिंदी' : 'English'}
            </button>
            <div className="navbar-exam-badge">
              <GraduationCap size={16} />
              All Exams
            </div>
          </div>

          <button
            className="mobile-menu-btn"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <div className={`mobile-nav ${mobileOpen ? 'open' : ''}`}>
        {navItems.map(({ path, label, hiLabel, icon: Icon }) => (
          <Link
            key={path}
            to={path}
            className={location.pathname === path ? 'active' : ''}
            onClick={() => setMobileOpen(false)}
          >
            <Icon size={20} />
            {language === 'hi' ? hiLabel : label}
          </Link>
        ))}
      </div>
    </>
  );
}
