import React, { useState, useEffect, useRef } from 'react';
import { Pause, Play, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { HERO_SLIDES, HERO_VIDEO_URL, UI_COPY } from '../data/content';
import { MEDIA_ASSETS } from '../data/assets';

export const CinematicHero: React.FC = () => {
  const { locale, navigate, openInquiry } = useApp();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [inView, setInView] = useState(true);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (HERO_VIDEO_URL || !isPlaying || !inView) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7500);
    return () => window.clearInterval(timer);
  }, [isPlaying, inView]);

  const animateZoom = isPlaying && inView;

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[calc(100svh-68px)] w-full flex-col justify-end overflow-hidden bg-[#352B3D] text-[#FFF9F6]"
      aria-label="Marry Me Portugal"
    >
      {/* Background Video or Seamless Mediterranean Sunrise Reel */}
      {HERO_VIDEO_URL ? (
        <video
          src={HERO_VIDEO_URL}
          autoPlay
          muted
          loop
          playsInline
          poster={MEDIA_ASSETS.sunriseHero}
          className="absolute inset-0 h-full w-full object-cover object-[50%_30%]"
        />
      ) : (
        <div className="absolute inset-0">
          {HERO_SLIDES.map((slide, idx) => {
            const active = idx === activeIndex;
            return (
              <div
                key={slide.image}
                className={`absolute inset-0 transition-opacity duration-[1600ms] ease-out ${
                  active ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <img
                  src={MEDIA_ASSETS[slide.image]}
                  alt={slide.label[locale]}
                  referrerPolicy="no-referrer"
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className={`h-full w-full object-cover object-[50%_22%] ${
                    idx === 0
                      ? 'sm:object-[50%_38%]'
                      : idx === 1
                      ? 'sm:object-[55%_32%]'
                      : 'sm:object-center'
                  } ${
                    active ? 'hero-ken-burns' : ''
                  } ${!animateZoom ? 'hero-ken-burns-paused' : ''}`}
                />
              </div>
            );
          })}
        </div>
      )}

      {/* Sunrise-inspired atmospheric gradient overlay (Midnight Plum + Sunset Mauve + subtle Peach horizon glow) */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#352B3D]/95 via-[#352B3D]/55 to-[#352B3D]/20 sm:from-[#352B3D]/90 sm:via-[#352B3D]/40 sm:to-[#8E6478]/20"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#352B3D]/70 via-[#8E6478]/20 to-transparent"
        aria-hidden="true"
      />

      {/* Foreground Content — pushed gracefully low on mobile so the couple stays visible */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-col justify-end px-4 pt-24 pb-7 min-[375px]:pt-28 min-[375px]:pb-8 sm:px-8 sm:pb-12 lg:px-12 lg:pb-16">
        <div className="max-w-3xl">
          <h1 className="font-serif text-[clamp(2rem,6vw,5.25rem)] font-medium leading-[1.04] tracking-[-0.015em] text-[#FFF9F6]">
            {locale === 'en' ? (
              <>
                Every Love Story Deserves a{' '}
                <em className="italic font-normal text-[#FFAE91]">Magical</em>{' '}
                Beginning.
              </>
            ) : locale === 'es' ? (
              <>
                Toda Historia de Amor Merece un Comienzo{' '}
                <em className="italic font-normal text-[#FFAE91]">Mágico</em>.
              </>
            ) : (
              <>
                Toda História de Amor Merece um Começo{' '}
                <em className="italic font-normal text-[#FFAE91]">Mágico</em>.
              </>
            )}
          </h1>

          <p className="mt-4 max-w-[46ch] text-[14.5px] min-[375px]:text-[15px] leading-[1.65] text-[#FFF9F6]/90 sm:mt-6 sm:text-[18px]">
            {UI_COPY.home.heroLead[locale]}
          </p>

          <div className="mt-6 flex flex-col items-stretch gap-3 min-[375px]:mt-7 min-[375px]:gap-3.5 sm:mt-10 sm:flex-row sm:items-center sm:gap-5">
            <button
              type="button"
              onClick={() => openInquiry()}
              className="btn-sunrise rounded-full px-5 py-3.5 text-center text-[11px] font-semibold leading-snug tracking-[0.09em] whitespace-normal sm:px-8 sm:py-4 sm:text-[12px] sm:tracking-[0.11em] sm:whitespace-nowrap"
            >
              {UI_COPY.home.heroPrimaryCta[locale]}
            </button>
            <button
              type="button"
              onClick={() => navigate('/pacotes')}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#F8D5C3]/70 bg-[#352B3D]/55 px-5 py-3 text-center text-[11px] font-semibold leading-snug tracking-[0.09em] text-[#FFF9F6] whitespace-normal transition-colors duration-200 hover:border-[#FFAE91] hover:bg-[#352B3D]/75 sm:px-7 sm:py-3.5 sm:text-[12px] sm:tracking-[0.11em] sm:whitespace-nowrap"
            >
              <span>{UI_COPY.home.heroSecondaryCta[locale]}</span>
              <ChevronRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Bottom Sunrise Film Reel Controls */}
        <div className="mt-8 flex flex-col gap-3.5 border-t border-[#FFF9F6]/20 pt-4 sm:mt-14 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:pt-5">
          <div className="flex min-w-0 items-center gap-3">
            {!HERO_VIDEO_URL && (
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Pause cinematic reel' : 'Play cinematic reel'}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#FFF9F6]/35 bg-[#352B3D]/55 text-[#FFF9F6] transition-colors hover:border-[#FFAE91] hover:text-[#FFAE91]"
              >
                {isPlaying ? (
                  <Pause className="h-3.5 w-3.5" strokeWidth={1.75} />
                ) : (
                  <Play className="h-3.5 w-3.5" strokeWidth={1.75} />
                )}
              </button>
            )}
            <p className="min-w-0 text-[12.5px] leading-snug tracking-[0.02em] text-[#F8D5C3] sm:text-[13px]">
              {HERO_SLIDES[activeIndex].label[locale]}
            </p>
          </div>

          {!HERO_VIDEO_URL && (
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              {HERO_SLIDES.map((slide, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={slide.image}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={slide.label[locale]}
                    className="relative flex h-8 w-10 items-center sm:w-12"
                  >
                    <span className="h-[2px] w-full rounded-full bg-[#FFF9F6]/25" />
                    {active && (
                      <span
                        key={`${activeIndex}-${isPlaying}`}
                        className={`absolute left-0 h-[2px] w-full rounded-full bg-[#FF765F] ${
                          isPlaying ? 'reel-progress-bar' : ''
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
