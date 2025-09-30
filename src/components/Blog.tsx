import React from 'react';
import { Calendar, User, ArrowRight, Clock } from 'lucide-react';

const blogPosts = [
  {
    id: 1,
    title: '10 Hidden Gems in Southeast Asia',
    excerpt: 'Discover secret destinations that most travelers never find. From hidden beaches to ancient temples...',
    image: 'https://images.pexels.com/photos/2132126/pexels-photo-2132126.jpeg',
    author: 'Sarah Mitchell',
    date: 'March 15, 2024',
    readTime: '5 min read',
    category: 'Destinations'
  },
  {
    id: 2,
    title: 'Budget Travel: How to See the World for Less',
    excerpt: 'Learn insider secrets to travel more while spending less. From flight hacking to accommodation tips...',
    image: 'https://images.pexels.com/photos/1268855/pexels-photo-1268855.jpeg',
    author: 'David Chen',
    date: 'March 12, 2024',
    readTime: '7 min read',
    category: 'Tips'
  },
  {
    id: 3,
    title: 'The Ultimate Packing Guide for Long Trips',
    excerpt: 'Pack smart, travel light. Essential items and space-saving techniques for extended adventures...',
    image: 'https://images.pexels.com/photos/1126384/pexels-photo-1126384.jpeg',
    author: 'Emily Rodriguez',
    date: 'March 10, 2024',
    readTime: '4 min read',
    category: 'Guide'
  }
];

const Blog = () => {
  return (
    <section id="blog" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-montserrat">
            Travel Insights & Guides
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Expert tips, hidden destinations, and travel inspiration from our team
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="group glassmorphism rounded-2xl overflow-hidden hover:scale-105 transform transition-all duration-500 animate-fade-in-up"
            >
              <div className="relative overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {post.category}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors duration-300 font-montserrat">
                  {post.title}
                </h3>
                
                <p className="text-white/70 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="flex items-center gap-4 text-white/50 text-sm mb-4">
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    {post.author}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {post.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {post.readTime}
                  </div>
                </div>

                <button className="flex items-center gap-2 text-blue-300 hover:text-white transition-colors duration-300 font-semibold group/btn">
                  Read More
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-2xl font-semibold hover:shadow-lg hover:scale-105 transform transition-all duration-300">
            View All Articles
          </button>
        </div>
      </div>
    </section>
  );
};

export default Blog;