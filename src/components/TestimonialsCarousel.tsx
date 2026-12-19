import React, { useState, useEffect } from 'react';
import { Star, ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BRAND_CONTACT, REVIEWS, UI_COPY } from '../data/content';

export const TestimonialsCarousel: React.FC = () => {
  const { locale } = useApp();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % REVIEWS.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = REVIEWS[index];

  return (
    <section
      className="bg-[#F8D5C3]/55 py-16 sm:py-20 lg:py-28"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="flex items-center gap-2 text-[13px] font-medium text-[#8E6478]">
              <Star className="h-4 w-4 fill-[#FF765F] text-[#FF765F]" />
              <span>{UI_COPY.home.reviewsKicker[locale]}</span>
            </p>
            <h2 className="mt-3 font-serif text-[34px] leading-[1.1] text-[#352B3D] sm:text-[44px]">
              {UI_COPY.home.reviewsTitle[locale]}
            </h2>
          </div>

          <a
            href={BRAND_CONTACT.reviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] max-w-full items-center gap-2 self-start rounded-full border border-[#352B3D]/25 bg-[#FFF9F6]/75 px-4 py-2 text-[12.5px] font-medium leading-snug text-[#352B3D] whitespace-normal sm:px-5 sm:text-[13px] sm:whitespace-nowrap transition-colors hover:border-[#FF765F] hover:bg-[#FFF9F6] sm:self-auto"
          >
            <span className="min-w-0">{UI_COPY.home.reviewsLink[locale]}</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#FF765F]" strokeWidth={1.75} />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:mt-12 lg:grid-cols-12 lg:items-center">
          <div className="min-w-0 rounded-3xl bg-[#FFFFFF] p-5 min-[375px]:p-7 shadow-sm shadow-[#8E6478]/10 sm:p-12 lg:col-span-8">
            <div key={current.id}>
              <div className="flex items-center gap-1 text-[#FF765F]" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star key={star} className="h-4 w-4 fill-[#FF765F]" />
                ))}
              </div>
              <p className="mt-5 font-serif text-[21px] min-[375px]:text-[24px] italic leading-[1.4] text-[#352B3D] sm:text-[31px]">
                “{current.text[locale]}”
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#EDD3C7] pt-5 text-[13px] text-[#8E6478]">
                <div>
                  <span className="font-medium text-[#352B3D]">{current.highlight[locale]}</span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span>{current.label[locale]}</span>
                </div>
                <span className="tabular-nums">0{index + 1} / 0{REVIEWS.length}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-8 lg:col-span-4 lg:pl-4">
            <div className="space-y-4">
              {REVIEWS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  className={`block w-full border-b pb-3 text-left transition-colors ${
                    idx === index
                      ? 'border-[#FF765F] text-[#352B3D]'
                      : 'border-[#E8A8A0]/60 text-[#8E6478] hover:text-[#352B3D]'
                  }`}
                >
                  <p className="font-serif text-[22px] leading-snug">{item.highlight[locale]}</p>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length)}
                aria-label="Previous review"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[#352B3D]/25 bg-[#FFF9F6]/70 text-[#352B3D] transition-colors hover:border-[#FF765F] hover:bg-[#FF765F]"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={() => setIndex((prev) => (prev + 1) % REVIEWS.length)}
                aria-label="Next review"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[#352B3D]/25 bg-[#FFF9F6]/70 text-[#352B3D] transition-colors hover:border-[#FF765F] hover:bg-[#FF765F]"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
