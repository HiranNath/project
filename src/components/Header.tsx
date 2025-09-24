import React, { useState, useEffect } from 'react';
import { Menu, X, Flame, Sun, Moon } from 'lucide-react';
import { useTheme } from '../components/ThemeContext';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const scrolledClasses = "bg-gray-100/80 dark:bg-gray-900/95 backdrop-blur-md border-b border-gray-200 dark:border-red-500/20";
  const linkClasses = "text-gray-700 dark:text-white hover:text-red-500 dark:hover:text-red-400 transition-colors capitalize cursor-pointer";

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? scrolledClasses : 'bg-transparent'}`}>
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => scrollToSection('home')}>
            <Flame className="w-8 h-8 text-red-500" />
            <span className="text-xl font-bold text-gray-800 dark:text-white">Fire Take and Care</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {['home', 'about', 'vision', 'achievements', 'portfolio', 'team', 'reviews', 'contact'].map((item) => (
              <button key={item} onClick={() => scrollToSection(item)} className={linkClasses}>
                {item === 'vision' ? 'Vision & Mission' : item}
              </button>
            ))}
            <button onClick={toggleTheme} className="p-2 rounded-full text-gray-700 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700">
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>

          <button className="md:hidden text-gray-800 dark:text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-4 bg-white dark:bg-gray-800/90 rounded-lg p-4 shadow-lg">
            <div className="flex flex-col space-y-4">
              {['home', 'about', 'vision', 'achievements', 'portfolio', 'team', 'reviews', 'contact'].map((item) => (
                <button key={item} onClick={() => scrollToSection(item)} className={`${linkClasses} text-left`}>
                  {item === 'vision' ? 'Vision & Mission' : item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;