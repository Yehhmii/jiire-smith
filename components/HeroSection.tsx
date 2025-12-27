"use client";

import { useState, useEffect } from 'react';

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const images = [
    '/images/hero-1.jpg',
    '/images/hero-2.jpg', 
    '/images/hero-3.jpg',
  ];

  // Text that changes with each slide
  const slides = [
    {
      text: "tell me, what's a dream",
      subtext: "without a process..."
    },
    {
      text: "And I know it I...",
      subtext: "I know you've been waiting for this moment"
    },
    {
      text: "BY FAITH, NOT BY SIGHT",
      subtext: "Experience worship that transforms"
    }
  ];

  const listenLinks = [
    { href: 'https://music.apple.com/', label: 'Apple Music' },
    { href: 'https://www.spotify.com/', label: 'Spotify' },
    { href: 'https://www.youtube.com/', label: 'YouTube' },
  ];

  useEffect(() => {
    setMounted(true);

    // Auto-advance carousel
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Purple gradient background */}
      <div className="absolute inset-0 bg-linear-to-br from-purple-900 via-purple-800 to-black" />

      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-[radial-linear(ellipse_at_top_right,var(--tw-linear-stops))] from-purple-600/20 via-transparent to-transparent animate-pulse" />

      {/* Scattered newspaper-style images */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Image 1 - Top left, rotated */}
        <div 
          className={`absolute top-20 left-10 w-48 h-64 md:w-64 md:h-80 transform -rotate-12 transition-all duration-1000 ${
            mounted ? 'translate-x-0 opacity-70' : '-translate-x-full opacity-0'
          }`}
          style={{
            backgroundImage: `url(${images[0]})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
            border: '8px solid rgba(255,255,255,0.1)',
          }}
        />

        {/* Image 2 - Bottom right, rotated */}
        <div 
          className={`absolute bottom-20 right-10 w-48 h-64 md:w-64 md:h-80 transform rotate-12 transition-all duration-1000 delay-300 ${
            mounted ? 'translate-x-0 opacity-70' : 'translate-x-full opacity-0'
          }`}
          style={{
            backgroundImage: `url(${images[1]})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
            border: '8px solid rgba(255,255,255,0.1)',
          }}
        />

        {/* Image 3 - Middle left, slight rotation */}
        <div 
          className={`absolute top-1/2 left-5 w-40 h-56 md:w-56 md:h-72 transform -translate-y-1/2 rotate-6 transition-all duration-1000 delay-500 ${
            mounted ? 'translate-x-0 opacity-60' : '-translate-x-full opacity-0'
          }`}
          style={{
            backgroundImage: `url(${images[2]})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
            border: '8px solid rgba(255,255,255,0.1)',
          }}
        />

        {/* Small scattered images for extra effect */}
        <div 
          className={`absolute top-1/3 right-1/4 w-32 h-40 transform -rotate-6 transition-all duration-1000 delay-700 ${
            mounted ? 'opacity-50' : 'opacity-0'
          }`}
          style={{
            backgroundImage: `url(${images[currentSlide]})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            boxShadow: '0 15px 40px rgba(0,0,0,0.5)',
            border: '6px solid rgba(255,255,255,0.1)',
          }}
        />
      </div>

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Main Content - Center */}
      <div 
        className={`relative z-10 text-center px-4 max-w-5xl mx-auto transform transition-all duration-1000 ${
          mounted ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}
      >
        {/* Category Tags */}
        <div 
          className={`flex flex-wrap items-center justify-center gap-2 mb-8 transform transition-all duration-1000 delay-200 ${
            mounted ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <span className="text-amber-400 font-bold tracking-widest text-sm md:text-base">
            GOSPEL
          </span>
          <span className="text-amber-400">•</span>
          <span className="text-amber-400 font-bold tracking-widest text-sm md:text-base">
            INSPIRATIONAL
          </span>
          <span className="text-amber-400">•</span>
          <span className="text-amber-400 font-bold tracking-widest text-sm md:text-base">
            SOUL
          </span>
        </div>

        {/* Artist Name */}
        <h1 
          className={`text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black mb-6 tracking-tight transform transition-all duration-1000 delay-300 ${
            mounted ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <span className="bg-linear-to-r from-white via-purple-200 to-white text-transparent bg-clip-text drop-shadow-2xl">
            JIIRE SMITH
          </span>
        </h1>

        {/* Animated Text Carousel */}
        <div className="relative h-32 md:h-40 mb-8 overflow-hidden">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-1000 ${
                currentSlide === index 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-10'
              }`}
            >
              <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 text-transparent bg-clip-text bg-linear-to-r from-purple-300 via-pink-300 to-purple-300 italic px-4">
                "{slide.text}"
              </p>
              <p className="text-lg md:text-xl text-gray-300 px-4">
                {slide.subtext}
              </p>
            </div>
          ))}
        </div>

        {/* Slide Indicators */}
        <div className="flex items-center justify-center gap-3 mb-12">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`transition-all duration-300 ${
                currentSlide === index 
                  ? 'w-8 h-2 bg-amber-400' 
                  : 'w-2 h-2 bg-white/30 hover:bg-white/50'
              } rounded-full`}
            />
          ))}
        </div>

        {/* CTA Buttons */}
        <div 
          className={`flex flex-col sm:flex-row gap-4 justify-center items-center transform transition-all duration-1000 delay-900 ${
            mounted ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          {/* Book Now Button */}
          <button
            onClick={() => scrollToSection('booking')}
            className="group cursor-pointer relative px-8 py-4 bg-linear-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black font-bold text-lg rounded-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-amber-500/50 min-w-50"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              <svg 
                className="w-5 h-5" 
                fill="none" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth="2" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Book Now
            </span>
          </button>

          {/* Listen Now Button */}
          <button
            onClick={() => listenLinks.length > 0 ? window.open(listenLinks[0].href, '_blank') : null }
            className="group cursor-pointer relative px-8 py-4 border-2 border-purple-400 text-white hover:text-black font-bold text-lg rounded-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50 min-w-50"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              <svg 
                className="w-5 h-5" 
                fill="none" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth="2" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Listen Now
            </span>
            <div className="absolute inset-0 bg-linear-to-r from-purple-500 to-pink-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
          </button>
        </div>

        {/* Scroll Indicator */}
        <div 
          className={`mt-20 transform transition-all duration-1000 delay-1000 ${
            mounted ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="flex flex-col items-center animate-bounce">
            <svg 
              className="w-6 h-6 text-amber-400" 
              fill="none" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth="2" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}