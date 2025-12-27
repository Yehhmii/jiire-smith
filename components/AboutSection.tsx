"use client";

import { useState, useEffect, useRef } from 'react';

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="about" 
      className="relative min-h-screen py-20 overflow-hidden bg-linear-to-b from-black via-purple-950/30 to-black"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-40 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 -right-40 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div 
          className={`text-center mb-20 transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h2 className="text-5xl md:text-7xl font-black mb-4">
            <span className="bg-linear-to-r from-purple-400 via-pink-400 to-amber-400 text-transparent bg-clip-text">
              THE ARTIST
            </span>
          </h2>
          <div className="w-32 h-1 bg-linear-to-r from-purple-500 to-amber-500 mx-auto" />
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side - Image with Creative Frame */}
          <div 
            className={`relative transform transition-all duration-1000 delay-200 ${
              isVisible ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'
            }`}
          >
            {/* Decorative elements */}
            <div className="absolute -top-6 -left-6 w-24 h-24 border-t-4 border-l-4 border-amber-500" />
            <div className="absolute -bottom-6 -right-6 w-24 h-24 border-b-4 border-r-4 border-purple-500" />
            
            {/* Main image */}
            <div className="relative aspect-3/4 overflow-hidden rounded-lg">
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: 'url(/images/about-jiire.jpg)',
                }}
              />
              {/* linear overlay */}
              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
              
              {/* Floating quote */}
              <div className="absolute bottom-8 left-8 right-8">
                <p className="text-2xl font-bold text-white italic">
                  "By Faith, Not By Sight"
                </p>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-3 gap-4 mt-6">
              <div 
                className={`bg-linear-to-br from-purple-900/50 to-purple-800/30 backdrop-blur-sm p-4 rounded-lg border border-purple-500/20 transform transition-all duration-1000 delay-400 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
              >
                <p className="text-3xl font-bold text-amber-400">5.7K+</p>
                <p className="text-sm text-gray-400">Followers</p>
              </div>
              <div 
                className={`bg-linear-to-br from-amber-900/50 to-amber-800/30 backdrop-blur-sm p-4 rounded-lg border border-amber-500/20 transform transition-all duration-1000 delay-500 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
              >
                <p className="text-3xl font-bold text-purple-400">72</p>
                <p className="text-sm text-gray-400">Posts</p>
              </div>
              <div 
                className={`bg-linear-to-br from-pink-900/50 to-pink-800/30 backdrop-blur-sm p-4 rounded-lg border border-pink-500/20 transform transition-all duration-1000 delay-600 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
              >
                <p className="text-3xl font-bold text-amber-400">∞</p>
                <p className="text-sm text-gray-400">Impact</p>
              </div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div 
            className={`space-y-8 transform transition-all duration-1000 delay-300 ${
              isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'
            }`}
          >
            {/* Name & Title */}
            <div>
              <h3 className="text-4xl md:text-5xl font-black text-white mb-2">
                JIIRE SMITH
              </h3>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-4 py-1 bg-purple-500/20 border border-purple-500/50 rounded-full text-purple-300 text-sm font-semibold">
                  Gospel Artist
                </span>
                <span className="px-4 py-1 bg-amber-500/20 border border-amber-500/50 rounded-full text-amber-300 text-sm font-semibold">
                  Songwriter
                </span>
                <span className="px-4 py-1 bg-pink-500/20 border border-pink-500/50 rounded-full text-pink-300 text-sm font-semibold">
                  Worship Leader
                </span>
              </div>
            </div>

            {/* Bio */}
            <div className="space-y-4">
              <p className="text-lg text-gray-300 leading-relaxed">
                Jiire Smith is not just an artist he's a <span className="text-amber-400 font-semibold">movement</span>. 
                With a sound that bridges the gap between contemporary gospel and soul, Jiire creates music 
                that doesn't just entertain it <span className="text-purple-400 font-semibold">transforms</span>.
              </p>
              
              <p className="text-lg text-gray-300 leading-relaxed">
                Born with a gift and refined through faith, his journey is a testament to the power of 
                believing in what you cannot see. Every lyric, every melody, every performance is 
                crafted to <span className="text-pink-400 font-semibold">touch hearts</span> and 
                <span className="text-amber-400 font-semibold"> inspire souls</span>.
              </p>

              <p className="text-lg text-gray-300 leading-relaxed">
                From intimate worship sessions to electrifying performances, Jiire brings an 
                <span className="text-purple-400 font-semibold"> authentic energy</span> that reminds 
                us all why we believe. His music isn't just heard it's <span className="text-amber-400 font-semibold">experienced</span>.
              </p>
            </div>

            {/* Creative Approach */}
            <div className="bg-linear-to-r from-purple-900/30 to-amber-900/30 backdrop-blur-sm border border-purple-500/20 rounded-lg p-6">
              <h4 className="text-2xl font-bold text-amber-400 mb-4">The Process</h4>
              <p className="text-gray-300 italic">
                "Tell me, what's a dream without a process? Every song, every performance, 
                every moment is intentional. It's not about the spotlight it's about the 
                <span className="text-purple-400 font-semibold"> message</span>, the 
                <span className="text-amber-400 font-semibold"> movement</span>, and the 
                <span className="text-pink-400 font-semibold"> moment</span> when faith becomes reality."
              </p>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap gap-4 pt-4">
              <a 
                href="https://instagram.com/jiiresmith" 
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 px-6 py-3 bg-linear-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z"/>
                  <path d="M12 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                <span className="font-semibold">@jiiresmith</span>
              </a>

              <a 
                href="https://open.spotify.com/artist/0VX3LwYsAeOKY4sKXLp9Nc" 
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 px-6 py-3 bg-linear-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
                </svg>
                <span className="font-semibold">Listen on Spotify</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Quote Banner */}
        <div 
          className={`mt-20 text-center transform transition-all duration-1000 delay-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="inline-block bg-linear-to-r from-purple-900/50 via-pink-900/50 to-amber-900/50 backdrop-blur-sm border border-purple-500/30 rounded-2xl px-8 py-6">
            <p className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-linear-to-r from-purple-300 via-pink-300 to-amber-300">
              Touching hearts. Inspiring souls. Transforming lives.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}