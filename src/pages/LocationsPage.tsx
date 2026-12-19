import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { LOCATIONS, RegionKey, UI_COPY } from '../data/content';
import { EditorialImage } from '../components/EditorialImage';

type FilterRegion = 'all' | RegionKey;

export const LocationsPage: React.FC = () => {
  const { locale, openInquiry } = useApp();
  const [region, setRegion] = useState<FilterRegion>('all');

  const filters: { id: FilterRegion; label: string }[] = [
    { id: 'all', label: UI_COPY.locationsPage.allFilter[locale] },
    { id: 'lisboa', label: locale === 'en' ? 'Lisbon' : 'Lisboa' },
    { id: 'sintra', label: 'Sintra' },
    {
      id: 'cascais',
      label:
        locale === 'pt'
          ? 'Costa & Cascais'
          : locale === 'es'
          ? 'Costa y Cascais'
          : 'Coast & Cascais',
    },
  ];

  const visibleLocations =
    region === 'all' ? LOCATIONS : LOCATIONS.filter((venue) => venue.region === region);

  return (
    <div className="bg-[#FFF9F6]">
      <section className="mx-auto max-w-[1320px] px-4 pt-12 pb-20 sm:px-8 lg:px-12 lg:pt-20 lg:pb-28">
        <div className="max-w-3xl">
          <p className="text-[13px] font-medium tracking-[0.02em] text-[#8E6478]">
            {UI_COPY.locationsPage.kicker[locale]}
          </p>
          <h1 className="mt-3 font-serif text-[clamp(2rem,4.5vw,3.9rem)] font-medium leading-[1.06] text-[#352B3D]">
            {UI_COPY.locationsPage.title[locale]}
          </h1>
          <p className="mt-5 max-w-[60ch] text-[15.5px] sm:text-[16px] leading-[1.7] text-[#352B3D]/80">
            {UI_COPY.locationsPage.lead[locale]}
          </p>
        </div>

        <div className="mt-9 flex flex-wrap items-center gap-2 border-b border-[#EDD3C7] pb-5 sm:mt-10">
          {filters.map((f) => {
            const active = region === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setRegion(f.id)}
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

        <div className="mt-12 space-y-14 sm:space-y-16">
          {visibleLocations.map((venue, index) => (
            <article
              key={venue.id}
              className="grid grid-cols-1 items-stretch gap-8 border-b border-[#EDD3C7] pb-14 sm:pb-16 lg:grid-cols-12 lg:gap-12"
            >
              <div className={`lg:col-span-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="h-full overflow-hidden rounded-3xl">
                  <EditorialImage
                    assetKey={venue.image}
                    alt={venue.name[locale]}
                    className="aspect-[4/3] w-full max-h-[520px] lg:h-full lg:max-h-none"
                    objectPosition={venue.imagePosition}
                  />
                </div>
              </div>

              <div
                className={`flex flex-col justify-center lg:col-span-6 ${
                  index % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                <p className="text-[12px] font-medium text-[#FF765F]">
                  {venue.category[locale]}
                </p>
                <h2 className="mt-2 font-serif text-[28px] min-[375px]:text-[34px] leading-[1.1] text-[#352B3D] sm:text-[44px]">
                  {venue.name[locale]}
                </h2>
                <p className="mt-4 text-[15px] leading-[1.7] text-[#352B3D]/80">
                  {venue.description[locale]}
                </p>

                <dl className="mt-7 grid grid-cols-1 gap-4 border-t border-[#EDD3C7] pt-6 sm:grid-cols-2">
                  <div>
                    <dt className="text-[12px] font-medium text-[#8E6478]">
                      {UI_COPY.locationsPage.labels.privacy[locale]}
                    </dt>
                    <dd className="mt-1 text-[14px] text-[#352B3D]">{venue.privacyLevel[locale]}</dd>
                  </div>
                  <div>
                    <dt className="text-[12px] font-medium text-[#8E6478]">
                      {UI_COPY.locationsPage.labels.season[locale]}
                    </dt>
                    <dd className="mt-1 text-[14px] text-[#352B3D]">{venue.bestSeason[locale]}</dd>
                  </div>
                  <div>
                    <dt className="text-[12px] font-medium text-[#8E6478]">
                      {UI_COPY.locationsPage.labels.time[locale]}
                    </dt>
                    <dd className="mt-1 text-[14px] text-[#352B3D] tabular-nums">
                      {venue.idealTime[locale]}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[12px] font-medium text-[#8E6478]">
                      {UI_COPY.locationsPage.labels.rainPlan[locale]}
                    </dt>
                    <dd className="mt-1 text-[14px] leading-snug text-[#352B3D]">
                      {venue.rainPlan[locale]}
                    </dd>
                  </div>
                </dl>

                <p className="mt-5 text-[12px] text-[#8E6478]">{venue.permitNote[locale]}</p>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() =>
                      openInquiry({
                        destination: venue.region,
                        venueName: venue.name[locale],
                        style:
                          venue.region === 'sintra'
                            ? 'palacio'
                            : venue.region === 'cascais'
                            ? 'praia'
                            : 'rooftop',
                      })
                    }
                    className="btn-sunrise min-h-[46px] w-full rounded-full px-6 py-3 text-center text-[12px] font-semibold leading-snug tracking-[0.07em] sm:w-auto sm:px-7"
                  >
                    {UI_COPY.locationsPage.labels.cta[locale]}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
