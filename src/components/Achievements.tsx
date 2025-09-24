import React, { useState, useEffect } from 'react';
import { Building, Users, Award, Clock } from 'lucide-react';

const Counter = ({ end, duration = 2000, suffix = '' }: { end: number; duration?: number; suffix?: string }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const startTime = Date.now();
    const endTime = startTime + duration;

    const updateCount = () => {
      const now = Date.now();
      const progress = Math.min((now - startTime) / duration, 1);
      setCount(Math.floor(progress * end));

      if (now < endTime) {
        requestAnimationFrame(updateCount);
      }
    };

    updateCount();
  }, [end, duration]);

  return <span>{count}{suffix}</span>;
};

const Achievements = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('achievements');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const stats = [
    {
      icon: Building,
      number: 150,
      suffix: '+',
      label: 'Projects Completed',
      description: 'Shops, Hotels, Colleges & Hospitals',
      color: 'text-red-500'
    },
    {
      icon: Users,
      number: 500,
      suffix: '+',
      label: 'Satisfied Clients',
      description: 'Across various industries',
      color: 'text-orange-500'
    },
    {
      icon: Clock,
      number: 10,
      suffix: '+',
      label: 'Years Experience',
      description: 'Of dedicated service',
      color: 'text-yellow-500'
    },
    {
      icon: Award,
      number: 25,
      suffix: '+',
      label: 'Certifications',
      description: 'Industry recognitions',
      color: 'text-green-500'
    }
  ];

  return (
    <section id="achievements" className="py-20 bg-gray-800/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 fade-in-scroll">
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-red-400 to-orange-500 bg-clip-text text-transparent">
            Our Achievements
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A decade of excellence in fire safety consultation with proven results across diverse industries.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="glass-card p-8 rounded-2xl text-center hover:scale-105 transition-all duration-300 group">
              <div className="achievement-glow"></div>
              <div className="relative z-10">
                <stat.icon className={`w-16 h-16 ${stat.color} mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`} />
                <div className="text-4xl font-bold text-white mb-2">
                  {isVisible ? <Counter end={stat.number} suffix={stat.suffix} /> : '0'}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{stat.label}</h3>
                <p className="text-gray-400">{stat.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Progress Bars */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12 text-white">Service Excellence</h3>
          <div className="space-y-8">
            {[
              { label: 'Fire Risk Assessment', percentage: 98 },
              { label: 'System Installation', percentage: 95 },
              { label: 'Emergency Planning', percentage: 97 },
              { label: 'Compliance Consultation', percentage: 99 }
            ].map((skill, index) => (
              <div key={index} className="skill-bar">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-white font-medium">{skill.label}</span>
                  <span className="text-red-400 font-bold">{skill.percentage}%</span>
                </div>
                <div className="bg-gray-700 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-red-500 to-orange-500 h-3 rounded-full transition-all duration-2000 ease-out"
                    style={{ width: isVisible ? `${skill.percentage}%` : '0%' }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;