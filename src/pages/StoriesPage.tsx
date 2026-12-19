import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { REAL_STORIES, RealStory, StoryStyle, UI_COPY } from '../data/content';
import { EditorialImage } from '../components/EditorialImage';
import { InstagramGalleryGrid } from '../components/InstagramGalleryGrid';
import { EditorialLightbox } from '../components/EditorialLightbox';

type FilterStyle = 'all' | StoryStyle;

export const StoriesPage: React.FC = () => {
  const { locale, openInquiry } = useApp();
  const [style, setStyle] = useState<FilterStyle>('all');
  const [activeStory, setActiveStory] = useState<RealStory | null>(null);

  const filters: { id: FilterStyle; label: string }[] = [
    { id: 'all', label: UI_COPY.storiesPage.filters.all[locale] },
    { id: 'palacio', label: UI_COPY.storiesPage.filters.palacio[locale] },
    { id: 'rooftop', label: UI_COPY.storiesPage.filters.rooftop[locale] },
    { id: 'praia', label: UI_COPY.storiesPage.filters.praia[locale] },
    { id: 'jantar', label: UI_COPY.storiesPage.filters.jantar[locale] },
  ];

  const visibleStories =
    style === 'all' ? REAL_STORIES : REAL_STORIES.filter((s) => s.style === style);

  return (
    <div className="bg-[#FFF9F6]">
      <section className="mx-auto max-w-[1320px] px-4 pt-12 pb-16 sm:px-8 lg:px-12 lg:pt-20 lg:pb-24">
        <div className="max-w-3xl">
          <p className="text-[13px] font-medium tracking-[0.02em] text-[#8E6478]">
            {UI_COPY.storiesPage.kicker[locale]}
          </p>
          <h1 className="mt-3 font-serif text-[clamp(2rem,4.5vw,3.9rem)] font-medium leading-[1.06] text-[#352B3D]">
            {UI_COPY.storiesPage.title[locale]}
          </h1>
          <p className="mt-5 max-w-[60ch] text-[15.5px] sm:text-[16px] leading-[1.7] text-[#352B3D]/80">
            {UI_COPY.storiesPage.lead[locale]}
          </p>
        </div>

        <div className="mt-9 flex flex-wrap items-center gap-2 border-b border-[#EDD3C7] pb-5 sm:mt-10">
          {filters.map((f) => {
            const active = style === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setStyle(f.id)}
                className={`min-h-[40px] rounded-full px-4 py-2 text-[12.5px] font-medium whitespace-nowrap transition-colors sm:min-h-[42px] sm:px-5 sm:text-[13px] ${
                  active
                    ? 'bg-[#352B3D] text-[#FFF9F6]'
                    : 'bg-[#F8D5C3]/40 text-[#352B3D] [@media(hover:hover)]:hover:bg-[#F8D5C3]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2">
          {visibleStories.map((story) => (
            <article key={story.id} className="group flex flex-col">
              <button
                type="button"
                onClick={() => setActiveStory(story)}
                className="block w-full overflow-hidden rounded-3xl text-left"
              >
                <EditorialImage
                  assetKey={story.image}
                  alt={`${story.couple[locale]} — ${story.venue[locale]}`}
                  className="aspect-[4/3] w-full"
                  objectPosition={story.imagePosition}
                  imgClassName="transition-transform duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
              </button>
              <p className="mt-4 text-[12px] text-[#8E6478]">
                <span>{story.styleLabel[locale]}</span>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span>{story.city}</span>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span>{story.date[locale]}</span>
              </p>
              <h2 className="mt-1.5 font-serif text-[26px] min-[375px]:text-[32px] leading-tight text-[#352B3D]">
                {story.couple[locale]}
              </h2>
              <p className="mt-1 text-[14px] font-medium text-[#FF765F]">{story.venue[locale]}</p>
              <p className="mt-3 font-serif text-[19px] min-[375px]:text-[20px] italic leading-[1.45] text-[#8E6478]">
                {story.quote[locale]}
              </p>
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => setActiveStory(story)}
                  className="min-h-[40px] border-b border-[#FF765F]/70 pb-0.5 text-[13px] font-medium text-[#352B3D] transition-colors duration-[500ms] [@media(hover:hover)]:hover:text-[#FF765F]"
                >
                  {UI_COPY.storiesPage.readStory[locale]}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <InstagramGalleryGrid />

      <EditorialLightbox
        open={Boolean(activeStory)}
        onClose={() => setActiveStory(null)}
        title={activeStory?.couple[locale] ?? ''}
        meta={
          activeStory
            ? `${activeStory.styleLabel[locale]} · ${activeStory.venue[locale]} · ${activeStory.origin[locale]}`
            : undefined
        }
        quote={activeStory?.quote[locale]}
        description={activeStory?.narrative[locale]}
        details={activeStory?.details[locale]}
        slides={
          activeStory
            ? [
                {
                  image: activeStory.image,
                  alt: activeStory.couple[locale],
                  objectPosition: activeStory.imagePosition,
                },
              ]
            : []
        }
        primaryActionLabel={
          locale === 'pt'
            ? 'Criar um pedido neste estilo'
            : locale === 'es'
            ? 'Crear una pedida en este estilo'
            : 'Create a proposal in this style'
        }
        onPrimaryAction={() => {
          if (!activeStory) return;
          const chosen = activeStory;
          setActiveStory(null);
          openInquiry({
            destination: chosen.city.toLowerCase(),
            venueName: chosen.venue[locale],
            style: chosen.style,
          });
        }}
      />
    </div>
  );
};
