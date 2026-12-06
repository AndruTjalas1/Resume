import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import About from './pages/About';
import TopBanner from './components/TopBanner';
import BottomBanner from './components/BottomBanner';

function App() {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <Router>
      <div className="App">
        <TopBanner
          navOpen={navOpen}
          onToggleMenu={() => setNavOpen(!navOpen)}
          onCloseMenu={() => setNavOpen(false)}
        />

        {/*===========
        PAGE ROUTES / MAIN CONTENT
        ===========*/}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>

        <BottomBanner />
      </div>
    </Router>
  );
}

export default App;