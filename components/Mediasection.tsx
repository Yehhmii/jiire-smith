"use client";

import { useState, useEffect, useRef } from 'react';
import { Download, Image as ImageIcon, Video, FileText, Award, Trophy, Music, Mic2, Star, ExternalLink } from 'lucide-react';

export default function MediaSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'all' | 'photos' | 'videos'>('all');
  const [selectedMedia, setSelectedMedia] = useState<number | null>(null);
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

  // Awards with Lucide icons
  const awards = [
    {
      id: 1,
      title: "Best Gospel Artist",
      organization: "Music Awards 2024",
      year: "2024",
      icon: Trophy,
    },
    {
      id: 2,
      title: "Song of the Year",
      organization: "Faith Music Awards",
      year: "2024",
      icon: Music,
    },
    {
      id: 3,
      title: "Breakthrough Artist",
      organization: "Gospel Excellence",
      year: "2023",
      icon: Star,
    },
    {
      id: 4,
      title: "Best Live Performance",
      organization: "Soul Music Festival",
      year: "2023",
      icon: Mic2,
    },
  ];

  // Lifestyle/Media Gallery with social links
  const mediaGallery = [
    {
      id: 1,
      type: 'photo',
      image: '/images/media/lifestyle-1.jpg',
      title: 'Studio Session',
      category: 'Behind the Scenes',
      link: 'https://instagram.com/p/example1',
      platform: 'instagram',
    },
    {
      id: 2,
      type: 'photo',
      image: '/images/media/lifestyle-2.jpg',
      title: 'On Tour',
      category: 'Lifestyle',
      link: 'https://instagram.com/p/example2',
      platform: 'instagram',
    },
    {
      id: 3,
      type: 'video',
      image: '/images/media/video-thumb-1.jpg',
      title: 'Performance Highlight',
      category: 'Live Performance',
      link: 'https://youtube.com/watch?v=example1',
      platform: 'youtube',
    },
    {
      id: 4,
      type: 'photo',
      image: '/images/media/lifestyle-3.jpg',
      title: 'Photoshoot',
      category: 'Editorial',
      link: 'https://instagram.com/p/example3',
      platform: 'instagram',
    },
    {
      id: 5,
      type: 'video',
      image: '/images/media/video-thumb-2.jpg',
      title: 'Documentary Clip',
      category: 'Documentary',
      link: 'https://youtube.com/watch?v=example2',
      platform: 'youtube',
    },
    {
      id: 6,
      type: 'photo',
      image: '/images/media/lifestyle-4.jpg',
      title: 'Backstage',
      category: 'Behind the Scenes',
      link: 'https://instagram.com/p/example4',
      platform: 'instagram',
    },
  ];

  // Media Resources/Press Kit
  const mediaResources = [
    {
      id: 1,
      name: 'Press Release',
      type: 'PDF',
      size: '2.4 MB',
      icon: FileText,
      downloadLink: '#',
    },
    {
      id: 2,
      name: 'High-Res Photos',
      type: 'ZIP',
      size: '45.8 MB',
      icon: ImageIcon,
      downloadLink: '#',
    },
    {
      id: 3,
      name: 'Biography',
      type: 'PDF',
      size: '1.2 MB',
      icon: FileText,
      downloadLink: '#',
    },
    {
      id: 4,
      name: 'Performance Videos',
      type: 'ZIP',
      size: '120 MB',
      icon: Video,
      downloadLink: '#',
    },
  ];

  const filteredMedia = activeCategory === 'all' 
    ? mediaGallery 
    : mediaGallery.filter(item => item.type === activeCategory.slice(0, -1));

  return (
    <section 
      ref={sectionRef}
      id="media" 
      className="relative min-h-screen py-20 overflow-hidden"
    >
      {/* Unique Mature Background - Diagonal Split with Texture */}
      <div className="absolute inset-0 bg-linear-to-br from-gray-950 via-gray-900 to-black">
        {/* Diagonal amber accent */}
        <div className="absolute inset-0 bg-linear-to-tr from-amber-950/20 via-transparent to-transparent" />
        {/* Subtle grid texture */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(251, 191, 36, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(251, 191, 36, 0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />
        {/* Corner glow accents */}
        <div className="absolute top-0 right-0 w-125 h-125 bg-amber-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-125 h-125 bg-purple-600/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div 
          className={`text-center mb-16 transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-black mb-4">
            <span className="bg-linear-to-r from-amber-400 via-purple-400 to-pink-400 text-transparent bg-clip-text">
              AWARDS & MEDIA
            </span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg">
            Celebrating excellence & sharing the journey
          </p>
        </div>

        {/* Awards Showcase */}
        <div 
          className={`mb-20 transform transition-all duration-1000 delay-200 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="flex items-center gap-4 mb-8">
            <Award className="w-8 h-8 text-amber-400" strokeWidth={2.5} />
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-white">
              Awards & Recognition
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {awards.map((award, index) => {
              const Icon = award.icon;
              return (
                <div
                  key={award.id}
                  className="group relative bg-linear-to-br from-amber-900/20 to-purple-900/20 backdrop-blur-sm border border-amber-500/20 rounded-xl p-6 hover:border-amber-500/50 transition-all duration-300 hover:scale-105"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  {/* Icon with glow */}
                  <div className="relative inline-flex items-center justify-center w-16 h-16 mb-4">
                    <div className="absolute inset-0 bg-linear-to-br from-amber-500 to-amber-600 rounded-full blur-lg opacity-50 group-hover:opacity-75 transition-opacity duration-300" />
                    <div className="relative w-full h-full bg-linear-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center shadow-lg">
                      <Icon className="w-8 h-8 text-black" strokeWidth={2.5} />
                    </div>
                  </div>

                  {/* Year badge */}
                  <div className="absolute top-4 right-4 px-3 py-1 bg-amber-500 text-black text-xs font-bold rounded-full">
                    {award.year}
                  </div>

                  {/* Content */}
                  <h4 className="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                    {award.title}
                  </h4>
                  <p className="text-sm text-gray-400">
                    {award.organization}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Lifestyle & Media Gallery */}
        <div 
          className={`mb-20 transform transition-all duration-1000 delay-400 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-8 text-center sm:text-left">
            Lifestyle & Moments
          </h3>

          {/* Filter Tabs */}
          <div className="flex justify-center sm:justify-start gap-3 mb-8 flex-wrap">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-4 sm:px-6 py-2 rounded-full font-bold transition-all duration-300 text-sm sm:text-base ${
                activeCategory === 'all'
                  ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/30'
                  : 'bg-white/10 text-gray-400 hover:bg-white/20 hover:text-white'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setActiveCategory('photos')}
              className={`px-4 sm:px-6 py-2 rounded-full font-bold transition-all duration-300 text-sm sm:text-base ${
                activeCategory === 'photos'
                  ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/30'
                  : 'bg-white/10 text-gray-400 hover:bg-white/20 hover:text-white'
              }`}
            >
              Photos
            </button>
            <button
              onClick={() => setActiveCategory('videos')}
              className={`px-4 sm:px-6 py-2 rounded-full font-bold transition-all duration-300 text-sm sm:text-base ${
                activeCategory === 'videos'
                  ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/30'
                  : 'bg-white/10 text-gray-400 hover:bg-white/20 hover:text-white'
              }`}
            >
              Videos
            </button>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
            {filteredMedia.map((item) => (
              <a
                key={item.id}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer block"
              >
                {/* Image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{
                    backgroundImage: `url(${item.image})`,
                  }}
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-black via-black/50 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300" />

                {/* Type badge with platform icon */}
                <div className="absolute top-3 right-3 flex items-center gap-2">
                  {item.type === 'video' ? (
                    <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center shadow-lg">
                      <Video className="w-5 h-5 text-black" strokeWidth={2.5} />
                    </div>
                  ) : (
                    <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center shadow-lg">
                      <ImageIcon className="w-5 h-5 text-white" strokeWidth={2.5} />
                    </div>
                  )}
                </div>

                {/* Platform badge - bottom right */}
                <div className="absolute top-3 left-3">
                  <div className="px-2 py-1 bg-black/70 backdrop-blur-sm rounded-full flex items-center gap-1">
                    <ExternalLink className="w-3 h-3 text-amber-400" strokeWidth={2.5} />
                    <span className="text-white text-xs font-bold uppercase">
                      {item.platform}
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="absolute inset-0 flex flex-col justify-end p-3 sm:p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white font-bold text-sm sm:text-base mb-1 flex items-center gap-2">
                    {item.title}
                    <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </p>
                  <p className="text-gray-300 text-xs sm:text-sm">
                    {item.category}
                  </p>
                </div>

                {/* Play icon for videos */}
                {item.type === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center shadow-2xl">
                      <svg className="w-8 h-8 text-black ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </div>
                  </div>
                )}
              </a>
            ))}
          </div>
        </div>

        {/* Media Resources / Press Kit */}
        <div 
          className={`transform transition-all duration-1000 delay-600 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-8 text-center sm:text-left">
            Media Resources
          </h3>

          <div className="bg-linear-to-br from-amber-900/20 to-purple-900/20 backdrop-blur-sm border border-amber-500/20 rounded-2xl p-6 sm:p-8 md:p-10">
            <p className="text-gray-300 text-base sm:text-lg mb-8 text-center sm:text-left">
              Download high-quality assets for press, media, and promotional use.
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {mediaResources.map((resource) => {
                const Icon = resource.icon;
                return (
                  <a
                    key={resource.id}
                    href={resource.downloadLink}
                    className="group flex flex-col items-center sm:items-start gap-4 p-4 sm:p-6 bg-black/30 rounded-xl border border-amber-500/20 hover:border-amber-500/50 transition-all duration-300 hover:scale-105"
                  >
                    {/* Icon */}
                    <div className="relative">
                      <div className="w-14 h-14 sm:w-16 sm:h-16 bg-linear-to-br from-amber-500 to-amber-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                        <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-black" strokeWidth={2} />
                      </div>
                      
                      {/* Download badge */}
                      <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center shadow-lg">
                        <Download className="w-4 h-4 text-black" strokeWidth={3} />
                      </div>
                    </div>

                    {/* Info */}
                    <div className="flex-1 text-center sm:text-left">
                      <h4 className="text-white font-bold text-sm sm:text-base mb-1 group-hover:text-amber-400 transition-colors">
                        {resource.name}
                      </h4>
                      <p className="text-gray-400 text-xs sm:text-sm">
                        {resource.type} • {resource.size}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Contact for more */}
            <div className="mt-8 text-center">
              <p className="text-gray-400 text-sm mb-4">
                Need more assets or have media inquiries?
              </p>
              <button className="px-6 sm:px-8 py-3 bg-linear-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-black rounded-lg font-bold transition-all duration-300 transform hover:scale-105 text-sm sm:text-base shadow-lg shadow-amber-500/30">
                Contact Press Team
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}