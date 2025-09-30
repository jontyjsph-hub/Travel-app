import React, { useState } from 'react';
import { Search, Calendar, DollarSign, MapPin } from 'lucide-react';

const Hero = () => {
  const [searchData, setSearchData] = useState({
    destination: '',
    date: '',
    budget: ''
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Search data:', searchData);
    // Handle search logic here
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative px-4 pt-20">
      <div className="text-center max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 font-montserrat animate-fade-in-up">
          Discover the World,
          <span className="bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent block">
            Your Way
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-white/90 mb-12 font-light animate-fade-in-up animation-delay-300">
          Curated trips, affordable packages, unforgettable memories
        </p>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="glassmorphism p-6 rounded-2xl max-w-4xl mx-auto animate-fade-in-up animation-delay-600">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div className="space-y-2">
              <label className="text-white/80 text-sm font-medium flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Destination
              </label>
              <input
                type="text"
                placeholder="Where to?"
                value={searchData.destination}
                onChange={(e) => setSearchData({...searchData, destination: e.target.value})}
                className="w-full p-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 backdrop-blur-sm"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-white/80 text-sm font-medium flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Date
              </label>
              <input
                type="date"
                value={searchData.date}
                onChange={(e) => setSearchData({...searchData, date: e.target.value})}
                className="w-full p-3 rounded-xl bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-white/50 backdrop-blur-sm"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-white/80 text-sm font-medium flex items-center gap-2">
                <DollarSign className="w-4 h-4" />
                Budget
              </label>
              <select
                value={searchData.budget}
                onChange={(e) => setSearchData({...searchData, budget: e.target.value})}
                className="w-full p-3 rounded-xl bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-white/50 backdrop-blur-sm"
              >
                <option value="">Select budget</option>
                <option value="budget">Under $1,000</option>
                <option value="mid">$1,000 - $3,000</option>
                <option value="luxury">$3,000+</option>
              </select>
            </div>
            
            <button
              type="submit"
              className="bg-gradient-to-r from-orange-400 to-pink-500 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transform transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              <Search className="w-5 h-5 group-hover:animate-pulse" />
              Plan My Trip
            </button>
          </div>
        </form>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/60 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/80 rounded-full mt-2 animate-ping"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;