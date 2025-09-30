import React from 'react';
import { Plane } from 'lucide-react';

const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-sky-400 via-blue-500 to-purple-600 flex items-center justify-center z-50">
      <div className="text-center">
        <div className="relative mb-8">
          <Plane className="w-16 h-16 text-white animate-bounce mx-auto airplane-fly" />
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-white/20 rounded-full animate-pulse"></div>
        </div>
        <h2 className="text-3xl font-bold text-white mb-4 font-montserrat">
          Preparing Your Journey
        </h2>
        <div className="flex space-x-1 justify-center">
          <div className="w-3 h-3 bg-white rounded-full animate-bounce loading-dot-1"></div>
          <div className="w-3 h-3 bg-white rounded-full animate-bounce loading-dot-2"></div>
          <div className="w-3 h-3 bg-white rounded-full animate-bounce loading-dot-3"></div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;