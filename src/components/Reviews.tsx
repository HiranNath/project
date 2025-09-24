import React, { useState, useEffect } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const Reviews = () => {
  const [currentReview, setCurrentReview] = useState(0);

  const reviews = [
    {
      name: 'Dr. Amit Patel',
      company: 'City General Hospital',
      rating: 5,
      review: 'Fire Take and Care provided exceptional service for our hospital. Their expertise in healthcare fire safety protocols was evident throughout the project. The team was professional, thorough, and delivered beyond our expectations.',
      image: 'https://images.pexels.com/photos/5327921/pexels-photo-5327921.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Sunita Reddy',
      company: 'Grand Plaza Mall',
      rating: 5,
      review: 'Outstanding work on our shopping complex fire safety system. The installation was completed on time, within budget, and with minimal disruption to our operations. Highly recommend their services.',
      image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Prof. Vikram Singh',
      company: 'State University',
      rating: 5,
      review: 'The comprehensive fire safety assessment and emergency planning for our campus was exceptional. Their attention to detail and understanding of educational institution requirements was impressive.',
      image: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Rohit Mehta',
      company: 'Luxury Resort Chain',
      rating: 5,
      review: 'Fire Take and Care handled our multi-location project flawlessly. Their team coordinated perfectly across all our properties, ensuring consistent quality and compliance standards throughout.',
      image: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  const nextReview = () => {
    setCurrentReview((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  useEffect(() => {
    const interval = setInterval(nextReview, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="reviews" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 fade-in-scroll">
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-red-400 to-orange-500 bg-clip-text text-transparent">
            Client Testimonials
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Hear what our valued clients say about our fire safety solutions and services.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Main Review Card */}
            <div className="glass-card p-8 md:p-12 rounded-2xl relative overflow-hidden">
              <div className="testimonial-glow"></div>
              <div className="relative z-10">
                <Quote className="w-12 h-12 text-red-500 mb-6 opacity-50" />
                
                <div className="text-center mb-8">
                  <p className="text-xl md:text-2xl text-gray-300 leading-relaxed mb-8 italic">
                    "{reviews[currentReview].review}"
                  </p>
                  
                  <div className="flex items-center justify-center mb-6">
                    <img 
                      src={reviews[currentReview].image}
                      alt={reviews[currentReview].name}
                      className="w-16 h-16 rounded-full mr-4 border-2 border-red-500/30"
                    />
                    <div className="text-left">
                      <h4 className="text-xl font-bold text-white">{reviews[currentReview].name}</h4>
                      <p className="text-red-400">{reviews[currentReview].company}</p>
                    </div>
                  </div>
                  
                  <div className="flex justify-center mb-6">
                    {[...Array(reviews[currentReview].rating)].map((_, i) => (
                      <Star key={i} className="w-6 h-6 text-yellow-500 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Arrows */}
            <button 
              onClick={prevReview}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 glass-card p-3 rounded-full hover:bg-red-500/20 transition-colors duration-300 cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            
            <button 
              onClick={nextReview}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 glass-card p-3 rounded-full hover:bg-red-500/20 transition-colors duration-300 cursor-pointer"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
          </div>

          {/* Review Indicators */}
          <div className="flex justify-center mt-8 space-x-3">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentReview(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer ${
                  index === currentReview ? 'bg-red-500' : 'bg-gray-600'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-3 gap-8 mt-16 max-w-3xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">4.9/5</div>
            <p className="text-gray-400">Average Rating</p>
            <div className="flex justify-center mt-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
              ))}
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">200+</div>
            <p className="text-gray-400">Happy Clients</p>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">98%</div>
            <p className="text-gray-400">Client Retention</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;