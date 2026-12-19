import React from 'react';
import { useApp } from '../context/AppContext';
import { UI_COPY } from '../data/content';

export const HowItWorksSection: React.FC = () => {
  const { locale } = useApp();

  return (
    <section className="bg-[#FFF9F6] py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-[13px] font-medium tracking-[0.02em] text-[#8E6478]">
            {UI_COPY.home.howItWorksKicker[locale]}
          </p>
          <h2 className="mt-3 font-serif text-[30px] min-[375px]:text-[34px] leading-[1.1] text-[#352B3D] sm:text-[44px]">
            {locale === 'en' ? (
              <>
                Seven calm steps from first enquiry to <em className="italic font-normal text-[#8E6478]">forever</em>.
              </>
            ) : locale === 'es' ? (
              <>
                Siete pasos tranquilos desde el primer contacto hasta <em className="italic font-normal text-[#8E6478]">para siempre</em>.
              </>
            ) : (
              <>
                Sete passos tranquilos do primeiro contato até <em className="italic font-normal text-[#8E6478]">para sempre</em>.
              </>
            )}
          </h2>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 border-t border-[#EDD3C7] pt-8 sm:mt-14 sm:grid-cols-2 sm:gap-y-10 sm:pt-10 lg:grid-cols-4">
          {UI_COPY.howItWorksSteps.map((step) => (
            <li key={step.number} className="flex flex-col">
              <span className="font-serif text-[32px] italic leading-none text-[#FF765F] tabular-nums">
                {step.number}.
              </span>
              <h3 className="mt-3 font-serif text-[24px] leading-snug text-[#352B3D]">
                {step.title[locale]}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.65] text-[#8E6478]">
                {step.text[locale]}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
