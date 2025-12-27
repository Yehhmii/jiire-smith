"use client";

import { useState } from 'react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-md border-b border-purple-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="shrink-0">
            <h1 className="text-2xl font-bold tracking-wider bg-linear-to-r from-amber-400 to-amber-600 text-transparent bg-clip-text">
              JIIRE SMITH
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('home')}
             className="text-gray-300 hover:text-amber-400 transition-colors duration-200 text-sm tracking-wide">
              HOME
            </button>
            <button onClick={() => scrollToSection('about')}
             className="text-gray-300 hover:text-amber-400 transition-colors duration-200 text-sm tracking-wide">
              ABOUT
            </button>
            <button onClick={() => scrollToSection('music')}
             className="text-gray-300 hover:text-amber-400 transition-colors duration-200 text-sm tracking-wide">
              MUSIC
            </button>
            <button onClick={() => scrollToSection('shows')}
             className="text-gray-300 hover:text-amber-400 transition-colors duration-200 text-sm tracking-wide">
              SHOWS
            </button>
            <button onClick={() => scrollToSection('media')}
             className="text-gray-300 hover:text-amber-400 transition-colors duration-200 text-sm tracking-wide">
              MEDIA
            </button>
            <button onClick={() => scrollToSection('booking')}
             className="cursor-pointer px-6 py-2 bg-linear-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black font-bold rounded-md transition-all duration-200 shadow-lg shadow-amber-500/20">
              Book Now
            </button>
            
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-amber-400 hover:text-amber-500 focus:outline-none"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-purple-500/20 mt-2 pt-4">
            <div className="flex flex-col space-y-4">
              <button onClick={() => scrollToSection('home')}
              className="text-gray-300 hover:text-amber-400 transition-colors duration-200 text-sm tracking-wide">
                HOME
              </button>
              <button onClick={() => scrollToSection('about')}
              className="text-gray-300 hover:text-amber-400 transition-colors duration-200 text-sm tracking-wide">
                ABOUT
              </button>
              <button onClick={() => scrollToSection('music')}
              className="text-gray-300 hover:text-amber-400 transition-colors duration-200 text-sm tracking-wide">
                MUSIC
              </button>
              <button onClick={() => scrollToSection('shows')}
              className="text-gray-300 hover:text-amber-400 transition-colors duration-200 text-sm tracking-wide">
                SHOWS
              </button>
              <button onClick={() => scrollToSection('media')}
              className="text-gray-300 hover:text-amber-400 transition-colors duration-200 text-sm tracking-wide">
                MEDIA
              </button>
              <button onClick={() => scrollToSection('booking')}
              className="cursor-pointer px-6 py-2 bg-linear-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black font-bold rounded-md transition-all duration-200 shadow-lg shadow-amber-500/20">
                Book Now
              </button>
              
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}