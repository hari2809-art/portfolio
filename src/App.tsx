import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { ParticleBackground } from './components/ParticleBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { ResumeSection } from './components/ResumeSection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <div className="relative min-h-screen flex flex-col bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text selection:bg-accent/20 selection:text-accent transition-colors duration-300">
        
        {/* Lightweight interactive particle background */}
        <ParticleBackground />

        {/* Sticky navigation bar with active tracking & theme switch */}
        <Navbar />

        {/* Main Content Area */}
        <main className="flex-1 relative z-10">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <Certifications />
          <ResumeSection />
          <Contact />
        </main>

        {/* Minimal Editorial Footer */}
        <Footer />
        
      </div>
    </ThemeProvider>
  );
};

export default App;
