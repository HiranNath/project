import React from 'react';
import { Linkedin, Mail, Award, Users } from 'lucide-react';

const Team = () => {
  const teamMembers = [
    {
      name: 'Rajesh Kumar',
      role: 'Founder & CEO',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'With over 15 years in fire safety engineering, Rajesh leads our company with expertise in system design and regulatory compliance.',
      certifications: ['Certified Fire Protection Engineer', 'NFPA Specialist'],
      email: 'rajesh@firetakecare.com'
    },
    {
      name: 'Priya Sharma',
      role: 'Business Partner & CTO',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Priya brings 12 years of experience in fire safety technology and business operations, ensuring innovative solutions for every client.',
      certifications: ['Fire Safety Technology Expert', 'Business Operations Certified'],
      email: 'priya@firetakecare.com'
    }
  ];

  return (
    <section id="team" className="py-20 bg-gray-800/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 fade-in-scroll">
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-red-400 to-orange-500 bg-clip-text text-transparent">
            Meet Our Team
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Expert professionals dedicated to delivering the highest standards of fire safety solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {teamMembers.map((member, index) => (
            <div key={index} className="team-card glass-card p-8 rounded-2xl hover:scale-105 transition-all duration-500 slide-in-up">
              <div className="text-center">
                <div className="relative inline-block mb-6">
                  <img 
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-red-500/30"
                  />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-red-500/20 to-orange-500/20"></div>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-2">{member.name}</h3>
                <p className="text-red-400 font-medium text-lg mb-4">{member.role}</p>
                <p className="text-gray-400 mb-6 leading-relaxed">{member.bio}</p>
                
                <div className="mb-6">
                  <h4 className="text-white font-semibold mb-3 flex items-center justify-center">
                    <Award className="w-5 h-5 mr-2 text-yellow-500" />
                    Certifications
                  </h4>
                  <div className="space-y-2">
                    {member.certifications.map((cert, certIndex) => (
                      <span 
                        key={certIndex}
                        className="inline-block bg-gray-700/50 text-gray-300 px-3 py-1 rounded-full text-sm mr-2 mb-2"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex justify-center space-x-4">
                  <a 
                    href={`mailto:${member.email}`}
                    className="p-3 glass-card rounded-full hover:bg-red-500/20 transition-colors duration-300 cursor-pointer"
                  >
                    <Mail className="w-5 h-5 text-red-400" />
                  </a>
                  <a 
                    href="#"
                    className="p-3 glass-card rounded-full hover:bg-red-500/20 transition-colors duration-300 cursor-pointer"
                  >
                    <Linkedin className="w-5 h-5 text-red-400" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Team Stats */}
        <div className="mt-16 text-center">
          <div className="grid md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="glass-card p-6 rounded-xl">
              <Users className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <div className="text-2xl font-bold text-white mb-2">20+</div>
              <p className="text-gray-400">Team Members</p>
            </div>
            
            <div className="glass-card p-6 rounded-xl">
              <Award className="w-12 h-12 text-orange-500 mx-auto mb-4" />
              <div className="text-2xl font-bold text-white mb-2">50+</div>
              <p className="text-gray-400">Combined Years Experience</p>
            </div>
            
            <div className="glass-card p-6 rounded-xl">
              <Users className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
              <div className="text-2xl font-bold text-white mb-2">100%</div>
              <p className="text-gray-400">Client Satisfaction</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;