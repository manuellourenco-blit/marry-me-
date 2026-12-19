import React from 'react';
import { useApp, RoutePath } from '../context/AppContext';
import { BRAND_CONTACT, UI_COPY } from '../data/content';
import { WhatsAppIcon } from './WhatsAppButton';

const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'h-[18px] w-[18px]' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

const TikTokIcon: React.FC<{ className?: string }> = ({ className = 'h-[18px] w-[18px]' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z" />
  </svg>
);

const PinterestIcon: React.FC<{ className?: string }> = ({ className = 'h-[18px] w-[18px]' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M12.02 2C6.5 2 3 5.73 3 9.76c0 2.09 1.11 4.69 2.89 5.52.27.13.41.07.47-.19.05-.2.29-1.15.4-1.59.03-.14.02-.26-.09-.39-.59-.71-1.06-2.01-1.06-3.23 0-3.12 2.34-6.15 6.33-6.15 3.44 0 5.85 2.35 5.85 5.71 0 3.8-1.92 6.44-4.42 6.44-1.38 0-2.41-1.14-2.08-2.54.4-1.67 1.17-3.47 1.17-4.68 0-1.08-.58-1.98-1.78-1.98-1.41 0-2.54 1.46-2.54 3.41 0 1.24.42 2.08.42 2.08l-1.69 7.15c-.44 1.88-.06 4.18-.03 4.41.02.14.19.17.27.07.11-.15 1.54-1.91 2.03-3.68.14-.49.79-3.03.79-3.03.42.79 1.63 1.46 2.92 1.46 3.85 0 6.61-3.54 6.61-7.95C21.02 5.41 17.34 2 12.02 2Z" />
  </svg>
);

export const Footer: React.FC = () => {
  const { locale, navigate, openInquiry } = useApp();

  const links: { path: RoutePath; label: string }[] = [
    { path: '/pacotes', label: UI_COPY.nav.packages[locale] },
    { path: '/locais', label: UI_COPY.nav.locations[locale] },
    { path: '/portfolio', label: UI_COPY.nav.stories[locale] },
    { path: '/sobre', label: UI_COPY.nav.about[locale] },
    { path: '/blog', label: UI_COPY.nav.blog[locale] },
  ];

  return (
    <footer className="overflow-x-clip bg-[#352B3D] text-[#FFF9F6]">
      <div className="mx-auto max-w-[1320px] px-4 py-14 pb-[max(5.5rem,calc(env(safe-area-inset-bottom)+4.5rem))] sm:px-8 lg:px-12 lg:py-20 lg:pb-24">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-12 md:gap-10 lg:gap-12">
          <div className="min-w-0 sm:col-span-2 md:col-span-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="font-serif text-[30px] font-medium text-[#FFF9F6] transition-colors [@media(hover:hover)]:hover:text-[#FFAE91] sm:text-[34px] lg:text-[36px]"
            >
              Marry Me
            </a>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-[#F8D5C3]/85">
              {UI_COPY.footer.tagline[locale]}
            </p>
            <p className="mt-5 text-[13px] text-[#E8A8A0]">
              {locale === 'pt'
                ? 'Lisboa, Sintra e Cascais · Portugal'
                : locale === 'es'
                ? 'Lisboa, Sintra y Cascais · Portugal'
                : 'Lisbon, Sintra & Cascais · Portugal'}
            </p>

            {/* Official Social Links */}
            <div className="mt-6 flex flex-wrap items-center gap-3" aria-label="Social media">
              <a
                href={BRAND_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram · @proposalsbymarryme"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FFF9F6]/20 bg-[#FFF9F6]/5 text-[#F8D5C3] transition-all duration-300 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-[#FF765F] [@media(hover:hover)]:hover:bg-[#FF765F]/15 [@media(hover:hover)]:hover:text-[#FFAE91]"
              >
                <InstagramIcon />
              </a>
              <a
                href={BRAND_CONTACT.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                title="TikTok · @proposalsbymarryme"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FFF9F6]/20 bg-[#FFF9F6]/5 text-[#F8D5C3] transition-all duration-300 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-[#FF765F] [@media(hover:hover)]:hover:bg-[#FF765F]/15 [@media(hover:hover)]:hover:text-[#FFAE91]"
              >
                <TikTokIcon />
              </a>
              <a
                href={BRAND_CONTACT.pinterestUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pinterest"
                title="Pinterest · Marry Me Portugal"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FFF9F6]/20 bg-[#FFF9F6]/5 text-[#F8D5C3] transition-all duration-300 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-[#FF765F] [@media(hover:hover)]:hover:bg-[#FF765F]/15 [@media(hover:hover)]:hover:text-[#FFAE91]"
              >
                <PinterestIcon />
              </a>
              <a
                href={BRAND_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp · +351 931 818 046"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FFF9F6]/20 bg-[#FFF9F6]/5 text-[#F8D5C3] transition-all duration-300 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-[#FF765F] [@media(hover:hover)]:hover:bg-[#FF765F]/15 [@media(hover:hover)]:hover:text-[#FFAE91]"
              >
                <WhatsAppIcon className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>

          <div className="min-w-0 sm:col-span-1 md:col-span-3">
            <h3 className="font-sans text-[13px] font-semibold tracking-[0.04em] text-[#FFAE91]">
              {UI_COPY.footer.exploreTitle[locale]}
            </h3>
            <ul className="mt-5 space-y-3 text-[14px] text-[#F8D5C3]/80">
              {links.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.path);
                    }}
                    className="transition-colors hover:text-[#FF765F]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 sm:col-span-1 md:col-span-4">
            <h3 className="font-sans text-[13px] font-semibold tracking-[0.04em] text-[#FFAE91]">
              {UI_COPY.footer.contactTitle[locale]}
            </h3>
            <div className="mt-5 space-y-2.5 text-[14px] leading-relaxed text-[#F8D5C3]/85">
              <p>{BRAND_CONTACT.address}</p>
              <p>
                <a
                  href={`mailto:${BRAND_CONTACT.email}`}
                  className="break-words transition-colors [@media(hover:hover)]:hover:text-[#FF765F]"
                >
                  {BRAND_CONTACT.email}
                </a>
              </p>
              <p className="tabular-nums">
                <a
                  href={BRAND_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors [@media(hover:hover)]:hover:text-[#FF765F]"
                >
                  WhatsApp {BRAND_CONTACT.whatsappDisplay}
                </a>
              </p>
              <p>
                <a
                  href={BRAND_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#FF765F]"
                >
                  {BRAND_CONTACT.instagramHandle}
                </a>
              </p>
            </div>
            <button
              type="button"
              onClick={() => openInquiry()}
              className="btn-sunrise mt-7 min-h-[44px] w-full rounded-full px-6 py-2.5 text-[12px] font-semibold tracking-[0.06em] sm:w-auto"
            >
              {UI_COPY.nav.inquire[locale]}
            </button>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[#FFF9F6]/15 pt-6 text-[12px] text-[#E8A8A0]/85 sm:flex-row sm:items-center sm:justify-between">
          <p>© Case Comigo. Pedidos de Casamento em Portugal. 2026</p>
          <p>{UI_COPY.footer.hours[locale]}</p>
        </div>
      </div>
    </footer>
  );
};
