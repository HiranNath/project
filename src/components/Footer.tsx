import React from 'react';
import { Flame, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="container mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <Flame className="w-8 h-8 text-red-500" />
              <span className="text-xl font-bold text-white">Fire Take and Care</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Leading fire safety consultancy with 10+ years of experience in protecting 
              lives and property through innovative fire prevention solutions.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="social-icon p-3 glass-card rounded-full hover:bg-red-500/20 transition-colors duration-300 cursor-pointer">
                <Facebook className="w-5 h-5 text-red-400" />
              </a>
              <a href="#" className="social-icon p-3 glass-card rounded-full hover:bg-red-500/20 transition-colors duration-300 cursor-pointer">
                <Twitter className="w-5 h-5 text-red-400" />
              </a>
              <a href="#" className="social-icon p-3 glass-card rounded-full hover:bg-red-500/20 transition-colors duration-300 cursor-pointer">
                <Linkedin className="w-5 h-5 text-red-400" />
              </a>
              <a href="#" className="social-icon p-3 glass-card rounded-full hover:bg-red-500/20 transition-colors duration-300 cursor-pointer">
                <Instagram className="w-5 h-5 text-red-400" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold text-white mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { label: 'Home', id: 'home' },
                { label: 'About Us', id: 'about' },
                { label: 'Vision & Mission', id: 'vision' },
                { label: 'Our Portfolio', id: 'portfolio' },
                { label: 'Team', id: 'team' },
                { label: 'Contact', id: 'contact' }
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-gray-400 hover:text-red-400 transition-colors duration-300 cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold text-white mb-6">Our Services</h3>
            <ul className="space-y-3">
              <li><span className="text-gray-400">Fire Risk Assessment</span></li>
              <li><span className="text-gray-400">System Installation</span></li>
              <li><span className="text-gray-400">Emergency Planning</span></li>
              <li><span className="text-gray-400">Compliance Consultation</span></li>
              <li><span className="text-gray-400">Maintenance Services</span></li>
              <li><span className="text-gray-400">Training & Education</span></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold text-white mb-6">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-center">
                <Phone className="w-5 h-5 text-red-500 mr-3" />
                <div>
                  <p className="text-gray-400">+91 98765 43210</p>
                  <p className="text-gray-400">+91 87654 32109</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <Mail className="w-5 h-5 text-red-500 mr-3" />
                <div>
                  <p className="text-gray-400">info@firetakecare.com</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <MapPin className="w-5 h-5 text-red-500 mr-3 mt-1" />
                <div>
                  <p className="text-gray-400">
                    123 Fire Safety Street,<br />
                    Safety District, City - 400001
                  </p>
                </div>
              </div>
            </div>

            {/* Emergency Notice */}
            <div className="mt-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
              <p className="text-red-400 font-medium text-sm">
                🚨 24/7 Emergency Support Available
              </p>
              <p className="text-gray-400 text-sm">Call: +91 12345 67890</p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 Fire Take and Care. All rights reserved. | 10 Years of Excellence in Fire Safety
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-red-400 transition-colors cursor-pointer">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-red-400 transition-colors cursor-pointer">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-red-400 transition-colors cursor-pointer">Certifications</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;