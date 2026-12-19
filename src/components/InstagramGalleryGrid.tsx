import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  INSTAGRAM_GALLERY_SERIES,
  InstagramGallerySeries,
} from '../data/instagramMedia';
import { MEDIA_ASSETS } from '../data/assets';
import { EditorialLightbox } from './EditorialLightbox';

const GallerySeriesCard: React.FC<{
  series: InstagramGallerySeries;
  onOpenLightbox: (series: InstagramGallerySeries, slideIdx: number) => void;
}> = ({ series, onOpenLightbox }) => {
  const { locale } = useApp();
  const [slideIdx, setSlideIdx] = useState(0);
  const [hovered, setHovered] = useState(false);

  const count = series.slides.length;
  const currentSlide = series.slides[slideIdx];

  useEffect(() => {
    if (!series.hasTransition || count <= 1 || hovered) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % count);
    }, 4600);
    return () => window.clearInterval(timer);
  }, [series.hasTransition, count, hovered]);

  const go = (dir: 1 | -1, e: React.MouseEvent) => {
    e.stopPropagation();
    setSlideIdx((prev) => (prev + dir + count) % count);
  };

  const viewPostLabel =
    locale === 'pt'
      ? 'Ver em destaque'
      : locale === 'es'
      ? 'Ver en detalle'
      : 'View in detail';

  return (
    <article
      className="group flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Clean photograph-only frame — all crossfade & scale transitions happen strictly on the image */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => onOpenLightbox(series, slideIdx)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenLightbox(series, slideIdx);
          }
        }}
        className="relative aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-3xl bg-gradient-to-br from-[#FFF9F6] via-[#F8D5C3]/55 to-[#FFAE91]/30"
      >
        {series.slides.map((slide, idx) => {
          const active = idx === slideIdx;
          return (
            <img
              key={slide.url}
              src={MEDIA_ASSETS[slide.poster]}
              alt={`${series.title[locale]} — ${slide.label}`}
              referrerPolicy="no-referrer"
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-cover ${
                slide.posterPosition || 'object-center'
              } transition-[opacity,transform] duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                active
                  ? 'opacity-100 scale-100 [@media(hover:hover)]:group-hover:scale-[1.05]'
                  : 'opacity-0 scale-[1.06]'
              }`}
            />
          );
        })}

        {/* Slide Arrows for Transition Series */}
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => go(-1, e)}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFF9F6]/92 text-[#352B3D] shadow-sm transition-colors duration-300 [@media(hover:hover)]:hover:bg-[#FF765F]"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={(e) => go(1, e)}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFF9F6]/92 text-[#352B3D] shadow-sm transition-colors duration-300 [@media(hover:hover)]:hover:bg-[#FF765F]"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={2} />
            </button>
          </>
        )}

        {/* Discreet image slide indicator dots only — no text overlaid on the image */}
        {count > 1 && (
          <div className="absolute inset-x-0 bottom-3.5 z-10 flex items-center justify-center gap-1.5">
            {series.slides.map((slide, idx) => (
              <button
                key={slide.url}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSlideIdx(idx);
                }}
                aria-label={`Slide ${slide.label}`}
                className={`h-1.5 rounded-full shadow-sm transition-all duration-500 ${
                  idx === slideIdx
                    ? 'w-6 bg-[#FF765F]'
                    : 'w-2 bg-[#FFF9F6]/75 hover:bg-[#FFF9F6]'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Stationary editorial caption cleanly below the photograph */}
      <div className="mt-4 min-w-0 px-0.5">
        <p className="text-[12px] text-[#8E6478]">
          <span>{series.category[locale]}</span>
          <span aria-hidden="true" className="mx-1.5">·</span>
          <span>{series.location[locale]}</span>
        </p>
        <h3 className="mt-1 break-words font-serif text-[21px] min-[375px]:text-[23px] leading-tight text-[#352B3D]">
          {series.title[locale]}
        </h3>
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[12px]">
          <button
            type="button"
            onClick={() => onOpenLightbox(series, slideIdx)}
            className="min-h-[32px] font-medium text-[#352B3D] transition-colors duration-300 [@media(hover:hover)]:hover:text-[#FF765F]"
          >
            {viewPostLabel}
          </button>
          <a
            href={currentSlide.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[32px] items-center gap-1 text-[#8E6478] transition-colors duration-300 [@media(hover:hover)]:hover:text-[#FF765F]"
          >
            <span>
              {count > 1 ? `Instagram (${currentSlide.label})` : 'Instagram'}
            </span>
            <ExternalLink className="h-3 w-3 shrink-0" />
          </a>
        </div>
      </div>
    </article>
  );
};

export const InstagramGalleryGrid: React.FC = () => {
  const { locale, openInquiry } = useApp();
  const [active, setActive] = useState<{
    series: InstagramGallerySeries;
    slideIdx: number;
  } | null>(null);

  const captionNote =
    locale === 'pt'
      ? 'Registo visual selecionado do arquivo editorial @proposalsbymarryme. Utilize os controlos para percorrer as fotografias da série.'
      : locale === 'es'
      ? 'Registro visual seleccionado del archivo editorial @proposalsbymarryme. Utiliza los controles para recorrer las fotografías de la serie.'
      : 'Selected visual moment from the @proposalsbymarryme editorial archive. Use the controls to browse each frame in the series.';

  const inquireLabel =
    locale === 'pt'
      ? 'Planejar um pedido assim'
      : locale === 'es'
      ? 'Planear una pedida así'
      : 'Plan a moment like this';

  return (
    <section className="bg-[#FFF9F6] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-[13px] font-medium tracking-[0.02em] text-[#8E6478]">
            {locale === 'pt'
              ? 'Arquivo Instagram · @proposalsbymarryme'
              : locale === 'es'
              ? 'Archivo Instagram · @proposalsbymarryme'
              : 'Instagram Archive · @proposalsbymarryme'}
          </p>
          <h2 className="mt-3 font-serif text-[34px] leading-[1.1] text-[#352B3D] sm:text-[44px]">
            {locale === 'pt' ? (
              <>
                Galeria expandida com{' '}
                <em className="italic font-normal text-[#FF765F]">transições</em> de cena.
              </>
            ) : locale === 'es' ? (
              <>
                Galería ampliada con{' '}
                <em className="italic font-normal text-[#FF765F]">transiciones</em> de escena.
              </>
            ) : (
              <>
                Expanded archive with{' '}
                <em className="italic font-normal text-[#FF765F]">smooth</em> transitions.
              </>
            )}
          </h2>
          <p className="mt-4 max-w-[58ch] text-[15px] leading-[1.68] text-[#8E6478]">
            {locale === 'pt'
              ? 'Séries fotográficas oficiais e carrosséis com troca automática e manual diretamente na imagem. Clique para abrir em destaque.'
              : locale === 'es'
              ? 'Series fotográficas oficiales y carruseles con transición automática y manual directamente en la imagen. Haz clic para ver en detalle.'
              : 'Official Instagram photo series and multi-slide carousels with smooth crossfade transitions directly on the image. Click any frame to inspect.'}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {INSTAGRAM_GALLERY_SERIES.map((series) => (
            <GallerySeriesCard
              key={series.id}
              series={series}
              onOpenLightbox={(s, idx) => setActive({ series: s, slideIdx: idx })}
            />
          ))}
        </div>
      </div>

      <EditorialLightbox
        open={Boolean(active)}
        onClose={() => setActive(null)}
        title={active?.series.title[locale] ?? ''}
        meta={
          active
            ? `${active.series.category[locale]} · ${active.series.location[locale]}`
            : undefined
        }
        description={captionNote}
        slides={
          active
            ? active.series.slides.map((s) => ({
                image: s.poster,
                alt: `${active.series.title[locale]} — ${s.label}`,
                objectPosition: s.posterPosition,
                label: s.label,
                instagramUrl: s.url,
              }))
            : []
        }
        activeSlideIndex={active?.slideIdx ?? 0}
        onSlideChange={(nextIdx) =>
          setActive((prev) => (prev ? { ...prev, slideIdx: nextIdx } : null))
        }
        primaryActionLabel={inquireLabel}
        onPrimaryAction={() => {
          setActive(null);
          openInquiry();
        }}
      />
    </section>
  );
};
