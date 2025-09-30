import React from 'react';
import { Calendar, Users, Star, MapPin, Clock } from 'lucide-react';

const packages = [
  {
    id: 1,
    title: 'Tropical Paradise Escape',
    destination: 'Bali & Lombok',
    image: 'https://images.pexels.com/photos/1320684/pexels-photo-1320684.jpeg',
    price: 1299,
    originalPrice: 1599,
    duration: '8 days',
    people: '2 people',
    rating: 4.8,
    reviews: 124,
    features: ['5-star resort', 'Private beach access', 'Spa treatments', 'Cultural tours'],
    discount: '19% OFF'
  },
  {
    id: 2,
    title: 'Alpine Adventure',
    destination: 'Swiss Alps',
    image: 'https://images.pexels.com/photos/1365425/pexels-photo-1365425.jpeg',
    price: 1899,
    originalPrice: 2299,
    duration: '10 days',
    people: '4 people',
    rating: 4.9,
    reviews: 87,
    features: ['Mountain lodge', 'Skiing included', 'Cable car rides', 'Local cuisine'],
    discount: '17% OFF'
  },
  {
    id: 3,
    title: 'Mediterranean Romance',
    destination: 'Santorini & Mykonos',
    image: 'https://images.pexels.com/photos/2161467/pexels-photo-2161467.jpeg',
    price: 2199,
    originalPrice: 2699,
    duration: '7 days',
    people: '2 people',
    rating: 4.7,
    reviews: 156,
    features: ['Luxury hotels', 'Wine tasting', 'Sunset cruises', 'Private transfers'],
    discount: '19% OFF'
  },
  {
    id: 4,
    title: 'Safari Adventure',
    destination: 'Kenya & Tanzania',
    image: 'https://images.pexels.com/photos/631317/pexels-photo-631317.jpeg',
    price: 2899,
    originalPrice: 3499,
    duration: '12 days',
    people: '6 people',
    rating: 4.9,
    reviews: 203,
    features: ['Game drives', 'Luxury tents', 'Professional guide', 'Hot air balloon'],
    discount: '17% OFF'
  },
  {
    id: 5,
    title: 'Asian Discovery',
    destination: 'Thailand & Vietnam',
    image: 'https://images.pexels.com/photos/2649403/pexels-photo-2649403.jpeg',
    price: 1699,
    originalPrice: 2099,
    duration: '14 days',
    people: '2 people',
    rating: 4.6,
    reviews: 89,
    features: ['Street food tours', 'Temple visits', 'Beach relaxation', 'Cultural shows'],
    discount: '19% OFF'
  },
  {
    id: 6,
    title: 'Northern Lights Magic',
    destination: 'Iceland & Norway',
    image: 'https://images.pexels.com/photos/1933316/pexels-photo-1933316.jpeg',
    price: 2499,
    originalPrice: 2999,
    duration: '9 days',
    people: '4 people',
    rating: 4.8,
    reviews: 145,
    features: ['Aurora viewing', 'Ice cave tours', 'Hot springs', 'Luxury igloos'],
    discount: '17% OFF'
  }
];

const Packages = () => {
  return (
    <section id="packages" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-montserrat">
            Curated Travel Packages
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Handpicked journeys designed for unforgettable experiences
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className="group glassmorphism rounded-3xl overflow-hidden hover:scale-105 transform transition-all duration-500 animate-fade-in-up package-card"
            >
              {/* Image container */}
              <div className="relative overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Discount badge */}
                <div className="absolute top-4 left-4 bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  {pkg.discount}
                </div>
                
                {/* Rating */}
                <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-white text-sm font-semibold">{pkg.rating}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 text-white/70 mb-2">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{pkg.destination}</span>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3 font-montserrat">
                  {pkg.title}
                </h3>
                
                {/* Package details */}
                <div className="flex items-center gap-4 text-white/60 text-sm mb-4">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {pkg.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {pkg.people}
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4" />
                    {pkg.reviews} reviews
                  </div>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <div className="grid grid-cols-2 gap-2">
                    {pkg.features.map((feature, index) => (
                      <div
                        key={index}
                        className="text-xs text-white/70 bg-white/10 rounded-lg px-2 py-1"
                      >
                        ✓ {feature}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price and booking */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-2xl font-bold text-white">${pkg.price}</span>
                    <span className="text-white/50 line-through ml-2">${pkg.originalPrice}</span>
                    <div className="text-white/60 text-sm">per person</div>
                  </div>
                </div>
                
                <button className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transform transition-all duration-300 group/btn">
                  <span className="group-hover/btn:mr-2 transition-all duration-300">Book Now</span>
                  <Calendar className="inline w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform duration-300" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages;