import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Menu, X } from 'lucide-react';
import { useApp, RoutePath } from '../context/AppContext';
import { UI_COPY } from '../data/content';
import { LanguageSelector } from './LanguageSelector';

export const Header: React.FC = () => {
  const { locale, route, navigate, openInquiry } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 20;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Ensure menu closes when route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [route]);

  // Close menu drawer with Escape or clicking outside (especially helpful on PC)
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onMouseDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onMouseDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onMouseDown);
    };
  }, [menuOpen]);

  const navItems: { path: RoutePath; label: string }[] = [
    { path: '/pacotes', label: UI_COPY.nav.packages[locale] },
    { path: '/locais', label: UI_COPY.nav.locations[locale] },
    { path: '/portfolio', label: UI_COPY.nav.stories[locale] },
    { path: '/sobre', label: UI_COPY.nav.about[locale] },
    { path: '/blog', label: UI_COPY.nav.blog[locale] },
  ];

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    e.preventDefault();
    e.currentTarget.blur();
    setMenuOpen(false);
    navigate(path);
  };

  const menuLabel = locale === 'es' ? 'Menú' : 'Menu';

  const headerNode = (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-[100] w-full overflow-visible border-b bg-[#FFF9F6] transition-[border-color,box-shadow] duration-300 ease-out ${
        scrolled
          ? 'border-[#EDD3C7] shadow-sm shadow-[#352B3D]/8'
          : 'border-[#EDD3C7]/80'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1320px] items-center justify-between gap-2 px-3 min-[375px]:gap-3 min-[375px]:px-4 sm:gap-6 sm:px-8 lg:gap-5 lg:px-8 xl:gap-8 xl:px-12">
        {/* Zone 1: Single clean wordmark */}
        <a
          href="/"
          onClick={(e) => handleLink(e, '/')}
          className="font-serif text-[22px] min-[375px]:text-[25px] font-medium tracking-[0.015em] text-[#352B3D] whitespace-nowrap shrink-0 transition-colors duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] focus:outline-none focus-visible:outline-2 focus-visible:outline-[#FF765F] [@media(hover:hover)]:hover:text-[#8E6478] sm:text-[28px] lg:text-[26px] xl:text-[28px]"
        >
          Marry Me
        </a>

        {/* Zone 2: 5 concise single-line text nav links with unhurried editorial transitions */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-8" aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive = route === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleLink(e, item.path)}
                className={`relative py-1.5 text-[13px] xl:text-[14px] whitespace-nowrap shrink-0 transition-[color,letter-spacing,transform] duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] focus:outline-none focus-visible:outline-2 focus-visible:outline-[#FF765F] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:origin-left after:rounded-full after:bg-[#FF765F] after:transition-transform after:duration-[700ms] after:ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isActive
                    ? 'font-medium text-[#352B3D] after:scale-x-100'
                    : 'text-[#8E6478] after:scale-x-0 [@media(hover:hover)]:hover:text-[#352B3D] [@media(hover:hover)]:hover:tracking-[0.015em] [@media(hover:hover)]:hover:after:scale-x-100'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Always-visible EN / PT / ES selector + desktop CTA (xl+) + always-visible Menu button (no "Fechar" text) */}
        <div className="flex items-center gap-1.5 min-[375px]:gap-2 sm:gap-3 lg:gap-4 xl:gap-5 shrink-0">
          <LanguageSelector />

          <button
            type="button"
            onClick={(e) => {
              e.currentTarget.blur();
              openInquiry();
            }}
            className="hidden xl:inline-flex btn-sunrise rounded-full px-5 py-2.5 text-[12px] font-semibold tracking-[0.06em] whitespace-nowrap shrink-0"
          >
            {UI_COPY.nav.inquire[locale]}
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.currentTarget.blur();
              setMenuOpen((prev) => !prev);
            }}
            className={`inline-flex min-h-[40px] items-center justify-center rounded-full border border-[#EDD3C7] bg-[#FFFFFF] text-[12px] font-medium text-[#352B3D] shrink-0 whitespace-nowrap transition-[background-color,border-color,color,transform] duration-[500ms] ease-[cubic-bezier(0.16,1,0.3,1)] focus:outline-none focus-visible:outline-2 focus-visible:outline-[#FF765F] [@media(hover:hover)]:hover:border-[#FF765F] [@media(hover:hover)]:hover:bg-[#F8D5C3]/35 ${
              menuOpen ? 'w-10 px-0' : 'gap-1.5 px-2.5 min-[375px]:px-3.5 py-1.5'
            }`}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X className="h-4 w-4 text-[#352B3D] transition-transform duration-[500ms]" strokeWidth={2} />
            ) : (
              <>
                <Menu className="h-4 w-4 text-[#352B3D] transition-transform duration-[500ms]" strokeWidth={2} />
                <span className="transition-colors duration-[500ms]">{menuLabel}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Navigation Drawer — available on Mobile, Tablet & PC with unhurried editorial letter transitions */}
      {menuOpen && (
        <div className="max-h-[calc(100svh-68px)] overflow-y-auto border-t border-[#EDD3C7] bg-[#FFF9F6] shadow-xl shadow-[#352B3D]/10">
          <div className="mx-auto max-w-[1320px] px-4 py-6 pb-[max(1.75rem,env(safe-area-inset-bottom))] sm:px-8 sm:py-7 lg:px-8 xl:px-12">
            <nav className="flex flex-col space-y-1 lg:max-w-md" aria-label="Menu navigation">
              {navItems.map((item) => {
                const isActive = route === item.path;
                return (
                  <a
                    key={item.path}
                    href={item.path}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => handleLink(e, item.path)}
                    className={`flex min-h-[48px] items-center font-serif text-[25px] min-[375px]:text-[28px] transition-[color,transform,letter-spacing] duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] focus:outline-none focus-visible:outline-2 focus-visible:outline-[#FF765F] ${
                      isActive
                        ? 'translate-x-1.5 italic text-[#FF765F]'
                        : 'text-[#352B3D] [@media(hover:hover)]:hover:translate-x-2 [@media(hover:hover)]:hover:tracking-[0.015em] [@media(hover:hover)]:hover:text-[#FF765F]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <div className="mt-6 border-t border-[#EDD3C7] pt-6 lg:max-w-md">
              <button
                type="button"
                onClick={(e) => {
                  e.currentTarget.blur();
                  setMenuOpen(false);
                  openInquiry();
                }}
                className="btn-sunrise w-full rounded-full py-4 text-[13px] font-semibold tracking-[0.08em]"
              >
                {UI_COPY.nav.inquire[locale]}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );

  return typeof document !== 'undefined' ? createPortal(headerNode, document.body) : headerNode;
};
