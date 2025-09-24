import React, { useEffect, useState } from 'react';
import { ArrowRight, Shield, Award } from 'lucide-react';
// import FireInteractive from './FireInteractive'; // <-- REMOVE THIS LINE

const Hero: React.FC = () => { // Ensure component is typed
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-red-900/20 to-orange-900/20">
        <div className="fire-particles"></div>
        <div className="floating-sparks"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className={`transform transition-all duration-1500 ${
          mounted ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
        }`}>
          <div className="flex items-center justify-center mb-6">
            <Shield className="w-16 h-16 text-red-500 mr-4" />
            <Award className="w-16 h-16 text-orange-500" />
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-red-400 via-orange-500 to-red-600 bg-clip-text text-transparent">
            Fire Take and Care
          </h1>
          
          <div className="text-2xl md:text-3xl text-gray-300 mb-8 fade-in-delayed">
            <span className="text-red-400 font-semibold">10 Years</span> of Fire Safety Excellence
          </div>
          
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed fade-in-delayed-2">
            Protecting lives and property through comprehensive fire safety consultation, 
            advanced prevention systems, and expert emergency planning solutions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button 
              onClick={scrollToContact}
              className="fire-button group px-8 py-4 bg-gradient-to-r from-red-500 to-orange-600 rounded-full text-white font-semibold text-lg transition-all duration-300 hover:scale-105 cursor-pointer"
            >
              Get Free Consultation
              <ArrowRight className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button className="glass-button px-8 py-4 border-2 border-red-400 text-red-400 rounded-full font-semibold text-lg hover:bg-red-400 hover:text-white transition-all duration-300 cursor-pointer">
              View Our Work
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;