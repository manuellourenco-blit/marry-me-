import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { useApp, Locale } from '../context/AppContext';

const LANGUAGES: { code: Locale; short: string; label: string }[] = [
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'pt', short: 'PT', label: 'Português' },
  { code: 'es', short: 'ES', label: 'Español' },
];

/**
 * Editorial language selector:
 * - Desktop (lg+): discreet inline EN / PT / ES with a fine coral underline on the active code.
 * - Mobile (< lg): compact dropdown showing only the active language code next to the menu button.
 */
export const LanguageSelector: React.FC = () => {
  const { locale, setLocale } = useApp();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const active = LANGUAGES.find((lang) => lang.code === locale) ?? LANGUAGES[0];

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const handleSelect = (code: Locale) => {
    setLocale(code);
    setOpen(false);
  };

  return (
    <>
      {/* Desktop — refined inline editorial EN / PT / ES */}
      <div
        className="hidden lg:flex items-center gap-2 text-[11px] tracking-[0.14em] text-[#8E6478]"
        role="group"
        aria-label="Language selector"
      >
        {LANGUAGES.map((lang, idx) => {
          const isActive = lang.code === locale;
          return (
            <React.Fragment key={lang.code}>
              {idx > 0 && (
                <span aria-hidden="true" className="select-none text-[#E8A8A0]/80">
                  /
                </span>
              )}
              <button
                type="button"
                onClick={() => handleSelect(lang.code)}
                aria-pressed={isActive}
                aria-label={lang.label}
                className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] focus:outline-none focus-visible:outline-2 focus-visible:outline-[#FF765F] ${
                  isActive
                    ? 'font-semibold text-[#352B3D] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#FF765F]'
                    : 'font-normal text-[#8E6478] [@media(hover:hover)]:hover:text-[#352B3D]'
                }`}
              >
                {lang.short}
              </button>
            </React.Fragment>
          );
        })}
      </div>

      {/* Mobile & Tablet — compact active-language dropdown */}
      <div ref={dropdownRef} className="relative flex lg:hidden items-center">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-label={`Language: ${active.label}`}
          className="inline-flex min-h-[38px] items-center gap-1 rounded-full border border-[#EDD3C7] bg-[#FFF9F6] px-2.5 min-[375px]:px-3 py-1.5 text-[11px] font-semibold tracking-[0.12em] min-[375px]:tracking-[0.14em] text-[#352B3D] transition-colors duration-300 focus:outline-none focus-visible:outline-2 focus-visible:outline-[#FF765F] [@media(hover:hover)]:hover:border-[#E8A8A0]"
        >
          <span>{active.short}</span>
          <ChevronDown
            className={`h-3 w-3 text-[#8E6478] transition-transform duration-300 ${
              open ? 'rotate-180' : ''
            }`}
            strokeWidth={1.75}
          />
        </button>

        {open && (
          <ul
            role="listbox"
            aria-label="Choose language"
            className="absolute right-0 top-[calc(100%+8px)] z-[110] min-w-[148px] overflow-hidden rounded-2xl border border-[#EDD3C7] bg-[#FFF9F6] py-1.5 shadow-lg shadow-[#352B3D]/12"
          >
            {LANGUAGES.map((lang) => {
              const isActive = lang.code === locale;
              return (
                <li key={lang.code} role="option" aria-selected={isActive}>
                  <button
                    type="button"
                    onClick={() => handleSelect(lang.code)}
                    className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-[12px] transition-colors duration-200 ${
                      isActive
                        ? 'bg-[#F8D5C3]/35 font-semibold text-[#352B3D]'
                        : 'text-[#8E6478] [@media(hover:hover)]:hover:bg-[#F8D5C3]/20 [@media(hover:hover)]:hover:text-[#352B3D]'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span className="w-5 text-[11px] tracking-[0.12em]">{lang.short}</span>
                      <span className="font-normal">{lang.label}</span>
                    </span>
                    {isActive && <Check className="h-3.5 w-3.5 text-[#FF765F]" strokeWidth={2.2} />}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </>
  );
};
