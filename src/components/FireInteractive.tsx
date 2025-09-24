import React, { useState, useEffect, useRef, useCallback } from 'react';
import { FireExtinguisher, PlayCircle, ChevronUp, ChevronDown } from 'lucide-react';

type Fire = { id: number; left: string; top: string; active: boolean };

const FireInteractive: React.FC = () => {
  const [extinguisherPos, setExtinguisherPos] = useState({ x: -100, y: -100 });
  const [isGameActive, setIsGameActive] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(true);
  const [fires, setFires] = useState<Fire[]>([]);
  const [sprays, setSprays] = useState<any[]>([]);
  const [message, setMessage] = useState('');
  const [isGameWon, setIsGameWon] = useState(false);

  const animationContainerRef = useRef<HTMLDivElement>(null);

  // Effect to manage global cursor state
  useEffect(() => {
    if (isGameActive) {
      document.body.classList.add('hide-cursor', 'game-active');
    } else {
      document.body.classList.remove('hide-cursor', 'game-active');
    }
    return () => document.body.classList.remove('hide-cursor', 'game-active');
  }, [isGameActive]);

  // Effect to track cursor position
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => setExtinguisherPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('pointermove', handlePointerMove);
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);
  
  // Function to create a fresh set of random fires
  const generateRandomFires = useCallback(() => {
    const newFires = Array.from({ length: 3 }, (_, i) => ({
      id: Date.now() + i,
      left: `${15 + Math.random() * 70}%`,
      top: `${15 + Math.random() * 70}%`,
      active: true,
    }));
    setFires(newFires);
    setIsGameWon(false); // Reset the win flag for the new game
  }, []);

  // Effect to check for the win condition
  useEffect(() => {
    const allFiresOut = fires.length > 0 && fires.every(f => !f.active);
    if (isGameActive && !isGameWon && allFiresOut) {
      setIsGameWon(true);
      setMessage('Fascinating!'); // Step 1: Show the message
    }
  }, [fires, isGameActive, isGameWon]);

  // --- NEW ROBUST LOGIC ---
  // This new effect listens for when the success message appears.
  // It then triggers the collapse action. This prevents state update conflicts.
  useEffect(() => {
    if (message === 'Fascinating!') {
      const timer = setTimeout(() => {
        setIsCollapsed(true); // Step 2: Trigger the collapse (shrink)
        setIsGameActive(false); // Step 3: End the game
      }, 2000); // 2-second delay

      return () => clearTimeout(timer);
    }
  }, [message]);

  // Function to start a new game
  const handleStartClick = () => {
    generateRandomFires();
    setMessage('');
    setIsCollapsed(false);
    setIsGameActive(true);
  };

  const handleExtinguish = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!isGameActive || isGameWon || !animationContainerRef.current) return;

    const rect = animationContainerRef.current.getBoundingClientRect();
    const sprayX = e.clientX - rect.left;
    const sprayY = e.clientY - rect.top;
    
    const newSpray = { id: Date.now(), x: sprayX, y: sprayY };
    setSprays(prev => [...prev, newSpray]);
    setTimeout(() => setSprays(prev => prev.filter(s => s.id !== newSpray.id)), 800);

    setFires(prevFires => prevFires.map(fire => {
      if (!fire.active) return fire;
      const fireElement = document.getElementById(`fire-${fire.id}`);
      if (fireElement) {
        const fireRect = fireElement.getBoundingClientRect();
        const fireCenterX = fireRect.left - rect.left + fireRect.width / 2;
        const fireCenterY = fireRect.top - rect.top + fireRect.height / 2;
        const distance = Math.sqrt(Math.pow(sprayX - fireCenterX, 2) + Math.pow(sprayY - fireCenterY, 2));
        if (distance < 80) return { ...fire, active: false };
      }
      return fire;
    }));
  };

  // Generate initial (but hidden) fires on component mount
  useEffect(() => {
    generateRandomFires();
  }, [generateRandomFires]);


  return (
    <div className="relative w-full max-w-5xl mx-auto rounded-lg shadow-xl border border-gray-700 overflow-hidden">
      <div className="bg-gray-800 dark:bg-gray-900 p-4 flex items-center justify-between cursor-pointer" onClick={isCollapsed ? handleStartClick : () => setIsCollapsed(true)}>
        <h3 className="text-xl font-bold text-white">Interactive Fire Simulation</h3>
        <button className="flex items-center gap-2 text-white px-4 py-2 bg-red-600 rounded-full hover:bg-red-700 transition-colors pointer-events-none">
          {isCollapsed ? (
            <>
              <PlayCircle size={20} /> Start Simulation <ChevronDown size={20} />
            </>
          ) : (
            <>
              <ChevronUp size={20} /> Collapse
            </>
          )}
        </button>
      </div>

      <div className={`transition-all duration-700 ease-in-out grid ${isCollapsed ? 'grid-rows-[0fr]' : 'grid-rows-[1fr]'}`}>
        <div className="overflow-hidden">
          <div
            ref={animationContainerRef}
            className="relative w-full h-[550px] bg-gray-900 flex items-center justify-center"
            onClick={handleExtinguish}
          >
            <div className="absolute w-[60%] h-[80%] building-facade rounded-lg grid grid-cols-3 grid-rows-2 gap-4 p-4">
              {[...Array(6)].map((_, i) => <div key={i} className="building-window rounded-md"></div>)}
            </div>

            {fires.map(fire => (
              <div
                key={fire.id} id={`fire-${fire.id}`}
                className={`fire-container w-24 h-24 ${!fire.active ? 'opacity-0 scale-0' : ''}`}
                style={{ left: fire.left, top: fire.top }}
              >
                <div className="fire-particle w-full h-full" style={{ animationDelay: '-0.2s' }}></div>
                <div className="fire-particle w-3/4 h-3/4 top-1/4 left-1/2 -translate-x-1/2" style={{ animationDelay: '-0.4s' }}></div>
                <div className="fire-particle w-1/2 h-1/2 top-1/2 left-1/2 -translate-x-1/2" style={{ animationDelay: '-0.1s' }}></div>
              </div>
            ))}

            {sprays.map(spray => (
              <div key={spray.id} style={{ left: spray.x, top: spray.y }} className="absolute">
                {[...Array(15)].map((_, i) => (
                  <div
                    key={i} className="spray-burst-particle"
                    style={{'--x': `${(Math.random() - 0.5) * 200}px`, '--y': `${(Math.random() - 0.5) * 200}px`} as React.CSSProperties}
                  ></div>
                ))}
              </div>
            ))}

            {isGameActive && (
              <div
                className="fixed z-[100] pointer-events-none -translate-x-1/2 -translate-y-1/2"
                style={{ left: extinguisherPos.x, top: extinguisherPos.y }}
              >
                <FireExtinguisher className="w-12 h-12 text-red-400 fill-current stroke-white drop-shadow-lg" />
              </div>
            )}

            {message && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 bg-black/70 animate-fade-in z-20">
                <p className="text-6xl font-bold bg-gradient-to-r from-green-300 via-cyan-300 to-indigo-400 bg-clip-text text-transparent animate-pop-in">
                  {message}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FireInteractive;