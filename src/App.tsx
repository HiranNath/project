import React from 'react';
import { ThemeProvider } from './components/ThemeContext';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import VisionMission from './components/VisionMission';
import Achievements from './components/Achievements';
import Portfolio from './components/Portfolio';
import Team from './components/Team';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
// import FireInteractive from './components/FireInteractive'; // <-- REMOVED IMPORT
import './styles/animations.css';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <div className="bg-white dark:bg-gray-900 text-gray-800 dark:text-white overflow-x-hidden">
        <CustomCursor />
        <Header />
        <Hero />
        
        {/* --- REMOVED THE ENTIRE INTERACTIVE GAME SECTION --- */}

        <About />
        <VisionMission />
        <Achievements />
        <Portfolio />
        <Team />
        <Reviews />
        <Contact />
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;