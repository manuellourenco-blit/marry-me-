import React from 'react';
import { useApp } from '../context/AppContext';
import { BRAND_CONTACT, UI_COPY } from '../data/content';
import { EditorialImage } from '../components/EditorialImage';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { FaqSection } from '../components/FaqSection';

export const AboutPage: React.FC = () => {
  const { locale, openInquiry } = useApp();

  return (
    <div className="bg-[#FFF9F6]">
      <section className="mx-auto max-w-[1320px] px-4 pt-12 pb-16 sm:px-8 lg:px-12 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <div className="overflow-hidden rounded-3xl">
              <EditorialImage
                assetKey="founderAnastasiia"
                alt="Anastasiia Myshko — Marry Me Portugal"
                className="aspect-[3/4] w-full"
                objectPosition="object-top"
                priority
              />
            </div>
            <p className="mt-3 text-[12px] text-[#8E6478]">
              {UI_COPY.aboutPage.founderName}
              <span aria-hidden="true" className="mx-1.5">·</span>
              {UI_COPY.aboutPage.founderRole[locale]}
            </p>
          </div>

          <div className="lg:col-span-7 lg:pt-6">
            <p className="text-[13px] font-medium tracking-[0.02em] text-[#8E6478]">
              {UI_COPY.aboutPage.kicker[locale]}
            </p>
            <h1 className="mt-3 font-serif text-[clamp(2rem,4.5vw,3.9rem)] font-medium leading-[1.06] text-[#352B3D]">
              {locale === 'en' ? (
                <>
                  More Than a Proposal. A Memory for a{' '}
                  <em className="italic font-normal text-[#FF765F]">Lifetime</em>.
                </>
              ) : locale === 'es' ? (
                <>
                  Más Que una Pedida. Un Recuerdo Para Toda la{' '}
                  <em className="italic font-normal text-[#FF765F]">Vida</em>.
                </>
              ) : (
                <>
                  Mais do Que um Pedido. Uma Memória Para a{' '}
                  <em className="italic font-normal text-[#FF765F]">Vida</em>.
                </>
              )}
            </h1>

            <div className="mt-8 space-y-5 text-[16px] leading-[1.72] text-[#352B3D]/80">
              {UI_COPY.aboutPage.founderBio[locale].map((paragraph, idx) => (
                <p key={idx} className="max-w-[60ch]">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 grid max-w-md grid-cols-2 gap-5 border-t border-[#EDD3C7] pt-8 sm:gap-12">
              <div className="min-w-0">
                <p className="font-serif text-[26px] min-[375px]:text-[32px] leading-none text-[#352B3D] whitespace-nowrap tabular-nums sm:text-[36px]">
                  5.0 / 5
                </p>
                <p className="mt-2 text-[12.5px] sm:text-[13px] text-[#8E6478]">
                  {locale === 'pt'
                    ? 'Avaliação no Google'
                    : locale === 'es'
                    ? 'Valoración en Google'
                    : 'Google Rating'}
                </p>
              </div>
              <div className="min-w-0">
                <p className="font-serif text-[26px] min-[375px]:text-[32px] leading-none text-[#352B3D] whitespace-nowrap tabular-nums sm:text-[36px]">
                  8
                </p>
                <p className="mt-2 text-[12.5px] sm:text-[13px] text-[#8E6478]">
                  {locale === 'pt'
                    ? 'Destinos selecionados'
                    : locale === 'es'
                    ? 'Destinos seleccionados'
                    : 'Curated destinations'}
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4 sm:gap-6">
              <button
                type="button"
                onClick={() => openInquiry()}
                className="btn-sunrise min-h-[48px] w-full rounded-full px-6 py-3.5 text-center text-[11.5px] font-semibold leading-snug tracking-[0.09em] sm:w-auto sm:px-8 sm:text-[12px]"
              >
                {UI_COPY.home.heroPrimaryCta[locale]}
              </button>
              <a
                href={`mailto:${BRAND_CONTACT.email}`}
                className="break-all text-[14px] text-[#8E6478] transition-colors hover:text-[#FF765F] sm:break-normal"
              >
                {BRAND_CONTACT.email}
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-[#EDD3C7]">
        <HowItWorksSection />
      </div>

      <FaqSection compact />
    </div>
  );
};
