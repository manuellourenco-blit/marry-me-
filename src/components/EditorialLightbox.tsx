import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { MEDIA_ASSETS, MediaAssetKey } from '../data/assets';
import { useApp } from '../context/AppContext';

export interface LightboxSlide {
  image: MediaAssetKey;
  alt: string;
  objectPosition?: string;
  label?: string;
  instagramUrl?: string;
}

interface EditorialLightboxProps {
  open: boolean;
  onClose: () => void;
  title: string;
  meta?: string;
  badge?: string;
  quote?: string;
  description?: string;
  details?: string;
  bullets?: string[];
  slides: LightboxSlide[];
  activeSlideIndex?: number;
  onSlideChange?: (index: number) => void;
  primaryActionLabel?: string;
  onPrimaryAction?: () => void;
}

/**
 * Responsive viewport-safe editorial lightbox rendered directly into document.body:
 * - Mobile (< 768px): compact vertical stack with image at top (max-h-[42vh]) and details/CTA below.
 * - Tablet & Desktop (md+): balanced 2-column layout (max-w-4xl w-full max-h-[90vh], photo max-h-[75vh]).
 */
export const EditorialLightbox: React.FC<EditorialLightboxProps> = ({
  open,
  onClose,
  title,
  meta,
  badge,
  quote,
  description,
  details,
  bullets,
  slides,
  activeSlideIndex = 0,
  onSlideChange,
  primaryActionLabel,
  onPrimaryAction,
}) => {
  const { locale } = useApp();

  useEffect(() => {
    if (!open) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (slides.length > 1 && onSlideChange) {
        if (e.key === 'ArrowRight') {
          onSlideChange((activeSlideIndex + 1) % slides.length);
        } else if (e.key === 'ArrowLeft') {
          onSlideChange((activeSlideIndex - 1 + slides.length) % slides.length);
        }
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose, slides.length, activeSlideIndex, onSlideChange]);

  if (!open || slides.length === 0) return null;

  const safeIndex = Math.max(0, Math.min(activeSlideIndex, slides.length - 1));
  const closeLabel =
    locale === 'pt' ? 'Fechar' : locale === 'es' ? 'Cerrar' : 'Close';

  const modal = (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-x-hidden bg-[#352B3D]/55 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative grid w-full max-w-4xl max-h-[90dvh] grid-cols-1 overflow-y-auto overflow-x-hidden rounded-3xl border border-[#EDD3C7] bg-[#FFF9F6] shadow-2xl md:grid-cols-2">
        {/* Visible Close Button pinned to top-right inside card */}
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="absolute right-3 top-3 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-[#EDD3C7] bg-[#FFF9F6]/95 text-[#352B3D] shadow-md backdrop-blur-sm transition-colors duration-300 hover:border-[#FF765F] hover:bg-[#FF765F] sm:right-4 sm:top-4"
        >
          <X className="h-5 w-5" strokeWidth={1.85} />
        </button>

        {/* Image Stage — mobile max-h-[42vh], tablet/desktop max-h-[75vh] */}
        <div className="relative flex w-full max-h-[42vh] min-h-[220px] items-center justify-center overflow-hidden bg-gradient-to-br from-[#FFF9F6] via-[#F8D5C3]/55 to-[#FFAE91]/35 md:h-full md:max-h-[75vh] md:min-h-[380px]">
          {slides.map((slide, idx) => {
            const isActive = idx === safeIndex;
            return (
              <img
                key={`${slide.image}-${slide.label ?? idx}`}
                src={MEDIA_ASSETS[slide.image]}
                alt={slide.alt}
                referrerPolicy="no-referrer"
                className={`h-full w-full max-h-[42vh] object-cover md:max-h-[75vh] ${
                  slide.objectPosition || 'object-center'
                } transition-opacity duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isActive
                    ? 'opacity-100'
                    : 'pointer-events-none absolute inset-0 opacity-0'
                }`}
              />
            );
          })}

          {slides.length > 1 && onSlideChange && (
            <>
              <button
                type="button"
                onClick={() => onSlideChange((safeIndex - 1 + slides.length) % slides.length)}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFF9F6]/90 text-[#352B3D] shadow-sm transition-colors duration-300 hover:bg-[#FF765F]"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={2} />
              </button>
              <button
                type="button"
                onClick={() => onSlideChange((safeIndex + 1) % slides.length)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFF9F6]/90 text-[#352B3D] shadow-sm transition-colors duration-300 hover:bg-[#FF765F]"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={2} />
              </button>

              <div className="absolute inset-x-0 bottom-3 z-20 flex items-center justify-center gap-1.5">
                {slides.map((slide, idx) => (
                  <button
                    key={`${slide.image}-dot-${idx}`}
                    type="button"
                    onClick={() => onSlideChange(idx)}
                    aria-label={`Slide ${slide.label ?? idx + 1}`}
                    className={`h-1.5 rounded-full shadow-sm transition-all duration-400 ${
                      idx === safeIndex
                        ? 'w-6 bg-[#FF765F]'
                        : 'w-2 bg-[#FFF9F6]/75 hover:bg-[#FFF9F6]'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Details Panel — crisp stationary editorial copy, frame selector & CTA */}
        <div className="flex min-w-0 flex-col justify-between p-5 sm:p-7 md:max-h-[75vh] md:overflow-y-auto md:p-8 md:pr-12">
          <div className="min-w-0">
            {(meta || badge) && (
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pr-10 text-[12px] text-[#8E6478] md:pr-0">
                {meta && <span>{meta}</span>}
                {badge && (
                  <span className="font-semibold text-[#FF765F] tabular-nums">
                    {meta ? '· ' : ''}
                    {badge}
                  </span>
                )}
              </div>
            )}

            <h2 className="mt-2 font-serif text-[24px] min-[375px]:text-[26px] leading-[1.12] text-[#352B3D] sm:text-[32px]">
              {title}
            </h2>

            {quote && (
              <p className="mt-3.5 font-serif text-[19px] italic leading-[1.4] text-[#8E6478] sm:text-[21px]">
                {quote}
              </p>
            )}

            {description && (
              <p className="mt-3.5 text-[14px] leading-[1.68] text-[#352B3D]/85 sm:text-[15px]">
                {description}
              </p>
            )}

            {bullets && bullets.length > 0 && (
              <ul className="mt-5 space-y-2 border-t border-[#EDD3C7] pt-4 text-[14px] text-[#352B3D]">
                {bullets.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 leading-snug">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#FF765F]"
                      strokeWidth={2}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            {details && (
              <p className="mt-4 border-t border-[#EDD3C7] pt-4 text-[12px] text-[#8E6478]">
                {details}
              </p>
            )}

            {slides.length > 1 && onSlideChange && (
              <div className="mt-5 flex flex-wrap items-center gap-2">
                {slides.map((slide, idx) => (
                  <button
                    key={`${slide.image}-chip-${idx}`}
                    type="button"
                    onClick={() => onSlideChange(idx)}
                    className={`rounded-full px-3 py-1 text-[12px] font-medium transition-colors duration-200 ${
                      idx === safeIndex
                        ? 'bg-[#352B3D] text-[#FFF9F6]'
                        : 'bg-[#F8D5C3]/55 text-[#352B3D] hover:bg-[#F8D5C3]'
                    }`}
                  >
                    Foto {slide.label ?? idx + 1}
                  </button>
                ))}
              </div>
            )}
          </div>

          {primaryActionLabel && onPrimaryAction && (
            <div className="mt-6 border-t border-[#EDD3C7] pt-5">
              <button
                type="button"
                onClick={onPrimaryAction}
                className="btn-sunrise min-h-[46px] w-full rounded-full px-6 py-3 text-[12px] font-semibold tracking-[0.07em] sm:w-auto"
              >
                {primaryActionLabel}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return createPortal(modal, document.body);
};
