import React from 'react';
import { Shield, Users, Clock, Award } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-800/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 fade-in-scroll">
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-red-400 to-orange-500 bg-clip-text text-transparent">
            About Fire Take and Care
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Leading fire safety consultancy with over a decade of experience in protecting 
            businesses, institutions, and communities across the region.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 slide-in-left">
            <div className="glass-card p-8 rounded-2xl">
              <h3 className="text-3xl font-bold mb-6 text-white">Our Expertise</h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                Fire Take and Care has been at the forefront of fire safety innovation for over 10 years. 
                We specialize in comprehensive fire risk assessments, cutting-edge prevention systems, 
                emergency response planning, and regulatory compliance consulting.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                Our team of certified professionals has successfully secured hundreds of establishments 
                including shopping complexes, hotels, educational institutions, healthcare facilities, 
                and industrial complexes.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 slide-in-right">
            <div className="glass-card p-6 rounded-xl text-center hover:scale-105 transition-transform duration-300">
              <Shield className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <h4 className="text-xl font-semibold mb-2">Certified Experts</h4>
              <p className="text-gray-400">Licensed fire safety professionals</p>
            </div>
            
            <div className="glass-card p-6 rounded-xl text-center hover:scale-105 transition-transform duration-300">
              <Users className="w-12 h-12 text-orange-500 mx-auto mb-4" />
              <h4 className="text-xl font-semibold mb-2">Trusted Partners</h4>
              <p className="text-gray-400">Building lasting client relationships</p>
            </div>
            
            <div className="glass-card p-6 rounded-xl text-center hover:scale-105 transition-transform duration-300">
              <Clock className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <h4 className="text-xl font-semibold mb-2">24/7 Support</h4>
              <p className="text-gray-400">Emergency response available</p>
            </div>
            
            <div className="glass-card p-6 rounded-xl text-center hover:scale-105 transition-transform duration-300">
              <Award className="w-12 h-12 text-orange-500 mx-auto mb-4" />
              <h4 className="text-xl font-semibold mb-2">Industry Leaders</h4>
              <p className="text-gray-400">Award-winning solutions</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;