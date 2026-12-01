import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Hero({ onExploreDepartments, onExploreProjects }) {
  const slides = [
    {
      id: 1,
      image: '/images/hero-slide-1.png',
      alt: 'Nurudeen Obe Complex, Ejigbo LCDA - Secretariat Commissioning Ceremony',
      title: 'Nurudeen Obe Complex',
      subtitle: 'Ejigbo LCDA Secretariat Commissioning',
      position: 'object-[center_top]',
      headingLine1: 'Building a Better',
      headingLine2: 'Ejigbo Together.',
      description:
        'A more developed, peaceful and prosperous Ejigbo through good governance, quality services and sustainable community development.'
    },
    {
      id: 2,
      image: '/images/hero-slide-2.png',
      alt: 'Nurudeen Obe Complex, Ejigbo LCDA - Aerial Civic Assembly',
      title: 'Nurudeen Obe Complex',
      subtitle: 'Secretariat Headquarters Aerial View',
      position: 'object-[center_top]',
      headingLine1: 'Serving Our People',
      headingLine2: 'With Purpose & Vision.',
      description:
        'Delivering modern infrastructure, accessible healthcare, quality education, and inclusive economic growth across every ward in Ejigbo LCDA.'
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-play interval for smooth cross-fading
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const activeSlide = slides[currentSlide];

  return (
    <section className="relative w-full overflow-hidden min-h-[480px] md:min-h-[540px] lg:min-h-[600px] flex items-center bg-[#091A3C]">
      {/* Background Animated Slider with Cross-Fade */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {slides.map((slide, index) => {
          const isActive = index === currentSlide;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100 z-1' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                className={`w-full h-full object-cover ${slide.position || 'object-top'} origin-top transform transition-transform duration-[7000ms] ease-out ${
                  isActive ? 'scale-105' : 'scale-100'
                }`}
              />
            </div>
          );
        })}

        {/* High-Contrast Left-Side Gradient Overlay for crystal-clear readability */}
        <div className="absolute inset-0 z-2 bg-gradient-to-r from-[#091A3C]/95 via-[#091A3C]/80 md:via-[#091A3C]/65 to-black/35 pointer-events-none" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-16 md:py-24 w-full">
        <div className="max-w-2xl text-left">
          {/* Animated Heading & Supporting Text synced with current slide */}
          <div key={activeSlide.id} className="animate-in fade-in slide-in-from-bottom-2 duration-700">
            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold text-white leading-[1.15] tracking-tight mb-4 drop-shadow-sm">
              {activeSlide.headingLine1} <br className="hidden sm:inline" />
              <span className="text-white">{activeSlide.headingLine2}</span>
            </h1>

            {/* Supporting Text */}
            <p className="text-gray-100 text-sm sm:text-base md:text-lg font-normal mb-8 leading-relaxed max-w-xl drop-shadow min-h-[3.5rem] sm:min-h-[4rem]">
              {activeSlide.description}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
            {/* Red Button: Explore Departments */}
            <button
              onClick={onExploreDepartments}
              className="inline-flex items-center justify-center gap-2 bg-[#E83225] hover:bg-[#c92419] text-white font-semibold text-sm sm:text-base px-6 py-3 rounded-md transition-all duration-200 shadow-md hover:shadow-lg hover:translate-x-0.5 group"
            >
              <span>Explore Departments</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Translucent/Bordered Button: Our Projects */}
            <button
              onClick={onExploreProjects}
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm sm:text-base px-6 py-3 rounded-md border border-white/60 backdrop-blur-sm transition-all duration-200 shadow-sm group"
            >
              <span>Our Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Slide Navigation Controls & Indicators at Bottom Right */}
      <div className="absolute bottom-5 right-4 sm:right-8 z-20 flex items-center gap-3">
        {/* Caption badge */}
        <div className="hidden sm:flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full text-[11px] text-gray-200 border border-white/15">
          <span className="w-2 h-2 rounded-full bg-[#E83225] animate-pulse" />
          <span>{activeSlide.subtitle}</span>
        </div>

        {/* Arrow Buttons */}
        <div className="flex items-center gap-1 bg-black/40 backdrop-blur-md p-1 rounded-full border border-white/15 text-white">
          <button
            onClick={prevSlide}
            aria-label="Previous Slide"
            className="w-7 h-7 rounded-full hover:bg-white/20 flex items-center justify-center transition"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Dots Indicator */}
          <div className="flex items-center gap-1.5 px-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentSlide === i ? 'w-5 bg-[#E83225]' : 'w-2 bg-white/50 hover:bg-white'
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            aria-label="Next Slide"
            className="w-7 h-7 rounded-full hover:bg-white/20 flex items-center justify-center transition"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
