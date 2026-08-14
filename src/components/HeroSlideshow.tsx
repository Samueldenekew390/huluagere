import React, { useState, useEffect, useRef } from 'react';
import { HeroSlide, Language, PageView } from '../types';
import { translations } from '../translations';
import { ChevronLeft, ChevronRight, Calendar, ArrowRight, ShieldCheck, Award, Globe2, FileCheck2 } from 'lucide-react';

interface HeroSlideshowProps {
  slides: HeroSlide[];
  currentLang: Language;
  onPageChange: (page: PageView) => void;
  onOpenBooking: () => void;
}

export const HeroSlideshow: React.FC<HeroSlideshowProps> = ({
  slides,
  currentLang,
  onPageChange,
  onOpenBooking,
}) => {
  const activeSlides = slides.filter((s) => s.active).sort((a, b) => a.order - b.order);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const t = translations[currentLang];

  useEffect(() => {
    if (activeSlides.length <= 1 || isPaused) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % activeSlides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [activeSlides.length, isPaused]);

  if (!activeSlides.length) return null;

  const currentSlide = activeSlides[currentIndex] || activeSlides[0];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + activeSlides.length) % activeSlides.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % activeSlides.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;

    if (diff > 50) {
      handleNext();
    } else if (diff < -50) {
      handlePrev();
    }
    touchStartX.current = null;
  };

  const handleCtaClick = (link: PageView) => {
    if (link === 'book') {
      onOpenBooking();
    } else {
      onPageChange(link);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div
      className="relative w-full min-h-[520px] sm:h-[600px] lg:h-[650px] py-12 sm:py-0 bg-[#071628] overflow-hidden select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background Images with Overlay */}
      {activeSlides.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          {/* Background Image */}
          <img
            src={slide.image}
            alt="Huluagerie Legal & Translation Services"
            className="w-full h-full object-cover object-center transform scale-105 transition-transform duration-10000"
            loading={idx === 0 ? 'eager' : 'lazy'}
          />

          {/* Dark Professional Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3A]/95 via-[#0B1F3A]/85 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A] via-transparent to-black/40" />
        </div>
      ))}

      {/* Main Slide Content */}
      <div className="relative z-20 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
        <div className="max-w-3xl space-y-4 sm:space-y-6 pt-8">
          {/* Gold Badge Identifier */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 text-xs font-semibold tracking-wider uppercase animate-fadeIn">
            <ShieldCheck size={14} className="text-amber-400 shrink-0" />
            <span>Huluagerie Law & Translation Center</span>
          </div>

          {/* Dynamic Slide Title */}
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-white leading-tight tracking-tight drop-shadow-md">
            {currentSlide.title[currentLang] || currentSlide.title['en']}
          </h1>

          {/* Dynamic Subtitle */}
          <p className="text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed font-sans max-w-2xl font-light">
            {currentSlide.subtitle[currentLang] || currentSlide.subtitle['en']}
          </p>

          {/* Slide CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
            <button
              onClick={() => handleCtaClick(currentSlide.buttonLink)}
              className="px-6 py-3.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-[#0B1F3A] font-bold text-sm sm:text-base flex items-center gap-2 shadow-xl hover:shadow-amber-500/30 transition-all duration-200 transform active:scale-95"
            >
              <Calendar size={18} />
              <span>{currentSlide.buttonText[currentLang] || currentSlide.buttonText['en']}</span>
              <ArrowRight size={18} className="rtl:rotate-180" />
            </button>

            <button
              onClick={() => {
                onPageChange('legal-services');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-5 py-3.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-white font-medium text-sm sm:text-base border border-slate-600 backdrop-blur-sm transition-all"
            >
              {t.exploreServices}
            </button>
          </div>

          {/* Trust Indicators Bar */}
          <div className="pt-6 sm:pt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-slate-700/60 text-xs text-slate-300 font-medium">
            <div className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-amber-400 shrink-0" />
              <span>{t.trustLegal}</span>
            </div>
            <div className="flex items-center gap-2">
              <Award size={16} className="text-emerald-400 shrink-0" />
              <span>{t.trustBusiness}</span>
            </div>
            <div className="flex items-center gap-2">
              <FileCheck2 size={16} className="text-amber-400 shrink-0" />
              <span>{t.trustInternational}</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe2 size={16} className="text-blue-400 shrink-0" />
              <span>{t.trustMultilingual}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrow Controls */}
      <button
        onClick={handlePrev}
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 p-2.5 sm:p-3 rounded-full bg-slate-900/60 hover:bg-slate-900 text-white backdrop-blur-md border border-slate-700 transition-all focus:outline-none"
        aria-label="Previous Slide"
      >
        <ChevronLeft size={20} className="rtl:rotate-180" />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 p-2.5 sm:p-3 rounded-full bg-slate-900/60 hover:bg-slate-900 text-white backdrop-blur-md border border-slate-700 transition-all focus:outline-none"
        aria-label="Next Slide"
      >
        <ChevronRight size={20} className="rtl:rotate-180" />
      </button>

      {/* Slide Indicator Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
        {activeSlides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`transition-all duration-300 rounded-full ${
              idx === currentIndex
                ? 'w-8 h-2.5 bg-amber-400'
                : 'w-2.5 h-2.5 bg-slate-500/70 hover:bg-white'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
