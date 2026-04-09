import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import TimelinesPage from './pages/TimelinesPage';
import HierarchyPage from './pages/HierarchyPage';
import ChartsPage from './pages/ChartsPage';
import MapsPage from './pages/MapsPage';
import GKPage from './pages/GKPage';
import GSPage from './pages/GSPage';
import StudyDetail from './pages/StudyDetail';
import PracticeTest from './pages/PracticeTest';
import SubjectHub from './pages/SubjectHub';

export default function App() {
  return (
    <div className="app-layout">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/timelines" element={<TimelinesPage />} />
          <Route path="/hierarchy" element={<HierarchyPage />} />
          <Route path="/charts" element={<ChartsPage />} />
          <Route path="/maps" element={<MapsPage />} />
          <Route path="/gk" element={<GKPage />} />
          <Route path="/gs" element={<GSPage />} />
          <Route path="/subject/:subjectId" element={<SubjectHub />} />
          <Route path="/study/:topicId" element={<StudyDetail />} />
          <Route path="/practice/:topicId" element={<PracticeTest />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
