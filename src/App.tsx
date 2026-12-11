import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import PageTransition from './components/PageTransition';
import Home from './pages/Home';
import Experience from './pages/Experience';
import Projects from './pages/Projects';
import Publications from './pages/Publications';
import Education from './pages/Education';
import NotFound from './pages/NotFound';
import './index.css';

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    // The old page finishes its exit animation before the new one mounts, so
    // this is the moment to reset scroll: otherwise the new page opens wherever
    // the old one was scrolled to.
    <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
        <Route path="/experience" element={<PageTransition><Experience /></PageTransition>} />
        <Route path="/publications" element={<PageTransition><Publications /></PageTransition>} />
        <Route path="/projects" element={<PageTransition><Projects /></PageTransition>} />
        <Route path="/education" element={<PageTransition><Education /></PageTransition>} />
        <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Router basename={import.meta.env.BASE_URL}>
        <div id="app-container">
          <Navbar />
          <main className="content">
            <AnimatedRoutes />
          </main>
          <footer className="footer">
            <div className="container footer-content">
              <p>&copy; {new Date().getFullYear()} Aditya Tomar</p>
              <p>Made with &hearts; by Aditya, Claude, and Gemini.</p>
            </div>
          </footer>
        </div>
      </Router>
    </MotionConfig>
  );
}

export default App;
