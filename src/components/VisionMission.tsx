import React from 'react';
import { Target, Eye, Heart, Lightbulb } from 'lucide-react';

const VisionMission = () => {
  return (
    <section id="vision" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 fade-in-scroll">
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
            Vision & Mission
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Driving the future of fire safety through innovation, expertise, and unwavering commitment to protection.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Vision Section */}
          <div className="slide-in-left">
            <div className="glass-card h-full flex flex-col p-8 rounded-2xl relative overflow-hidden">
              <div className="vision-particles"></div>
              <div className="relative z-10 flex flex-col flex-grow">
                <div className="flex items-center mb-6">
                  <Eye className="w-12 h-12 text-orange-500 mr-4" />
                  <h3 className="text-3xl font-bold text-white">Our Vision</h3>
                </div>
                <p className="text-gray-300 text-lg leading-relaxed">
                  To be the most trusted and innovative fire safety consultancy, creating a world where 
                  every building, every business, and every community is protected by state-of-the-art 
                  fire prevention and safety systems.
                </p>

                {/* --- IMAGE INSERTED HERE --- */}
                <div className="my-6 flex-shrink-0">
                    <img 
                        src="https://images.unsplash.com/photo-1560264280-88b68371db39?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" // <-- CHANGE THIS PATH
                        alt="A visual representation of our company's vision"
                        className="w-full h-48 object-cover rounded-lg shadow-md"
                    />
                </div>

                {/* Added mt-auto to push this block to the bottom of the card */}
                <div className="space-y-4 mt-auto">
                  <div className="flex items-center">
                    <Lightbulb className="w-6 h-6 text-yellow-500 mr-3" />
                    <span className="text-gray-300">Innovation-driven solutions</span>
                  </div>
                  <div className="flex items-center">
                    <Target className="w-6 h-6 text-red-500 mr-3" />
                    <span className="text-gray-300">Zero-incident environments</span>
                  </div>
                  <div className="flex items-center">
                    <Heart className="w-6 h-6 text-pink-500 mr-3" />
                    <span className="text-gray-300">Community-first approach</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mission Section */}
          <div className="slide-in-right">
            <div className="glass-card h-full flex flex-col p-8 rounded-2xl relative overflow-hidden">
              <div className="mission-glow"></div>
              <div className="relative z-10 flex flex-col flex-grow">
                <div className="flex items-center mb-6">
                  <Target className="w-12 h-12 text-red-500 mr-4" />
                  <h3 className="text-3xl font-bold text-white">Our Mission</h3>
                </div>
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  To deliver comprehensive fire safety solutions through expert consultation, 
                  cutting-edge technology, and personalized service that exceeds client expectations 
                  while ensuring the highest standards of safety and compliance.
                </p>
                
                <div className="space-y-6 mt-auto">
                  <div className="mission-item glass-card p-4 rounded-lg">
                    <h4 className="text-lg font-semibold text-orange-400 mb-2">Expert Consultation</h4>
                    <p className="text-gray-400">Providing specialized knowledge and tailored solutions for every unique challenge.</p>
                  </div>
                  <div className="mission-item glass-card p-4 rounded-lg">
                    <h4 className="text-lg font-semibold text-red-400 mb-2">Advanced Technology</h4>
                    <p className="text-gray-400">Implementing the latest fire detection and prevention technologies.</p>
                  </div>
                  <div className="mission-item glass-card p-4 rounded-lg">
                    <h4 className="text-lg font-semibold text-yellow-400 mb-2">Continuous Support</h4>
                    <p className="text-gray-400">Building lasting partnerships through ongoing maintenance and support.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="mt-20 fade-in-scroll">
          <h3 className="text-3xl font-bold text-center mb-12 text-white">Core Values</h3>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { title: 'Integrity', description: 'Honest and transparent in all our dealings', color: 'text-blue-400' },
              { title: 'Excellence', description: 'Striving for perfection in every project', color: 'text-green-400' },
              { title: 'Innovation', description: 'Embracing new technologies and methods', color: 'text-purple-400' },
              { title: 'Safety First', description: 'Prioritizing protection above all else', color: 'text-red-400' }
            ].map((value, index) => (
              <div key={index} className="glass-card p-6 rounded-xl text-center hover:scale-105 transition-all duration-300">
                <h4 className={`text-xl font-bold mb-3 ${value.color}`}>{value.title}</h4>
                <p className="text-gray-400">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionMission;