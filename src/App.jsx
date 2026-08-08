import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import Contact from './components/Contact';

function App() {
  return (
    <div className="bg-[#030712] text-slate-100 min-h-screen selection:bg-indigo-500/30 selection:text-white">
      {/* Fixed Navigation bar */}
      <Navigation />

      {/* Main Content Sections */}
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Certifications />
        <Achievements />
      </main>

      {/* Footer and Contact */}
      <Contact />
    </div>
  );
}

export default App;
