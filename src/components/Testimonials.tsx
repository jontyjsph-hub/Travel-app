import React, { useState, useEffect } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah & Michael Chen',
    location: 'San Francisco, USA',
    image: 'https://images.pexels.com/photos/1181414/pexels-photo-1181414.jpeg',
    rating: 5,
    trip: 'Bali Honeymoon Package',
    quote: 'Our honeymoon in Bali was absolutely magical! Every detail was perfectly planned, from the stunning resort to the intimate sunset dinners. We couldn\'t have asked for a more romantic experience.',
    verified: true
  },
  {
    id: 2,
    name: 'David Rodriguez',
    location: 'Madrid, Spain',
    image: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg',
    rating: 5,
    trip: 'Swiss Alps Adventure',
    quote: 'The Alpine adventure exceeded all expectations! The mountain lodges were cozy, the skiing was incredible, and the views were breathtaking. Professional guides made it safe and unforgettable.',
    verified: true
  },
  {
    id: 3,
    name: 'Emma Thompson',
    location: 'London, UK',
    image: 'https://images.pexels.com/photos/2709388/pexels-photo-2709388.jpeg',
    rating: 5,
    trip: 'Santorini Getaway',
    quote: 'Santorini was a dream come true! The white-washed buildings, crystal blue waters, and spectacular sunsets created the perfect backdrop for our family vacation. Simply stunning!',
    verified: true
  },
  {
    id: 4,
    name: 'James & Lisa Park',
    location: 'Toronto, Canada',
    image: 'https://images.pexels.com/photos/1462630/pexels-photo-1462630.jpeg',
    rating: 5,
    trip: 'Kenya Safari',
    quote: 'The safari experience was life-changing! Seeing lions, elephants, and giraffes in their natural habitat was incredible. The luxury tents and expert guides made it comfortable and educational.',
    verified: true
  },
  {
    id: 5,
    name: 'Marie Dubois',
    location: 'Paris, France',
    image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg',
    rating: 5,
    trip: 'Thailand Discovery',
    quote: 'Thailand offered the perfect blend of culture, adventure, and relaxation. From bustling Bangkok markets to serene beaches, every moment was filled with wonder and amazing food!',
    verified: true
  }
];

const trustBadges = [
  { name: 'Verified Reviews', count: '2,500+' },
  { name: 'Happy Travelers', count: '15,000+' },
  { name: 'Years Experience', count: '12+' },
  { name: 'Countries Covered', count: '50+' }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-montserrat">
            Stories from Our Travelers
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Real experiences from real people who trusted us with their dream vacations
          </p>
        </div>

        {/* Main testimonial */}
        <div className="relative mb-16">
          <div className="glassmorphism rounded-3xl p-8 md:p-12 max-w-4xl mx-auto text-center relative overflow-hidden">
            {/* Quote icon */}
            <Quote className="w-16 h-16 text-white/20 mx-auto mb-6" />
            
            {/* Rating */}
            <div className="flex justify-center mb-6">
              {[...Array(currentTestimonial.rating)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              ))}
            </div>

            {/* Quote */}
            <blockquote className="text-xl md:text-2xl text-white mb-8 font-light leading-relaxed">
              "{currentTestimonial.quote}"
            </blockquote>

            {/* Author info */}
            <div className="flex items-center justify-center gap-4">
              <img
                src={currentTestimonial.image}
                alt={currentTestimonial.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-white/30"
              />
              <div className="text-left">
                <div className="flex items-center gap-2">
                  <h4 className="text-white font-semibold text-lg">
                    {currentTestimonial.name}
                  </h4>
                  {currentTestimonial.verified && (
                    <div className="bg-green-500 rounded-full p-1">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </div>
                <p className="text-white/70">{currentTestimonial.location}</p>
                <p className="text-white/50 text-sm">{currentTestimonial.trip}</p>
              </div>
            </div>
          </div>

          {/* Navigation buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 -translate-y-1/2 glassmorphism p-3 rounded-full hover:scale-110 transition-all duration-300"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 -translate-y-1/2 glassmorphism p-3 rounded-full hover:scale-110 transition-all duration-300"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>
        </div>

        {/* Testimonial indicators */}
        <div className="flex justify-center gap-2 mb-16">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'bg-white scale-125' : 'bg-white/30'
              }`}
            />
          ))}
        </div>

        {/* Trust badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {trustBadges.map((badge, index) => (
            <div
              key={index}
              className="glassmorphism p-6 rounded-2xl text-center hover:scale-105 transition-transform duration-300"
            >
              <div className="text-3xl font-bold text-white mb-2 font-montserrat">
                {badge.count}
              </div>
              <div className="text-white/70 text-sm">
                {badge.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;