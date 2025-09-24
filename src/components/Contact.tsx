import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Clock, Shield } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      alert('Thank you for your inquiry! We will get back to you within 24 hours.');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 2000);
  };

  return (
    <section id="contact" className="py-20 bg-gray-800/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 fade-in-scroll">
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-red-400 to-orange-500 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Ready to secure your property? Contact our fire safety experts for a free consultation.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="glass-card p-8 rounded-2xl slide-in-left">
            <h3 className="text-2xl font-bold text-white mb-6">Send Us a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="form-group">
                  <label className="block text-white font-medium mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all duration-300"
                    placeholder="Your full name"
                  />
                </div>
                
                <div className="form-group">
                  <label className="block text-white font-medium mb-2">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all duration-300"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="form-group">
                  <label className="block text-white font-medium mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all duration-300"
                    placeholder="+91 98765 43210"
                  />
                </div>
                
                <div className="form-group">
                  <label className="block text-white font-medium mb-2">Subject</label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all duration-300"
                  >
                    <option value="">Select a subject</option>
                    <option value="consultation">Free Consultation</option>
                    <option value="quote">Request Quote</option>
                    <option value="emergency">Emergency Service</option>
                    <option value="maintenance">Maintenance Support</option>
                    <option value="other">Other Inquiry</option>
                  </select>
                </div>
              </div>
              
              <div className="form-group">
                <label className="block text-white font-medium mb-2">Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all duration-300 resize-none"
                  placeholder="Tell us about your fire safety requirements..."
                ></textarea>
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-gradient-to-r from-red-500 to-orange-600 text-white font-semibold rounded-lg hover:scale-105 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
              >
                {isSubmitting ? (
                  'Sending Message...'
                ) : (
                  <>
                    Send Message
                    <Send className="inline-block ml-2 w-5 h-5" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8 slide-in-right">
            {/* Contact Details */}
            <div className="glass-card p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-center">
                  <Phone className="w-6 h-6 text-red-500 mr-4" />
                  <div>
                    <p className="text-white font-medium">Phone</p>
                    <p className="text-gray-400">+91 98765 43210</p>
                    <p className="text-gray-400">+91 87654 32109</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <Mail className="w-6 h-6 text-red-500 mr-4" />
                  <div>
                    <p className="text-white font-medium">Email</p>
                    <p className="text-gray-400">info@firetakecare.com</p>
                    <p className="text-gray-400">support@firetakecare.com</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <MapPin className="w-6 h-6 text-red-500 mr-4 mt-1" />
                  <div>
                    <p className="text-white font-medium">Office Address</p>
                    <p className="text-gray-400">
                      123 Fire Safety Street,<br />
                      Safety District, City - 400001<br />
                      State, India
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <Clock className="w-6 h-6 text-red-500 mr-4" />
                  <div>
                    <p className="text-white font-medium">Business Hours</p>
                    <p className="text-gray-400">Mon - Fri: 9:00 AM - 6:00 PM</p>
                    <p className="text-gray-400">Sat: 9:00 AM - 2:00 PM</p>
                    <p className="text-red-400 font-medium">24/7 Emergency Support</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="glass-card p-8 rounded-2xl bg-red-500/10 border border-red-500/30">
              <div className="flex items-center mb-4">
                <Shield className="w-8 h-8 text-red-500 mr-3" />
                <h3 className="text-xl font-bold text-white">Emergency Contact</h3>
              </div>
              <p className="text-gray-300 mb-4">
                For fire safety emergencies and urgent consultations, call our 24/7 hotline:
              </p>
              <a 
                href="tel:+911234567890"
                className="text-2xl font-bold text-red-400 hover:text-red-300 transition-colors cursor-pointer"
              >
                +91 12345 67890
              </a>
            </div>

            {/* Map Placeholder */}
            <div className="glass-card p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-white mb-4">Find Us</h3>
              <div className="bg-gray-700 rounded-lg h-48 flex items-center justify-center">
                <p className="text-gray-400">Interactive Map Coming Soon</p>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="glass-card p-8 rounded-2xl max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">Why Choose Us?</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <Clock className="w-8 h-8 text-orange-500 mx-auto mb-3" />
                <h4 className="text-white font-semibold mb-2">Quick Response</h4>
                <p className="text-gray-400 text-sm">24-hour response time for all inquiries</p>
              </div>
              <div>
                <Shield className="w-8 h-8 text-red-500 mx-auto mb-3" />
                <h4 className="text-white font-semibold mb-2">Expert Consultation</h4>
                <p className="text-gray-400 text-sm">Free initial consultation with certified experts</p>
              </div>
              <div>
                <Phone className="w-8 h-8 text-green-500 mx-auto mb-3" />
                <h4 className="text-white font-semibold mb-2">Ongoing Support</h4>
                <p className="text-gray-400 text-sm">Continuous support and maintenance services</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;