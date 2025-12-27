"use client";

import { useState, useEffect, useRef } from 'react';
import { MicVocal, Users2, Globe2, Star, type LucideIcon } from 'lucide-react';

export default function ShowsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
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

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Upcoming Shows
  const upcomingShows : any[] = [
    // {
    //   id: 1,
    //   date: "2025-01-15",
    //   venue: "Madison Square Garden",
    //   city: "New York",
    //   country: "USA",
    //   time: "8:00 PM",
    //   ticketLink: "https://tickets.com",
    //   soldOut: false,
    // },
    // {
    //   id: 2,
    //   date: "2025-02-20",
    //   venue: "O2 Arena",
    //   city: "London",
    //   country: "UK",
    //   time: "7:30 PM",
    //   ticketLink: "https://tickets.com",
    //   soldOut: false,
    // },
    // {
    //   id: 3,
    //   date: "2025-03-10",
    //   venue: "AccorHotels Arena",
    //   city: "Paris",
    //   country: "France",
    //   time: "9:00 PM",
    //   ticketLink: "https://tickets.com",
    //   soldOut: true,
    // },
  ];
  
  // To test empty state, replace the above with:
  // const upcomingShows = [];

  // Past Performance Images
  const pastPerformances = [
    {
      id: 1,
      image: "/images/shows/performance-1.jpg",
      venue: "Coachella 2024",
      date: "Apr 2024",
    },
    {
      id: 2,
      image: "/images/shows/performance-2.jpg",
      venue: "Essence Festival",
      date: "Jul 2024",
    },
    {
      id: 3,
      image: "/images/shows/performance-3.jpg",
      venue: "BET Experience",
      date: "Jun 2024",
    },
    {
      id: 4,
      image: "/images/shows/performance-4.jpg",
      venue: "Gospel Night",
      date: "Aug 2024",
    },
  ];

  // Testimonials
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Fan",
      image: "/images/testimonials/fan-1.jpg",
      text: "Jiire's performance was absolutely incredible! The energy, the passion, the message - everything was perfect. It was a night I'll never forget.",
      rating: 5,
    },
    {
      id: 2,
      name: "Michael Davis",
      role: "Event Organizer",
      image: "/images/testimonials/organizer-1.jpg",
      text: "Working with Jiire was a dream. Professional, talented, and his connection with the audience is unmatched. Our event was a massive success!",
      rating: 5,
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "Music Blogger",
      image: "/images/testimonials/blogger-1.jpg",
      text: "One of the most powerful live performances I've witnessed. Jiire Smith doesn't just perform - he transforms the entire atmosphere.",
      rating: 5,
    },
  ];

  // Stats
  const stats = [
    {
      id: 1,
      number: "100+",
      label: "Shows Performed",
      icon: MicVocal,
    },
    {
      id: 2,
      number: "50K+",
      label: "Fans Reached",
      icon: Users2,
    },
    {
      id: 3,
      number: "15+",
      label: "Cities Visited",
      icon: Globe2,
    },
    {
      id: 4,
      number: "98%",
      label: "Satisfaction Rate",
      icon: Star,
    },
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short',
      month: 'short', 
      day: 'numeric',
      year: 'numeric' 
    });
  };

  return (
    <section 
      ref={sectionRef}
      id="shows" 
      className="relative min-h-screen py-20 overflow-hidden bg-linear-to-b from-black via-purple-950/20 to-black"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div 
          className={`text-center mb-16 transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-black mb-4">
            <span className="bg-linear-to-r from-purple-400 via-amber-400 to-pink-400 text-transparent bg-clip-text">
              SHOWS & EVENTS
            </span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg">
            Experience the energy live
          </p>
        </div>

        {/* Stats Row */}
        <div 
          className={`grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16 transform transition-all duration-1000 delay-200 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.id}
                className="bg-linear-to-br from-purple-900/30 to-amber-900/30 backdrop-blur-sm border border-purple-500/20 rounded-xl p-4 sm:p-6 text-center hover:scale-105 hover:border-amber-500/40 transition-all duration-300 group"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Icon with linear background */}
                <div className="relative inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 mb-4 mx-auto">
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-linear-to-br from-amber-500 to-purple-500 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300" />
                  
                  {/* Icon container */}
                  <div className="relative w-full h-full bg-linear-to-br from-amber-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg shadow-amber-500/30 group-hover:shadow-amber-500/50 transition-all duration-300">
                    <Icon className="w-8 h-8 sm:w-10 sm:h-10 text-white" strokeWidth={2.5} />
                  </div>
                </div>

                {/* Number */}
                <div className="text-2xl sm:text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-linear-to-r from-amber-400 to-amber-500 mb-1 group-hover:from-amber-300 group-hover:to-amber-400 transition-all duration-300">
                  {stat.number}
                </div>

                {/* Label */}
                <div className="text-xs sm:text-sm text-gray-400 font-medium group-hover:text-gray-300 transition-colors duration-300">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Upcoming Shows */}
        <div 
          className={`mb-20 transform transition-all duration-1000 delay-400 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-8 text-center sm:text-left">
            Upcoming Shows
          </h3>

          {upcomingShows.length > 0 ? (
            <div className="space-y-4">
              {upcomingShows.map((show) => (
                <div
                  key={show.id}
                  className="bg-linear-to-r from-purple-900/20 to-purple-800/10 backdrop-blur-sm border border-purple-500/20 rounded-xl p-4 sm:p-6 hover:border-amber-500/50 transition-all duration-300 group"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    
                    {/* Left: Date & Time */}
                    <div className="flex items-start sm:items-center gap-4">
                      <div className="shrink-0 bg-amber-500 rounded-lg p-3 sm:p-4 text-center min-w-17.5 sm:min-w-20">
                        <div className="text-xl sm:text-2xl font-black text-black">
                          {new Date(show.date).getDate()}
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-black uppercase">
                          {new Date(show.date).toLocaleDateString('en-US', { month: 'short' })}
                        </div>
                      </div>

                      <div className="flex-1">
                        <h4 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-1 group-hover:text-amber-400 transition-colors">
                          {show.venue}
                        </h4>
                        <p className="text-sm sm:text-base text-gray-400 mb-1">
                          {show.city}, {show.country}
                        </p>
                        <p className="text-xs sm:text-sm text-gray-500">
                          {show.time} • {formatDate(show.date)}
                        </p>
                      </div>
                    </div>

                    {/* Right: CTA Button */}
                    <div className="shrink-0">
                      {show.soldOut ? (
                        <div className="px-6 sm:px-8 py-3 bg-gray-600 text-white rounded-lg font-bold text-center text-sm sm:text-base">
                          Sold Out
                        </div>
                      ) : (
                        <a
                          href={show.ticketLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block px-6 sm:px-8 py-3 bg-linear-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black rounded-lg font-bold text-center transform hover:scale-105 transition-all duration-300 text-sm sm:text-base"
                        >
                          Get Tickets
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            // Empty State
            <div className="bg-linear-to-br from-purple-900/20 to-amber-900/20 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8 sm:p-12 md:p-16 text-center">
              <div className="max-w-md mx-auto">
                {/* Icon */}
                <div className="w-20 h-20 sm:w-24 sm:h-24 bg-linear-to-br from-purple-600 to-amber-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 sm:w-12 sm:h-12 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                    <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>

                {/* Text */}
                <h4 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3">
                  No Upcoming Shows Yet
                </h4>
                <p className="text-sm sm:text-base text-gray-400 mb-6">
                  New dates are being announced soon. Stay tuned for upcoming performances and events!
                </p>

                {/* CTA Button */}
                {/* <button className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 bg-linear-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg font-bold transition-all duration-300 transform hover:scale-105 text-sm sm:text-base">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  Get Notified
                </button> */}
              </div>
            </div>
          )}
        </div>

        {/* Past Performances Gallery */}
        <div 
          className={`mb-20 transform transition-all duration-1000 delay-600 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-8 text-center sm:text-left">
            Past Performances
          </h3>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {pastPerformances.map((performance) => (
              <div
                key={performance.id}
                className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer"
              >
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{
                    backgroundImage: `url(${performance.image})`,
                  }}
                />
                <div className="absolute inset-0 bg-linear-to-t from-black via-black/50 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300" />
                
                {/* Info on hover */}
                <div className="absolute inset-0 flex flex-col justify-end p-3 sm:p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white font-bold text-sm sm:text-base mb-1">
                    {performance.venue}
                  </p>
                  <p className="text-gray-300 text-xs sm:text-sm">
                    {performance.date}
                  </p>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* Testimonials Carousel */}
        <div 
          className={`mb-12 transform transition-all duration-1000 delay-800 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-8 text-center">
            What People Say
          </h3>

          <div className="relative max-w-4xl mx-auto">
            {/* Testimonials */}
            <div className="relative h-64 sm:h-56 md:h-48 overflow-hidden">
              {testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className={`absolute inset-0 transition-all duration-1000 ${
                    activeTestimonial === index 
                      ? 'opacity-100 translate-x-0' 
                      : 'opacity-0 translate-x-full'
                  }`}
                >
                  <div className="bg-linear-to-br from-purple-900/40 to-amber-900/40 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6 sm:p-8 md:p-10 h-full flex flex-col justify-center">
                    {/* Stars */}
                    <div className="flex gap-1 mb-4 justify-center sm:justify-start">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <svg key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>

                    {/* Quote */}
                    <p className="text-gray-200 text-base sm:text-lg md:text-xl italic mb-6 text-center sm:text-left">
                      "{testimonial.text}"
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-4 justify-center sm:justify-start">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-linear-to-br from-purple-600 to-amber-600 flex items-center justify-center text-white font-bold text-lg sm:text-xl">
                        {testimonial.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-white font-bold text-sm sm:text-base">
                          {testimonial.name}
                        </p>
                        <p className="text-gray-400 text-xs sm:text-sm">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Indicators */}
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`transition-all duration-300 rounded-full ${
                    activeTestimonial === index 
                      ? 'w-8 h-2 bg-amber-400' 
                      : 'w-2 h-2 bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}