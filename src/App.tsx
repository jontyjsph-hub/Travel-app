import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Destinations from './components/Destinations';
import Packages from './components/Packages';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Blog from './components/Blog';
import FloatingChat from './components/FloatingChat';
import LoadingScreen from './components/LoadingScreen';

function App() {
  const [scrollY, setScrollY] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => setIsLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  const getBackgroundStyle = () => {
    const progress = Math.min(scrollY / (document.documentElement.scrollHeight - window.innerHeight), 1);
    
    if (progress < 0.25) {
      // Morning sky
      return {
        background: `linear-gradient(180deg, 
          #87CEEB 0%, 
          #FFE5B4 100%)`
      };
    } else if (progress < 0.5) {
      // Daytime sky
      return {
        background: `linear-gradient(180deg, 
          #87CEEB 0%, 
          #98D8E8 100%)`
      };
    } else if (progress < 0.75) {
      // Sunset
      return {
        background: `linear-gradient(180deg, 
          #FF6B35 0%, 
          #FFB6C1 50%, 
          #9B59B6 100%)`
      };
    } else {
      // Night sky
      return {
        background: `linear-gradient(180deg, 
          #0A2342 0%, 
          #1E3A8A 100%)`
      };
    }
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="relative min-h-screen transition-all duration-1000 ease-in-out" style={getBackgroundStyle()}>
      {/* Premium Header */}
      <Header scrollY={scrollY} />

      {/* Falling Leaves Animation */}
      {scrollY > 100 && (
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-20">
          <div className="leaf leaf-1" style={{ animationDelay: '0s' }}></div>
          <div className="leaf leaf-2" style={{ animationDelay: '2s' }}></div>
          <div className="leaf leaf-3" style={{ animationDelay: '4s' }}></div>
          <div className="leaf leaf-4" style={{ animationDelay: '1s' }}></div>
          <div className="leaf leaf-5" style={{ animationDelay: '3s' }}></div>
          <div className="leaf leaf-6" style={{ animationDelay: '5s' }}></div>
        </div>
      )}

      {/* Floating clouds */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="cloud cloud-1" style={{ transform: `translateX(${-scrollY * 0.1}px)` }}></div>
        <div className="cloud cloud-2" style={{ transform: `translateX(${-scrollY * 0.15}px)` }}></div>
        <div className="cloud cloud-3" style={{ transform: `translateX(${-scrollY * 0.08}px)` }}></div>
        <div className="cloud cloud-4" style={{ transform: `translateX(${-scrollY * 0.12}px)` }}></div>
      </div>

      {/* Stars for night section */}
      {scrollY > (document.documentElement.scrollHeight * 0.6) && (
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="star star-1"></div>
          <div className="star star-2"></div>
          <div className="star star-3"></div>
          <div className="star star-4"></div>
          <div className="star star-5"></div>
          <div className="star star-6"></div>
          <div className="star star-7"></div>
          <div className="star star-8"></div>
        </div>
      )}

      {/* Main content */}
      <div className="relative z-10">
        <Hero />
        <Destinations />
        <Packages />
        <Testimonials />
        <Blog />
        <Contact />
      </div>

      <FloatingChat />
    </div>
  );
}

export default App;