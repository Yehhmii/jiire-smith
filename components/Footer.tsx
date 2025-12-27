"use client";

import { useState } from 'react';
import { Mail, Instagram, Youtube, Twitter, Facebook, Music, Send} from 'lucide-react';
import { FaSpotify } from "react-icons/fa";

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubscribing(true);
    
    setTimeout(() => {
      setIsSubscribing(false);
      alert('Thank you for subscribing!');
      setEmail('');
    }, 2000);
  };

  const currentYear = new Date().getFullYear();

  // Navigation Links
  const footerLinks = {
    navigate: [
      { name: 'Home', href: '#home' },
      { name: 'About', href: '#about' },
      { name: 'Music', href: '#music' },
      { name: 'Shows', href: '#shows' },
    ],
    connect: [
      { name: 'Media', href: '#media' },
      { name: 'Contact', href: '#contact' },
      { name: 'Press Kit', href: '#media' },
      { name: 'Book Now', href: '#contact' },
    ],
    legal: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Cookie Policy', href: '#' },
    ],
  };

  // Social Links
  const socialLinks = [
    {
      name: 'Instagram',
      icon: Instagram,
      href: 'https://instagram.com/jiiresmith',
      color: 'from-purple-600 to-pink-600',
    },
    {
      name: 'YouTube',
      icon: Youtube,
      href: 'https://youtube.com/jiiresmith',
      color: 'from-red-600 to-red-700',
    },
    {
      name: 'Twitter',
      icon: Twitter,
      href: 'https://twitter.com/jiiresmith',
      color: 'from-blue-500 to-blue-600',
    },
    {
      name: 'Facebook',
      icon: Facebook,
      href: 'https://facebook.com/jiiresmith',
      color: 'from-blue-600 to-blue-700',
    },
    {
      name: 'Spotify',
      icon: FaSpotify,
      href: 'https://open.spotify.com/artist/jiiresmith',
      color: 'from-green-600 to-green-700',
    },
    {
      name: 'Apple Music',
      icon: Music,
      href: 'https://music.apple.com/artist/jiiresmith',
      color: 'from-red-600 to-red-600',
    },
  ];

  return (
    <footer className="relative bg-black border-t border-purple-500/20">
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Content */}
        <div className="py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
            
            {/* Brand Section - Large on Desktop */}
            <div className="lg:col-span-5">
              {/* Logo/Name */}
              <h3 className="text-3xl sm:text-4xl font-black mb-4">
                <span className="bg-gradient-to-r from-amber-400 to-purple-400 text-transparent bg-clip-text">
                  JIIRE SMITH
                </span>
              </h3>
              <p className="text-gray-400 mb-6 text-sm sm:text-base leading-relaxed">
                Gospel artist, songwriter, and worship leader inspiring souls through powerful music and authentic faith. 
                Experience worship that transforms.
              </p>

              {/* Newsletter Signup */}
              <div className="mb-6">
                <h4 className="text-white font-bold mb-3 text-sm sm:text-base">Stay Updated</h4>
                <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                  <div className="relative flex-1">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your email"
                      required
                      className="w-full pl-10 pr-3 py-2.5 bg-white/5 border border-purple-500/30 rounded-lg text-white text-sm placeholder-gray-500 focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubscribing}
                    className="px-4 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 disabled:from-gray-600 disabled:to-gray-700 text-black font-bold rounded-lg transition-all duration-300 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    {isSubscribing ? (
                      <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                  </button>
                </form>
              </div>

              {/* Tagline */}
              <p className="text-amber-400 font-semibold italic text-sm">
                "By Faith, Not By Sight"
              </p>
            </div>

            {/* Navigation Links */}
            <div className="lg:col-span-2">
              <h4 className="text-white font-bold mb-4 text-sm sm:text-base">Navigate</h4>
              <ul className="space-y-2.5">
                {footerLinks.navigate.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-amber-400 transition-colors text-sm block"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect Links */}
            <div className="lg:col-span-2">
              <h4 className="text-white font-bold mb-4 text-sm sm:text-base">Connect</h4>
              <ul className="space-y-2.5">
                {footerLinks.connect.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-amber-400 transition-colors text-sm block"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Links */}
            <div className="lg:col-span-3">
              <h4 className="text-white font-bold mb-4 text-sm sm:text-base">Legal</h4>
              <ul className="space-y-2.5 mb-6">
                {footerLinks.legal.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-amber-400 transition-colors text-sm block"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>

              {/* Contact Info */}
              <div className="space-y-2">
                <p className="text-gray-400 text-sm">
                  <span className="text-white font-semibold">Email:</span><br />
                  <a href="mailto:booking@jiiresmith.com" className="hover:text-amber-400 transition-colors">
                    booking@jiiresmith.com
                  </a>
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-purple-500/20" />

        {/* Bottom Bar */}
        <div className="py-6 sm:py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Copyright */}
            <div className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} Jiire Smith. All rights reserved.
              <span className="hidden sm:inline"> | </span>
              <span className="block sm:inline mt-1 sm:mt-0">
                Designed with <span className="text-amber-400">♥</span> for the Kingdom
              </span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-10 h-10 bg-gradient-to-br ${social.color} rounded-lg flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-lg`}
                    aria-label={social.name}
                  >
                    <Icon className="w-5 h-5 text-white" strokeWidth={2} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Gradient */}
      <div className="h-1 bg-gradient-to-r from-purple-600 via-amber-500 to-pink-600" />
    </footer>
  );
}