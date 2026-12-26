import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Info,
  Megaphone,
} from 'lucide-react';
import { TRANSLATIONS } from '../i18n';
import type { Language, SiteSettings } from '../types';

interface HeroSliderProps {
  lang: Language;
  siteSettings?: SiteSettings;
  onPrimaryAction: (slideIndex: number) => void;
  onSecondaryAction: (slideIndex: number) => void;
}

const HERO_SRCSET_MAP: Record<string, string> = {
  '/assets/optimized/hero-mosque-1376.webp':
    '/assets/optimized/hero-mosque-640.webp 640w, /assets/optimized/hero-mosque-1024.webp 1024w, /assets/optimized/hero-mosque-1376.webp 1376w',
  '/assets/optimized/hero-study-1376.webp':
    '/assets/optimized/hero-study-640.webp 640w, /assets/optimized/hero-study-1024.webp 1024w, /assets/optimized/hero-study-1376.webp 1376w',
};

export const HeroSlider: React.FC<HeroSliderProps> = ({
  lang,
  siteSettings,
  onPrimaryAction,
  onSecondaryAction,
}) => {
  const t = TRANSLATIONS[lang];
  const slides = t.hero.slides.map((slide, idx) => {
    if (idx !== 0 || !siteSettings) return slide;
    if (lang === 'en') {
      return {
        ...slide,
        badge: siteSettings.heroBadgeEn || slide.badge,
        title1: siteSettings.heroTitle1En || slide.title1,
        title2: siteSettings.heroTitle2En || slide.title2,
        subtitle: siteSettings.heroSubtitleEn || slide.subtitle,
      };
    }
    if (lang === 'bn') {
      return {
        ...slide,
        badge: siteSettings.heroBadgeBn || slide.badge,
        title1: siteSettings.heroTitle1Bn || slide.title1,
        title2: siteSettings.heroTitle2Bn || slide.title2,
        subtitle: siteSettings.heroSubtitleBn || slide.subtitle,
      };
    }
    return slide;
  });
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [loadSecondarySlides, setLoadSecondarySlides] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoadSecondarySlides(true), 3500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (activeIndex > 0 && !loadSecondarySlides) {
      setLoadSecondarySlides(true);
    }
  }, [activeIndex, loadSecondarySlides]);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => window.clearInterval(timer);
  }, [slides.length, isPaused]);

  const currentSlide = slides[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <section
      id="home"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="relative w-full overflow-hidden bg-[#0B3D2E] min-h-[450px] sm:min-h-[510px] lg:min-h-[570px] flex items-center scroll-mt-14"
    >
      {/* Background slides */}
      {slides.map((slide, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-700 ease-out ${
            idx === activeIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          aria-hidden={idx !== activeIndex}
        >
          {(idx === 0 || loadSecondarySlides || idx === activeIndex) && (
            <img
              src={slide.image}
              srcSet={HERO_SRCSET_MAP[slide.image]}
              sizes="100vw"
              width={1376}
              height={768}
              alt={`${slide.title1}${slide.title2}`.trim()}
              loading={idx === 0 ? 'eager' : 'lazy'}
              decoding={idx === 0 ? 'sync' : 'async'}
              fetchPriority={idx === 0 ? 'high' : 'low'}
              referrerPolicy="no-referrer"
              className={`w-full h-full object-cover object-center md:object-right ${
                idx === activeIndex ? 'animate-hero-zoom' : ''
              }`}
            />
          )}
          {/* Deep Islamic emerald gradient scrim + subtle geometric lattice */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#07291F] via-[#0B3D2E]/88 md:via-[#064E3B]/74 to-[#0B3D2E]/22" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#052119]/72 via-transparent to-[#07291F]/34" />
          <div
            aria-hidden="true"
            className="absolute inset-0 islamic-lattice-dark opacity-70 mix-blend-screen pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="animate-float-gentle absolute -left-24 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.16),transparent_65%)] pointer-events-none"
          />
        </div>
      ))}

      {/* Left Carousel Arrow */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous slide"
        className="hidden sm:flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-white/45 bg-[#023b1e]/40 hover:bg-[#023b1e]/75 text-white items-center justify-center transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Right Carousel Arrow */}
      <button
        type="button"
        onClick={handleNext}
        aria-label="Next slide"
        className="hidden sm:flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-white/45 bg-[#023b1e]/40 hover:bg-[#023b1e]/75 text-white items-center justify-center transition-colors cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1280px] mx-auto w-full px-4 sm:px-14 lg:px-20 pt-11 pb-16 sm:py-16">
        <div key={activeIndex} className="max-w-[650px]">
          {/* Crimson Badge Pill matching screenshot */}
          <div className="animate-fade-up inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-gradient-to-r from-[#a80c24] to-[#8a091d] border border-[#f5c842]/30 text-white text-[12px] sm:text-[13px] font-semibold mb-4 sm:mb-5 shadow-md">
            <Megaphone className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-[#f8dc7d]" />
            <span>{currentSlide.badge}</span>
          </div>

          {/* Hero Display Headline (true single H1 on Slide 0 for search engines & accessibility) */}
          {activeIndex === 0 ? (
            <h1 className="animate-fade-up-d1 text-[30px] sm:text-[42px] md:text-[46px] lg:text-[54px] font-bold leading-[1.15] tracking-tight text-white [text-wrap:balance] drop-shadow-[0_2px_10px_rgba(0,0,0,0.28)]">
              <span>{currentSlide.title1}</span>
              <span className="text-[#f5c842]">{currentSlide.title2}</span>
            </h1>
          ) : (
            <h2 className="animate-fade-up-d1 text-[30px] sm:text-[42px] md:text-[46px] lg:text-[54px] font-bold leading-[1.15] tracking-tight text-white [text-wrap:balance] drop-shadow-[0_2px_10px_rgba(0,0,0,0.28)]">
              <span>{currentSlide.title1}</span>
              <span className="text-[#f5c842]">{currentSlide.title2}</span>
            </h2>
          )}

          {/* Subtitle */}
          <p className="animate-fade-up-d2 mt-3.5 sm:mt-4 text-[15px] sm:text-[17px] lg:text-[18px] text-[#e7f0ea] leading-[1.65] max-w-[540px]">
            {currentSlide.subtitle}
          </p>

          {/* Feature chips matching screenshot */}
          <div className="animate-fade-up-d3 flex flex-wrap items-center gap-2 sm:gap-2.5 mt-5 sm:mt-6">
            {currentSlide.chips.map((chip) => (
              <span
                key={chip}
                className="inline-flex items-center px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full border border-[#ebb834]/35 bg-[#034a26]/60 backdrop-blur-[2px] text-white/95 text-[12px] sm:text-[13px] font-medium"
              >
                {chip}
              </span>
            ))}
          </div>

          {/* Primary & Secondary Action Buttons */}
          <div className="animate-fade-up-d4 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5 mt-7 sm:mt-8">
            <button
              type="button"
              onClick={() => onPrimaryAction(activeIndex)}
              className="btn-gold-shimmer inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E9D8A6] to-[#D4AF37] text-[#0B3D2E] font-bold text-[14.5px] sm:text-[15.5px] shadow-md cursor-pointer whitespace-nowrap shrink-0"
            >
              <GraduationCap className="w-5 h-5 shrink-0" />
              {currentSlide.primaryCta}
            </button>

            <button
              type="button"
              onClick={() => onSecondaryAction(activeIndex)}
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full border border-white/55 hover:border-[#f5c842] bg-[#034a26]/45 hover:bg-white/15 text-white font-semibold text-[14.5px] sm:text-[15.5px] transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Info className="w-4 h-4 text-[#f5c842] shrink-0" />
              {currentSlide.secondaryCta}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Slide Indicator Dots */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              idx === activeIndex
                ? 'w-8 bg-gradient-to-r from-[#ebb834] to-[#f8df7c] shadow-[0_0_8px_rgba(235,184,52,0.55)]'
                : 'w-2.5 bg-white/45 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </section>
  );
};
