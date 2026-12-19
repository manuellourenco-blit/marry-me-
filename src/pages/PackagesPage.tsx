import React, { useState, useRef } from 'react';
import { Check, Plus, Maximize2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ADD_ONS, PACKAGES, PackageTier, UI_COPY } from '../data/content';
import { MEDIA_ASSETS } from '../data/assets';
import { InquiryForm } from '../components/InquiryForm';
import { FaqSection } from '../components/FaqSection';
import { EditorialLightbox } from '../components/EditorialLightbox';

export const PackagesPage: React.FC = () => {
  const { locale } = useApp();
  const [selectedPkg, setSelectedPkg] = useState<string>('luxury');
  const [lightboxPkg, setLightboxPkg] = useState<PackageTier | null>(null);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const formRef = useRef<HTMLDivElement | null>(null);

  const scrollToForm = (pkgId?: string) => {
    if (pkgId) setSelectedPkg(pkgId);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const comparisonRows: {
    key: keyof (typeof PACKAGES)[0]['compare'];
    label: { pt: string; en: string; es: string };
  }[] = [
    { key: 'duration', label: { pt: 'Duração / formato', en: 'Duration / format', es: 'Duración / formato' } },
    { key: 'privacy', label: { pt: 'Privacidade', en: 'Privacy level', es: 'Privacidad' } },
    { key: 'florals', label: { pt: 'Flores e cenografia', en: 'Florals & styling', es: 'Flores y estilismo' } },
    { key: 'photography', label: { pt: 'Fotografia', en: 'Photography', es: 'Fotografía' } },
    { key: 'video', label: { pt: 'Vídeo', en: 'Film / video', es: 'Vídeo' } },
    { key: 'music', label: { pt: 'Música', en: 'Music', es: 'Música' } },
    { key: 'planB', label: { pt: 'Contingência de chuva', en: 'Rain Plan B', es: 'Plan B de lluvia' } },
  ];

  return (
    <div>
      <section className="bg-blush-ribbon">
        <div className="mx-auto max-w-[1320px] px-4 pt-12 pb-16 sm:px-8 lg:px-12 lg:pt-20 lg:pb-24">
          <div className="max-w-3xl">
            <p className="text-[13px] font-medium tracking-[0.02em] text-[#8E6478]">
              {UI_COPY.packagesPage.kicker[locale]}
            </p>
            <h1 className="mt-3 font-serif text-[clamp(2rem,4.5vw,3.9rem)] font-medium leading-[1.06] text-[#352B3D]">
              {UI_COPY.packagesPage.title[locale]}
            </h1>
            <p className="mt-5 max-w-[62ch] text-[16px] leading-[1.7] text-[#352B3D]/80">
              {UI_COPY.packagesPage.lead[locale]}
            </p>
            <p className="mt-3 text-[13px] text-[#8E6478]">
              {locale === 'pt'
                ? 'Clique na imagem de qualquer coleção para abrir a visualização em destaque.'
                : locale === 'es'
                ? 'Haz clic en la imagen de cualquier colección para verla en detalle.'
                : 'Click any collection image to inspect it in detail.'}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
            {PACKAGES.map((pkg) => {
              const isIcon = Boolean(pkg.exclusive);
              const isSelected = selectedPkg === pkg.id;

              return (
                <article
                  key={pkg.id}
                  className={`group flex flex-col overflow-hidden rounded-3xl border transition-shadow duration-500 ${
                    isIcon
                      ? 'border-[#FFAE91]/55 bg-[#352B3D] text-[#FFF9F6] shadow-xl shadow-[#352B3D]/15'
                      : isSelected
                      ? 'border-[#FF765F] bg-[#FFFFFF] text-[#352B3D] shadow-md'
                      : 'border-[#EDD3C7] bg-[#FFFFFF] text-[#352B3D] shadow-sm hover:shadow-md'
                  }`}
                >
                  {/* Clean image trigger — opens compact viewport-safe EditorialLightbox */}
                  <button
                    type="button"
                    onClick={() => setLightboxPkg(pkg)}
                    aria-label={`${pkg.name[locale]} — ${
                      locale === 'pt'
                        ? 'Ampliar imagem'
                        : locale === 'es'
                        ? 'Ampliar imagen'
                        : 'Expand image'
                    }`}
                    className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-gradient-to-br from-[#FFF9F6] via-[#F8D5C3]/55 to-[#FFAE91]/35 text-left"
                  >
                    <img
                      src={MEDIA_ASSETS[pkg.image]}
                      alt={pkg.imageAlt[locale]}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF9F6]/95 text-[#352B3D] shadow-sm transition-colors duration-300 [@media(hover:hover)]:group-hover:bg-[#FF765F]"
                    >
                      <Maximize2 className="h-4 w-4" strokeWidth={1.85} />
                    </span>
                  </button>

                  {/* Stationary card content below the image */}
                  <div className="flex flex-1 flex-col p-5 min-[375px]:p-6 sm:p-9">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 sm:gap-3">
                      <h2
                        className={`font-serif text-[25px] min-[375px]:text-[28px] leading-tight sm:text-[32px] ${
                          isIcon ? 'text-[#FFF9F6]' : 'text-[#352B3D]'
                        }`}
                      >
                        <span className="mr-2 italic text-[#FF765F] tabular-nums">
                          {pkg.index}
                        </span>
                        {pkg.name[locale]}
                      </h2>
                      <span
                        className={`font-sans text-[18px] font-semibold tabular-nums ${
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
                        isIcon ? 'text-[#FFF9F6]/90' : 'text-[#352B3D]'
                      }`}
                    >
                      {pkg.subtitle[locale]}
                    </p>
                    <p
                      className={`mt-2 text-[13px] leading-relaxed ${
                        isIcon ? 'text-[#F8D5C3]/75' : 'text-[#8E6478]'
                      }`}
                    >
                      {pkg.bestFor[locale]}
                    </p>

                    <ul
                      className={`mt-6 space-y-2.5 border-t pt-6 text-[14px] ${
                        isIcon
                          ? 'border-[#FFF9F6]/15 text-[#F8D5C3]'
                          : 'border-[#EDD3C7] text-[#352B3D]'
                      }`}
                    >
                      {pkg.includes.map((inc, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 leading-snug">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#FF765F]"
                            strokeWidth={2}
                          />
                          <span>{inc[locale]}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-8">
                      <button
                        type="button"
                        onClick={() => scrollToForm(pkg.id)}
                        className={`min-h-[48px] w-full rounded-full py-3.5 text-[12px] font-semibold tracking-[0.1em] transition-all duration-400 ${
                          isIcon
                            ? 'btn-sunrise'
                            : 'bg-[#352B3D] text-[#FFF9F6] hover:bg-[#FF765F] hover:text-[#352B3D]'
                        }`}
                      >
                        {UI_COPY.packagesPage.selectTier[locale]}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#FFF9F6] py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
          <h2 className="font-serif text-[28px] min-[375px]:text-[32px] leading-[1.15] text-[#352B3D] sm:text-[42px]">
            {UI_COPY.packagesPage.comparisonTitle[locale]}
          </h2>
          <p className="mt-2 text-[12px] text-[#8E6478] md:hidden">
            {locale === 'pt'
              ? 'Deslize lateralmente para comparar todas as coleções →'
              : locale === 'es'
              ? 'Desliza lateralmente para comparar todas las colecciones →'
              : 'Swipe sideways to compare all collections →'}
          </p>

          <div className="-mx-4 mt-8 overflow-x-auto px-4 sm:mx-0 sm:mt-10 sm:px-0">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E8A8A0]/70">
                  <th className="py-4 pr-6 text-[13px] font-medium text-[#8E6478]">
                    {locale === 'pt' ? 'Detalhe' : locale === 'es' ? 'Detalle' : 'Detail'}
                  </th>
                  {PACKAGES.map((pkg) => (
                    <th key={pkg.id} className="px-4 py-4 align-bottom">
                      <span className="block font-serif text-[20px] font-medium text-[#352B3D]">
                        {pkg.name[locale]}
                      </span>
                      <span className="text-[13px] font-semibold text-[#FF765F] tabular-nums">
                        {pkg.priceFrom}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.key} className="border-b border-[#EDD3C7]">
                    <td className="py-4 pr-6 text-[14px] font-medium text-[#352B3D]">
                      {row.label[locale]}
                    </td>
                    {PACKAGES.map((pkg) => (
                      <td
                        key={pkg.id}
                        className="px-4 py-4 text-[14px] text-[#8E6478] tabular-nums"
                      >
                        {pkg.compare[row.key][locale]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-sunrise-wash py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <h2 className="font-serif text-[32px] leading-[1.15] text-[#352B3D] sm:text-[42px]">
              {UI_COPY.packagesPage.addonsTitle[locale]}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#352B3D]/80">
              {UI_COPY.packagesPage.addonsLead[locale]}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-10 border-t border-[#352B3D]/15 md:grid-cols-2">
            {ADD_ONS.map((addon) => {
              const active = selectedAddOns.includes(addon.id);
              return (
                <div
                  key={addon.id}
                  className="flex flex-col justify-between gap-4 border-b border-[#352B3D]/15 py-7 sm:flex-row sm:items-start"
                >
                  <div className="max-w-md">
                    <h3 className="font-serif text-[25px] leading-tight text-[#352B3D]">
                      {addon.name[locale]}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[#352B3D]/80">
                      {addon.description[locale]}
                    </p>
                    <p className="mt-2 text-[12px] font-medium text-[#8E6478]">
                      {addon.note[locale]}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleAddOn(addon.id)}
                    className={`inline-flex min-h-[42px] shrink-0 self-start items-center gap-1.5 rounded-full border px-5 py-2 text-[12px] font-semibold whitespace-nowrap transition-colors duration-400 sm:self-auto ${
                      active
                        ? 'border-[#352B3D] bg-[#352B3D] text-[#FFF9F6]'
                        : 'border-[#352B3D]/30 bg-[#FFF9F6]/70 text-[#352B3D] hover:border-[#FF765F] hover:bg-[#FFF9F6]'
                    }`}
                  >
                    {active ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#FFAE91]" strokeWidth={2} />
                        <span>
                          {locale === 'pt' ? 'Adicionado' : locale === 'es' ? 'Añadido' : 'Added'}
                        </span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5 text-[#FF765F]" strokeWidth={2} />
                        <span>
                          {locale === 'pt' ? 'Adicionar' : locale === 'es' ? 'Añadir' : 'Add'}
                        </span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section ref={formRef} className="bg-[#FFF9F6] py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="font-serif text-[34px] leading-[1.12] text-[#352B3D] sm:text-[42px]">
                {UI_COPY.packagesPage.inquirySectionTitle[locale]}
              </h2>
              <p className="mt-4 text-[15px] leading-[1.68] text-[#8E6478]">
                {UI_COPY.packagesPage.inquirySectionLead[locale]}
              </p>
              {selectedAddOns.length > 0 && (
                <p className="mt-6 border-t border-[#EDD3C7] pt-5 text-[13px] font-medium text-[#FF765F] tabular-nums">
                  {selectedAddOns.length}{' '}
                  {locale === 'pt'
                    ? selectedAddOns.length === 1
                      ? 'opcional selecionado'
                      : 'opcionais selecionados'
                    : locale === 'es'
                    ? selectedAddOns.length === 1
                      ? 'detalle seleccionado'
                      : 'detalles seleccionados'
                    : selectedAddOns.length === 1
                    ? 'optional touch selected'
                    : 'optional touches selected'}
                </p>
              )}
            </div>
            <div className="lg:col-span-8">
              <InquiryForm
                prefill={{ packageId: selectedPkg }}
                selectedAddOns={selectedAddOns}
              />
            </div>
          </div>
        </div>
      </section>

      <FaqSection compact />

      <EditorialLightbox
        open={Boolean(lightboxPkg)}
        onClose={() => setLightboxPkg(null)}
        title={lightboxPkg?.name[locale] ?? ''}
        meta={lightboxPkg?.index}
        badge={lightboxPkg?.priceFrom}
        description={lightboxPkg?.subtitle[locale]}
        bullets={lightboxPkg?.includes.map((inc) => inc[locale])}
        details={lightboxPkg?.priceNote[locale]}
        slides={
          lightboxPkg
            ? [
                {
                  image: lightboxPkg.image,
                  alt: lightboxPkg.imageAlt[locale],
                },
              ]
            : []
        }
        primaryActionLabel={UI_COPY.packagesPage.selectTier[locale]}
        onPrimaryAction={() => {
          if (!lightboxPkg) return;
          const id = lightboxPkg.id;
          setLightboxPkg(null);
          scrollToForm(id);
        }}
      />
    </div>
  );
};
