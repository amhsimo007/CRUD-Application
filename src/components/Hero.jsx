import React from 'react';
import { ChevronDown, Clock, MapPin, Star } from 'lucide-react';

const Hero = () => {
  const scrollToAbout = () => {
    document.querySelector('#about').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
            <Star className="w-4 h-4 text-gold-300 fill-gold-300" />
            <span className="text-white/90 text-sm font-medium">Award-Winning Fine Dining</span>
          </div>

          {/* Main Heading */}
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white font-bold mb-6 leading-tight">
            La Bella
            <span className="block text-gold-300">Vista</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto mb-8 font-light">
            Experience the art of culinary excellence where every dish tells a story and every moment becomes a memory
          </p>

          {/* Info Bar */}
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10 mb-10 text-white/70">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-gold-300" />
              <span>Open Daily: 11AM - 11PM</span>
            </div>
            <div className="hidden md:block w-px h-6 bg-white/30" />
            <div className="flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-gold-300" />
              <span>123 Gourmet Avenue, Culinary District</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#reservation"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#reservation').scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-8 py-4 bg-gold-400 text-primary-900 font-semibold rounded-full hover:bg-gold-300 transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              Reserve Your Table
            </a>
            <a
              href="#menu"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#menu').scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-8 py-4 border-2 border-white/50 text-white font-semibold rounded-full hover:bg-white/10 transition-all duration-300"
            >
              View Our Menu
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 text-white/70 hover:text-white transition-colors animate-bounce-slow"
        aria-label="Scroll down"
      >
        <ChevronDown className="w-8 h-8" />
      </button>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-10 w-32 h-32 border border-gold-400/20 rounded-full animate-pulse hidden lg:block" />
      <div className="absolute bottom-1/4 right-10 w-48 h-48 border border-gold-400/10 rounded-full animate-pulse hidden lg:block" style={{ animationDelay: '1s' }} />
    </section>
  );
};

export default Hero;
