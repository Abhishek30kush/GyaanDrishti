import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <h3>GyaanDrishti</h3>
          <p>
            सरकारी परीक्षा की तैयारी अब विज़ुअल तरीके से। Timelines, Maps, Charts
            और Tree Diagrams के ज़रिए GK/GS को आसानी से समझें।
          </p>
        </div>

        <div className="footer-col">
          <h4>Visual Tools</h4>
          <ul>
            <li><Link to="/timelines">Timelines</Link></li>
            <li><Link to="/hierarchy">Tree Hierarchy</Link></li>
            <li><Link to="/charts">Charts & Graphs</Link></li>
            <li><Link to="/maps">Interactive Maps</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Subjects</h4>
          <ul>
            <li><Link to="/gk">General Knowledge</Link></li>
            <li><Link to="/gs">General Studies</Link></li>
            <li><Link to="/gk">Indian History</Link></li>
            <li><Link to="/gk">Geography</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Exams</h4>
          <ul>
            <li><a href="#">UPSC CSE</a></li>
            <li><a href="#">SSC CGL</a></li>
            <li><a href="#">Railways</a></li>
            <li><a href="#">State PSC</a></li>
            <li><a href="#">Banking</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 GyaanDrishti. Made with ❤️ for Indian Aspirants.</span>
        <div className="footer-bottom-links">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Contact</a>
        </div>
      </div>
    </footer>
  );
}
