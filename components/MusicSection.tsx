"use client";

import { useState, useEffect, useRef } from 'react';

export default function MusicSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  const [hoveredTrack, setHoveredTrack] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false); // Add this state
  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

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

  // Featured Release
  const featuredRelease = {
    title: "Baby, You're a Diamond",
    subtitle: "Latest Single",
    year: "2024",
    date: "Nov 6, 2025",
    type: "SINGLE",
    videoUrl: "/videos/baby-diamond-loop.mp4",
    streamingLinks: {
      spotify: "https://open.spotify.com/track/192MdEm9dsUDNkLItQiUuy",
      appleMusic: "https://music.apple.com/...",
      youtube: "https://youtube.com/...",
    },
  };

  // All Music Tracks
  const allTracks = [
    {
      id: 1,
      title: "Baby, You're a Diamond",
      type: "SINGLE",
      date: "Nov 6, 2025",
      coverArt: "/images/music/baby-diamond.jpg",
      category: "singles",
      streamingLinks: {
        spotify: "https://open.spotify.com/track/192MdEm9dsUDNkLItQiUuy",
        appleMusic: "#",
        youtube: "#",
      }
    },
    {
      id: 2,
      title: "Celebrate",
      type: "SINGLE",
      date: "Aug 29, 2025",
      coverArt: "/images/music/celebrate.jpg",
      category: "singles",
      streamingLinks: {
        spotify: "https://open.spotify.com/track/29Rp08mNmkFdB494p2RewS",
        appleMusic: "#",
        youtube: "#",
      }
    },
    {
      id: 3,
      title: "Bus 170",
      type: "SINGLE",
      date: "Oct 13, 2022",
      coverArt: "/images/music/bus170.jpg",
      category: "singles",
    //   badge: "Coming Soon",
      streamingLinks: {
        spotify: "https://open.spotify.com/track/2is2wvMBkcEU0O7kUD1LQI",
        appleMusic: "#",
        youtube: "#",
      }
    },
    {
      id: 4,
      title: "She Goes",
      type: "SINGLE",
      date: "Nov 1, 2023",
      coverArt: "/images/music/shegoes.jpg",
      category: "singles",
      streamingLinks: {
        spotify: "https://open.spotify.com/track/0ZrItRiz1WyEJoPsgKq6gE",
        appleMusic: "#",
        youtube: "#",
      }
    },
    {
      id: 5,
      title: "Never Strong",
      type: "SINGLE",
      date: "Jan 25, 2023",
      coverArt: "/images/music/neverstrong.jpg",
      category: "singles",
      streamingLinks: {
        spotify: "https://open.spotify.com/track/2xCBsnu9it9TyqqZwy268C",
        appleMusic: "#",
        youtube: "#",
      }
    },
    {
      id: 6,
      title: "19",
      type: "SINGLE",
      date: "Jan 25, 2023",
      coverArt: "/images/music/19.jpg",
      category: "singles",
      streamingLinks: {
        spotify: "https://open.spotify.com/track/6IseBxmCZY0y4RWyMCFAyL",
        appleMusic: "#",
        youtube: "#",
      }
    },
  ];

  // Filter tracks based on active tab
  const filteredTracks = activeTab === 'all' 
    ? allTracks 
    : activeTab === 'singles'
    ? allTracks.filter(t => t.category === 'singles')
    : allTracks.filter(t => t.category === 'albums');

  // Auto-scroll carousel effect - SMOOTH CONTINUOUS LOOP
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer || isPaused) return;

    let animationFrameId: number;
    const scrollSpeed = 0.5; // Pixels per frame (adjust for speed)

    const smoothScroll = () => {
      if (scrollContainer) {
        const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth;
        
        // Smoothly increment scroll position
        scrollContainer.scrollLeft += scrollSpeed;

        // When we reach the end, loop back to start
        if (scrollContainer.scrollLeft >= maxScroll) {
          scrollContainer.scrollLeft = 0;
        }
      }
      
      animationFrameId = requestAnimationFrame(smoothScroll);
    };

    // Start the smooth scroll animation
    animationFrameId = requestAnimationFrame(smoothScroll);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [filteredTracks, isPaused]);

  return (
    <section 
      ref={sectionRef}
      id="music" 
      className="relative min-h-screen py-20 overflow-hidden bg-black"
    >
      {/* Gradient background */}
      <div className="absolute inset-0 bg-linear-to-b from-black via-purple-950/20 to-black" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div 
          className={`text-center mb-16 transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h2 className="text-5xl md:text-7xl font-black mb-4">
            <span className="bg-linear-to-r from-amber-400 via-pink-400 to-purple-400 text-transparent bg-clip-text">
              MUSIC
            </span>
          </h2>
        </div>

        {/* Featured Release with Video Background */}
        <div 
          className={`mb-16 transform transition-all duration-1000 delay-200 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="relative h-125 rounded-2xl overflow-hidden group">
            {/* Video Background */}
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            >
              <source src={featuredRelease.videoUrl} type="video/mp4" />
            </video>

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/50" />
            <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent" />

            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12">
              {/* Featured Badge */}
              <div className="inline-flex items-center gap-2 mb-4 w-fit">
                <div className="px-4 py-1 bg-white text-black font-bold text-sm rounded-full">
                  Featured
                </div>
                <div className="px-4 py-1 bg-amber-500/20 border border-amber-500 text-amber-400 font-bold text-sm rounded-full">
                  {featuredRelease.type}
                </div>
              </div>

              {/* Title */}
              <h3 className="text-4xl md:text-6xl font-black text-white mb-2">
                {featuredRelease.title}
              </h3>
              <p className="text-gray-300 text-lg mb-6">{featuredRelease.date}</p>

              {/* Streaming buttons */}
              <div className="flex flex-wrap gap-3">
                <a 
                  href={featuredRelease.streamingLinks.spotify}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 rounded-full transition-all duration-300 transform hover:scale-105"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
                  </svg>
                  <span className="font-semibold">Spotify</span>
                </a>

                <a 
                  href={featuredRelease.streamingLinks.appleMusic}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 bg-linear-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 rounded-full transition-all duration-300 transform hover:scale-105"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.994 6.124a9.23 9.23 0 00-.24-2.19c-.317-1.31-1.062-2.31-2.18-3.043a5.022 5.022 0 00-1.877-.726 10.496 10.496 0 00-1.564-.15c-.04-.003-.083-.01-.124-.013H5.986c-.152.01-.303.017-.455.026-.747.043-1.49.123-2.193.4-1.336.53-2.3 1.452-2.865 2.78-.192.448-.292.925-.363 1.408a10.61 10.61 0 00-.1 1.18c0 .032-.007.062-.01.093v12.223c.01.14.017.283.027.424.05.815.154 1.624.497 2.373.65 1.42 1.738 2.353 3.234 2.801.42.127.856.187 1.293.228.555.052 1.11.1 1.667.136h11.03c.12 0 .24-.007.362-.01a10.35 10.35 0 002.09-.32c1.624-.495 2.655-1.545 3.186-3.13.15-.45.232-.92.272-1.4.05-.6.077-1.2.077-1.8V6.226c-.007-.034-.004-.07-.01-.102zm-12.45 11.973V9.506l6.5 4.295-6.5 4.296z"/>
                  </svg>
                  <span className="font-semibold">Apple Music</span>
                </a>

                <a 
                  href={featuredRelease.streamingLinks.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 rounded-full transition-all duration-300 transform hover:scale-105"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                  <span className="font-semibold">YouTube</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div 
          className={`transform transition-all duration-1000 delay-400 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          {/* Mobile: horizontal scroll, Desktop: centered */}
          <div className="-mx-4 sm:mx-0 overflow-x-auto scrollbar-hide ">
            <div className="flex gap-2 sm:gap-3 md:gap-4 mb-8  sm:px-0 justify-start sm:justify-center min-w-max sm:min-w-0">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-4 sm:px-5 md:px-6 text-[10px] py-2 sm:py-2.5 font-bold rounded-full transition-all duration-300 whitespace-nowrap text-sm sm:text-base shrink-0 ${
                  activeTab === 'all'
                    ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20'
                    : 'bg-white/10 text-gray-400 hover:bg-white/20 hover:text-white'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setActiveTab('singles')}
                className={`px-4 sm:px-5 md:px-6 text-[10px] py-2 sm:py-2.5 font-bold rounded-full transition-all duration-300 whitespace-nowrap text-sm sm:text-base shrink-0 ${
                  activeTab === 'singles'
                    ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20'
                    : 'bg-white/10 text-gray-400 hover:bg-white/20 hover:text-white'
                }`}
              >
                Singles
              </button>
              <button
                onClick={() => setActiveTab('albums')}
                className={`px-4 sm:px-5 md:px-6 text-[10px] py-2 sm:py-2.5 font-bold rounded-full transition-all duration-300 whitespace-nowrap text-sm sm:text-base shrink-0 ${
                  activeTab === 'albums'
                    ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20'
                    : 'bg-white/10 text-gray-400 hover:bg-white/20 hover:text-white'
                }`}
              >
                Albums/EPs
              </button>
              <button
                onClick={() => setActiveTab('coming')}
                className={`px-4 sm:px-5 md:px-6 text-[10px] py-2 sm:py-2.5 font-bold rounded-full transition-all duration-300 whitespace-nowrap text-sm sm:text-base shrink-0 ${
                  activeTab === 'coming'
                    ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20'
                    : 'bg-white/10 text-gray-400 hover:bg-white/20 hover:text-white'
                }`}
              >
                Coming Soon
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Scrolling Row */}
        <div 
          className={`transform transition-all duration-1000 delay-600 -mx-4 sm:mx-0 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div 
            ref={scrollRef}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 px-4 sm:px-0 scrollbar-hide scroll-smooth touch-pan-x"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch',
            }}
          >
            {filteredTracks.map((track) => (
              <div
                key={track.id}
                onMouseEnter={() => setHoveredTrack(track.id)}
                onMouseLeave={() => setHoveredTrack(null)}
                className="relative shrink-0 w-48 sm:w-56 md:w-64 group cursor-pointer"
              >
                {/* Cover Art */}
                <div className="relative aspect-square rounded-xl overflow-hidden mb-3">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={{
                      backgroundImage: `url(${track.coverArt})`,
                    }}
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors duration-300" />

                  {/* Type Badge */}
                  <div className="absolute top-3 left-3 px-3 py-1 bg-purple-600 text-white text-xs font-bold rounded-full">
                    {track.type}
                  </div>

                  {/* Coming Soon Badge */}
                  {/* {track.badge && (
                    <div className="absolute top-3 right-3 px-3 py-1 bg-amber-500 text-black text-xs font-bold rounded-full">
                      {track.badge}
                    </div>
                  )} */}

                  {/* Streaming Links on Hover */}
                  <div 
                    className={`absolute inset-0 flex items-center justify-center gap-4 transition-opacity duration-300 ${
                      hoveredTrack === track.id ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <a 
                      href={track.streamingLinks.spotify}
                      className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300"
                      title="Spotify"
                    >
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
                      </svg>
                    </a>

                    <a 
                      href={track.streamingLinks.appleMusic}
                      className="w-12 h-12 bg-pink-600 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300"
                      title="Apple Music"
                    >
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M23.994 6.124a9.23 9.23 0 00-.24-2.19c-.317-1.31-1.062-2.31-2.18-3.043a5.022 5.022 0 00-1.877-.726 10.496 10.496 0 00-1.564-.15c-.04-.003-.083-.01-.124-.013H5.986c-.152.01-.303.017-.455.026-.747.043-1.49.123-2.193.4-1.336.53-2.3 1.452-2.865 2.78-.192.448-.292.925-.363 1.408a10.61 10.61 0 00-.1 1.18c0 .032-.007.062-.01.093v12.223c.01.14.017.283.027.424.05.815.154 1.624.497 2.373.65 1.42 1.738 2.353 3.234 2.801.42.127.856.187 1.293.228.555.052 1.11.1 1.667.136h11.03c.12 0 .24-.007.362-.01a10.35 10.35 0 002.09-.32c1.624-.495 2.655-1.545 3.186-3.13.15-.45.232-.92.272-1.4.05-.6.077-1.2.077-1.8V6.226c-.007-.034-.004-.07-.01-.102zm-12.45 11.973V9.506l6.5 4.295-6.5 4.296z"/>
                      </svg>
                    </a>

                    <a 
                      href={track.streamingLinks.youtube}
                      className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300"
                      title="YouTube"
                    >
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                      </svg>
                    </a>
                  </div>
                </div>

                {/* Info */}
                <h4 className="text-white font-bold text-base sm:text-lg mb-1 line-clamp-1">
                  {track.title}
                </h4>
                <p className="text-gray-400 text-xs sm:text-sm">{track.date}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* CSS to hide scrollbar */}
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}