import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  BLOG_ARTICLES,
  LOCATIONS,
  PACKAGES,
  UI_COPY,
} from '../data/content';
import { CinematicHero } from '../components/CinematicHero';
import { TestimonialsCarousel } from '../components/TestimonialsCarousel';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { EditorialImage } from '../components/EditorialImage';
import { FaqSection } from '../components/FaqSection';

export const HomePage: React.FC = () => {
  const { locale, navigate, openInquiry } = useApp();

  const featuredPosts = BLOG_ARTICLES.slice(0, 3);

  return (
    <div>
      {/* 1. Hero: Cinematic Mediterranean Sunrise Photography */}
      <CinematicHero />

      {/* 2. Proof Strip — Cloud White */}
      <section className="border-b border-[#EDD3C7] bg-[#FFF9F6]">
        <div className="mx-auto grid max-w-[1320px] grid-cols-3 gap-2 px-3 py-7 min-[375px]:gap-3 min-[375px]:px-4 sm:gap-8 sm:px-8 sm:py-10 lg:gap-12 lg:px-12">
          {UI_COPY.home.proofStrip.map((metric) => (
            <div key={metric.label.en} className="min-w-0 text-center sm:text-left">
              <p className="font-serif text-[20px] min-[375px]:text-[24px] leading-none text-[#352B3D] whitespace-nowrap tabular-nums sm:text-[36px] lg:text-[42px]">
                {metric.value}
              </p>
              <p className="mt-1.5 text-[11px] min-[375px]:text-[12px] leading-snug text-[#8E6478] sm:mt-2 sm:text-[13px]">
                {metric.label[locale]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. About Marry Me — Cloud White & Editorial Typography */}
      <section className="bg-[#FFF9F6] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
              <div className="overflow-hidden rounded-3xl">
                <EditorialImage
                  assetKey="founderAnastasiia"
                  alt="Anastasiia Myshko — Founder of Marry Me Portugal"
                  className="aspect-[3/4] w-full"
                  objectPosition="object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-[13px] font-medium tracking-[0.02em] text-[#8E6478]">
                {UI_COPY.home.aboutKicker[locale]}
              </p>
              <h2 className="mt-3 font-serif text-[30px] min-[375px]:text-[34px] leading-[1.08] text-[#352B3D] sm:text-[46px] lg:text-[52px]">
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
              </h2>
              <p className="mt-6 max-w-[56ch] text-[16px] leading-[1.72] text-[#352B3D]/80">
                {UI_COPY.home.aboutText[locale]}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <a
                  href="/sobre"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/sobre');
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#352B3D]/25 px-6 py-2.5 text-[13px] font-medium text-[#352B3D] transition-colors hover:border-[#FF765F] hover:bg-[#F8D5C3]/45"
                >
                  <span>{UI_COPY.home.aboutCta[locale]}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#FF765F]" strokeWidth={2} />
                </a>
                <span className="text-[13px] text-[#8E6478]">
                  Anastasiia Myshko ·{' '}
                  {locale === 'en'
                    ? 'Lisbon Studio'
                    : locale === 'es'
                    ? 'Estudio en Lisboa'
                    : 'Estúdio em Lisboa'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Collections — Clean Cards with Sunrise Coral Highlights (Icon Collection in Midnight Plum) */}
      <section className="bg-blush-ribbon py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium tracking-[0.02em] text-[#8E6478]">
                {UI_COPY.home.packagesKicker[locale]}
              </p>
              <h2 className="mt-3 font-serif text-[34px] leading-[1.1] text-[#352B3D] sm:text-[46px]">
                {locale === 'en' ? (
                  <>
                    Thoughtful collections, tailored{' '}
                    <em className="italic font-normal text-[#8E6478]">exclusively</em> to you.
                  </>
                ) : locale === 'es' ? (
                  <>
                    Colecciones transparentes, diseñadas{' '}
                    <em className="italic font-normal text-[#8E6478]">exclusivamente</em> para vosotros.
                  </>
                ) : (
                  <>
                    Coleções transparentes, criadas{' '}
                    <em className="italic font-normal text-[#8E6478]">exclusivamente</em> para vocês.
                  </>
                )}
              </h2>
            </div>
            <a
              href="/pacotes"
              onClick={(e) => {
                e.preventDefault();
                navigate('/pacotes');
              }}
              className="inline-flex min-h-[44px] max-w-full items-center gap-2 self-start rounded-full border border-[#352B3D]/25 bg-[#FFF9F6]/75 px-5 py-2 text-[13px] font-medium text-[#352B3D] whitespace-normal sm:whitespace-nowrap transition-colors hover:border-[#FF765F] hover:bg-[#FFF9F6] sm:self-auto"
            >
              <span>{UI_COPY.home.viewAllPackages[locale]}</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#FF765F]" strokeWidth={2} />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:gap-7 md:grid-cols-2">
            {PACKAGES.map((pkg) => {
              const isIcon = Boolean(pkg.exclusive);
              return (
                <article
                  key={pkg.id}
                  className={`flex min-w-0 flex-col overflow-hidden rounded-3xl border transition-transform duration-300 [@media(hover:hover)]:hover:-translate-y-1 ${
                    isIcon
                      ? 'border-[#FFAE91]/50 bg-[#352B3D] text-[#FFF9F6] shadow-xl shadow-[#352B3D]/15'
                      : 'border-[#EDD3C7] bg-[#FFFFFF] text-[#352B3D] shadow-sm shadow-[#8E6478]/8'
                  }`}
                >
                  <EditorialImage
                    assetKey={pkg.image}
                    alt={pkg.imageAlt[locale]}
                    className="aspect-[16/10] w-full"
                  />
                  <div className="flex flex-1 flex-col p-5 min-[375px]:p-6 sm:p-8 lg:p-9">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 sm:gap-3">
                      <h3
                        className={`font-serif text-[25px] min-[375px]:text-[28px] leading-tight sm:text-[32px] ${
                          isIcon ? 'text-[#FFF9F6]' : 'text-[#352B3D]'
                        }`}
                      >
                        {pkg.name[locale]}
                      </h3>
                      <span
                        className={`font-sans text-[17px] font-semibold tabular-nums ${
                          isIcon ? 'text-[#FFAE91]' : 'text-[#FF765F]'
                        }`}
                      >
                        {pkg.priceFrom}
                      </span>
                    </div>

                    <p
                      className={`mt-2 text-[12px] ${
                        isIcon ? 'text-[#F8D5C3]/80' : 'text-[#8E6478]'
                      }`}
                    >
                      {pkg.priceNote[locale]}
                    </p>

                    <p
                      className={`mt-4 text-[15px] leading-[1.65] ${
                        isIcon ? 'text-[#FFF9F6]/85' : 'text-[#352B3D]/80'
                      }`}
                    >
                      {pkg.subtitle[locale]}
                    </p>

                    <ul
                      className={`mt-5 space-y-2 border-t pt-5 text-[13px] ${
                        isIcon
                          ? 'border-[#FFF9F6]/15 text-[#F8D5C3]'
                          : 'border-[#EDD3C7] text-[#352B3D]'
                      }`}
                    >
                      {pkg.includes.slice(0, 3).map((inc, idx) => (
                        <li key={idx} className="leading-snug">
                          · {inc[locale]}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-7">
                      <button
                        type="button"
                        onClick={() => openInquiry({ packageId: pkg.id })}
                        className={`min-h-[46px] max-w-full rounded-full px-5 py-2.5 text-center text-[12px] font-semibold leading-snug tracking-[0.07em] whitespace-normal sm:px-6 sm:tracking-[0.08em] sm:whitespace-nowrap transition-all ${
                          isIcon
                            ? 'btn-sunrise'
                            : 'bg-[#352B3D] text-[#FFF9F6] hover:bg-[#FF765F] hover:text-[#352B3D]'
                        }`}
                      >
                        {UI_COPY.packagesPage.selectTier[locale]}
                      </button>
                      <a
                        href="/pacotes"
                        onClick={(e) => {
                          e.preventDefault();
                          navigate('/pacotes');
                        }}
                        className={`text-[13px] font-medium transition-colors ${
                          isIcon
                            ? 'text-[#FFAE91] hover:text-[#FFF9F6]'
                            : 'text-[#8E6478] hover:text-[#352B3D]'
                        }`}
                      >
                        {locale === 'pt'
                          ? 'Ver detalhes →'
                          : locale === 'es'
                          ? 'Ver detalles →'
                          : 'View details →'}
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Locations — Immersive Full-Width Photography Grid */}
      <section className="bg-[#FFFFFF] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium tracking-[0.02em] text-[#8E6478]">
                {UI_COPY.home.destinationsKicker[locale]}
              </p>
              <h2 className="mt-3 font-serif text-[34px] leading-[1.1] text-[#352B3D] sm:text-[46px]">
                {UI_COPY.home.destinationsTitle[locale]}
              </h2>
            </div>
            <a
              href="/locais"
              onClick={(e) => {
                e.preventDefault();
                navigate('/locais');
              }}
              className="inline-flex min-h-[44px] max-w-full items-center gap-2 self-start rounded-full border border-[#352B3D]/25 px-5 py-2 text-[13px] font-medium text-[#352B3D] whitespace-normal sm:whitespace-nowrap transition-colors hover:border-[#FF765F] hover:bg-[#F8D5C3]/45 sm:self-auto"
            >
              <span>{UI_COPY.home.viewAllLocations[locale]}</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#FF765F]" strokeWidth={2} />
            </a>
          </div>
        </div>

        {/* Edge-to-edge editorial location mosaic */}
        <div className="mt-10 grid grid-cols-1 gap-2 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
          {LOCATIONS.map((venue) => (
            <button
              key={venue.id}
              type="button"
              onClick={() =>
                openInquiry({
                  destination: venue.region,
                  venueName: venue.name[locale],
                })
              }
              className="group relative aspect-[4/3] w-full overflow-hidden bg-[#352B3D] text-left sm:aspect-[5/4] lg:aspect-[4/5] xl:aspect-square"
            >
              <EditorialImage
                assetKey={venue.image}
                alt={venue.name[locale]}
                className="h-full w-full"
                objectPosition={venue.imagePosition}
                imgClassName="transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] [@media(hover:hover)]:group-hover:scale-[1.06]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#352B3D]/90 via-[#352B3D]/25 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-[#FFF9F6]">
                <p className="text-[12px] text-[#FFAE91]">{venue.category[locale]}</p>
                <h3 className="mt-1 font-serif text-[23px] min-[375px]:text-[25px] lg:text-[24px] xl:text-[26px] leading-tight text-[#FFF9F6]">
                  {venue.name[locale]}
                </h3>
                <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-[#F8D5C3]/90">
                  {venue.description[locale]}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 7. Seven-Step Process — Cloud White */}
      <HowItWorksSection />

      {/* 8. Testimonials — Soft Blush Layout */}
      <TestimonialsCarousel />

      {/* 9. Editorial Journal — Cloud White */}
      <section className="bg-[#FFF9F6] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[13px] font-medium tracking-[0.02em] text-[#8E6478]">
                {UI_COPY.home.blogKicker[locale]}
              </p>
              <h2 className="mt-3 font-serif text-[34px] leading-[1.12] text-[#352B3D] sm:text-[42px]">
                {UI_COPY.home.blogTitle[locale]}
              </h2>
            </div>
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                navigate('/blog');
              }}
              className="inline-flex min-h-[44px] max-w-full items-center gap-2 self-start rounded-full border border-[#352B3D]/25 px-5 py-2 text-[13px] font-medium text-[#352B3D] whitespace-normal sm:whitespace-nowrap transition-colors hover:border-[#FF765F] hover:bg-[#F8D5C3]/45 sm:self-auto"
            >
              <span>{UI_COPY.home.viewAllBlog[locale]}</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#FF765F]" strokeWidth={2} />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:mt-12 md:grid-cols-3">
            {featuredPosts.map((post) => (
              <a
                key={post.slug}
                href={`/blog/${post.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/blog/${post.slug}`);
                }}
                className="group flex flex-col"
              >
                <div className="overflow-hidden rounded-2xl">
                  <EditorialImage
                    assetKey={post.image}
                    alt={post.title[locale]}
                    className="aspect-[4/3] w-full"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <p className="mt-4 text-[12px] text-[#8E6478]">
                  <span>{post.category[locale]}</span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span>{post.readTime[locale]}</span>
                </p>
                <h3 className="mt-2 font-serif text-[25px] leading-[1.22] text-[#352B3D]">
                  {post.title[locale]}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#8E6478]">
                  {post.excerpt[locale]}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQ — Soft Blush Wash */}
      <FaqSection compact />

      {/* 11. Final CTA — Deep Midnight Plum with Peach Glow & Sunrise Coral Highlights */}
      <section className="bg-sunset-cta text-[#FFF9F6]">
        <div className="mx-auto max-w-[1320px] px-4 py-20 text-center sm:px-8 lg:px-12 lg:py-28">
          <h2 className="mx-auto max-w-3xl font-serif text-[32px] min-[375px]:text-[38px] font-medium leading-[1.08] sm:text-[54px]">
            {locale === 'en' ? (
              <>
                Let&apos;s Create Your{' '}
                <em className="italic font-normal text-[#FFAE91]">Unforgettable</em> Yes.
              </>
            ) : locale === 'es' ? (
              <>
                Creemos Vuestro Sí{' '}
                <em className="italic font-normal text-[#FFAE91]">Inolvidable</em>.
              </>
            ) : (
              <>
                Vamos Criar o Seu Sim{' '}
                <em className="italic font-normal text-[#FFAE91]">Inesquecível</em>.
              </>
            )}
          </h2>
          <p className="mx-auto mt-5 max-w-[50ch] text-[15px] leading-[1.65] text-[#F8D5C3] sm:text-[18px]">
            {UI_COPY.home.ctaLead[locale]}
          </p>
          <div className="mt-9 flex flex-col items-stretch justify-center gap-4 sm:mt-10 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => openInquiry()}
              className="btn-sunrise min-h-[52px] rounded-full px-6 py-4 text-center text-[11.5px] font-semibold leading-snug tracking-[0.1em] sm:px-9 sm:text-[12px] sm:tracking-[0.11em]"
            >
              {UI_COPY.home.heroPrimaryCta[locale]}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
