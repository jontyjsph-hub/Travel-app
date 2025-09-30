import React, { useState } from 'react';
import { MapPin, Star, Heart, Mountain, Waves, Plane } from 'lucide-react';

const destinations = [
  {
    id: 1,
    name: 'Bali, Indonesia',
    image: 'https://images.pexels.com/photos/2474689/pexels-photo-2474689.jpeg',
    category: 'beaches',
    rating: 4.8,
    price: 'From $899',
    description: 'Tropical paradise with stunning beaches'
  },
  {
    id: 2,
    name: 'Swiss Alps, Switzerland',
    image: 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg',
    category: 'mountains',
    rating: 4.9,
    price: 'From $1,299',
    description: 'Breathtaking mountain landscapes'
  },
  {
    id: 3,
    name: 'Santorini, Greece',
    image: 'https://images.pexels.com/photos/1285625/pexels-photo-1285625.jpeg',
    category: 'honeymoon',
    rating: 4.7,
    price: 'From $1,099',
    description: 'Romantic sunsets and white architecture'
  },
  {
    id: 4,
    name: 'New Zealand',
    image: 'https://images.pexels.com/photos/416978/pexels-photo-416978.jpeg',
    category: 'adventure',
    rating: 4.8,
    price: 'From $1,599',
    description: 'Adventure capital of the world'
  },
  {
    id: 5,
    name: 'Maldives',
    image: 'https://images.pexels.com/photos/1451426/pexels-photo-1451426.jpeg',
    category: 'luxury',
    rating: 4.9,
    price: 'From $2,499',
    description: 'Ultimate luxury resort experience'
  },
  {
    id: 6,
    name: 'Costa Rica',
    image: 'https://images.pexels.com/photos/2413613/pexels-photo-2413613.jpeg',
    category: 'adventure',
    rating: 4.6,
    price: 'From $799',
    description: 'Wildlife and adventure awaits'
  }
];

const categories = [
  { id: 'all', name: 'All Destinations', icon: MapPin },
  { id: 'beaches', name: 'Beaches', icon: Waves },
  { id: 'mountains', name: 'Mountains', icon: Mountain },
  { id: 'honeymoon', name: 'Honeymoon', icon: Heart },
  { id: 'adventure', name: 'Adventure', icon: Plane },
  { id: 'luxury', name: 'Luxury', icon: Star }
];

const Destinations = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [favorites, setFavorites] = useState<number[]>([]);

  const filteredDestinations = activeCategory === 'all' 
    ? destinations 
    : destinations.filter(dest => dest.category === activeCategory);

  const toggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) 
        ? prev.filter(fav => fav !== id)
        : [...prev, id]
    );
  };

  return (
    <section id="destinations" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-montserrat">
            Explore Amazing Destinations
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            From pristine beaches to majestic mountains, discover your perfect getaway
          </p>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'bg-white text-blue-600 shadow-lg scale-105'
                    : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm'
                }`}
              >
                <Icon className="w-5 h-5" />
                {category.name}
              </button>
            );
          })}
        </div>

        {/* Destinations grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDestinations.map((destination) => (
            <div
              key={destination.id}
              className="group glassmorphism rounded-2xl overflow-hidden hover:scale-105 transform transition-all duration-500 animate-fade-in-up"
            >
              <div className="relative overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <button
                  onClick={() => toggleFavorite(destination.id)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all duration-300"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      favorites.includes(destination.id)
                        ? 'fill-red-500 text-red-500'
                        : 'text-white'
                    }`}
                  />
                </button>
                <div className="absolute bottom-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {destination.price}
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-white font-montserrat">
                    {destination.name}
                  </h3>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-white/80 text-sm">{destination.rating}</span>
                  </div>
                </div>
                
                <p className="text-white/70 mb-4">
                  {destination.description}
                </p>
                
                <button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transform transition-all duration-300 group">
                  <span className="group-hover:mr-2 transition-all duration-300">Explore Now</span>
                  <Plane className="inline w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;