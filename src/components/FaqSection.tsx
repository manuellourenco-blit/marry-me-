import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FAQ_ITEMS, UI_COPY } from '../data/content';

export const FaqSection: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { locale } = useApp();
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section className={compact ? 'bg-[#F8D5C3]/28 py-16 lg:py-20' : 'bg-[#F8D5C3]/28 py-20 lg:py-28'}>
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-[13px] font-medium tracking-[0.02em] text-[#8E6478]">
              {UI_COPY.faq.kicker[locale]}
            </p>
            <h2 className="mt-3 font-serif text-[32px] leading-[1.12] text-[#352B3D] sm:text-[40px]">
              {UI_COPY.faq.title[locale]}
            </h2>
          </div>

          <div className="lg:col-span-8">
            <div className="border-t border-[#E8A8A0]/55">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id} className="border-b border-[#E8A8A0]/55">
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex min-h-[56px] w-full items-start justify-between gap-4 py-5 text-left transition-colors [@media(hover:hover)]:hover:text-[#8E6478] sm:gap-6 sm:py-6"
                      aria-expanded={isOpen}
                    >
                      <span className="font-serif text-[20px] min-[375px]:text-[22px] leading-[1.3] text-[#352B3D] sm:text-[25px]">
                        {item.question[locale]}
                      </span>
                      <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFF9F6] text-[#FF765F]">
                        {isOpen ? (
                          <Minus className="h-4 w-4" strokeWidth={2} />
                        ) : (
                          <Plus className="h-4 w-4" strokeWidth={2} />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="pb-6 pr-4 text-[15px] leading-[1.7] text-[#352B3D]/80 sm:pr-10">
                        <p className="max-w-[66ch]">{item.answer[locale]}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
