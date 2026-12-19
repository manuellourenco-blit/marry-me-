import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Minus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BRAND_CONTACT } from '../data/content';

const STORAGE_WA_MINIMIZED_KEY = 'marryme_wa_minimized';

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.77.46 3.5 1.34 5.02L2 22l5.1-1.34a9.98 9.98 0 0 0 4.94 1.31h.01c5.52 0 10.02-4.49 10.02-10.02C22.07 6.49 17.56 2 12.04 2Zm5.84 14.12c-.25.7-1.45 1.34-2 1.42-.51.07-1.16.1-1.87-.12-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.3-5.07-4.5-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.04-2.48.27-.3.6-.37.8-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.84 2.07.92 2.22.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.32.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.07.12.07.72-.18 1.42Z" />
  </svg>
);

export const WhatsAppButton: React.FC = () => {
  const { locale, inquiryOpen } = useApp();
  const [minimized, setMinimized] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(STORAGE_WA_MINIMIZED_KEY) === '1';
    } catch {
      return false;
    }
  });

  if (inquiryOpen || typeof document === 'undefined') return null;

  const setMinimizedPersisted = (next: boolean) => {
    setMinimized(next);
    try {
      window.localStorage.setItem(STORAGE_WA_MINIMIZED_KEY, next ? '1' : '0');
    } catch {
      // ignore storage errors
    }
  };

  const chatLabel =
    locale === 'pt'
      ? 'Falar pelo WhatsApp'
      : locale === 'es'
      ? 'Escribir por WhatsApp'
      : 'Chat on WhatsApp';

  const minimizeLabel =
    locale === 'pt'
      ? 'Minimizar WhatsApp'
      : locale === 'es'
      ? 'Minimizar WhatsApp'
      : 'Minimize WhatsApp';

  const expandLabel =
    locale === 'pt'
      ? 'Expandir WhatsApp'
      : locale === 'es'
      ? 'Expandir WhatsApp'
      : 'Expand WhatsApp';

  return createPortal(
    <div
      className="fixed bottom-[max(0.875rem,env(safe-area-inset-bottom))] right-[max(0.875rem,env(safe-area-inset-right))] z-[120] sm:bottom-[max(1.5rem,env(safe-area-inset-bottom))] sm:right-[max(1.5rem,env(safe-area-inset-right))]"
    >
      {minimized ? (
        <button
          type="button"
          onClick={() => setMinimizedPersisted(false)}
          aria-label={expandLabel}
          title={expandLabel}
          aria-expanded={false}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E8A8A0]/75 bg-[#352B3D] text-[#FF765F] shadow-lg shadow-[#352B3D]/25 transition-colors duration-300 focus:outline-none focus-visible:outline-2 focus-visible:outline-[#FF765F] [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-[#FF765F] sm:h-12 sm:w-12"
        >
          <WhatsAppIcon className="h-5 w-5" />
        </button>
      ) : (
        <div className="inline-flex items-center overflow-hidden rounded-full border border-[#E8A8A0]/75 bg-[#352B3D] text-[#FFF9F6] shadow-lg shadow-[#352B3D]/25 transition-colors duration-300 [@media(hover:hover)]:hover:border-[#FF765F]">
          <a
            href={BRAND_CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={chatLabel}
            className="inline-flex min-h-[44px] items-center gap-2 pl-3.5 pr-3 py-2 text-[12px] font-medium text-[#FFF9F6] transition-colors duration-300 focus:outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#FF765F] [@media(hover:hover)]:hover:bg-[#FFF9F6]/8 sm:min-h-[46px] sm:pl-4 sm:pr-3.5 sm:py-2.5 sm:text-[13px]"
          >
            <WhatsAppIcon className="h-[18px] w-[18px] shrink-0 text-[#FF765F]" />
            <span className="whitespace-nowrap">WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMinimizedPersisted(true)}
            aria-label={minimizeLabel}
            title={minimizeLabel}
            aria-expanded={true}
            className="inline-flex min-h-[44px] w-9 items-center justify-center border-l border-[#FFF9F6]/15 text-[#F8D5C3]/85 transition-colors duration-300 focus:outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#FF765F] [@media(hover:hover)]:hover:bg-[#FFF9F6]/10 [@media(hover:hover)]:hover:text-[#FFAE91] sm:min-h-[46px] sm:w-10"
          >
            <Minus className="h-3.5 w-3.5" strokeWidth={2.2} />
          </button>
        </div>
      )}
    </div>,
    document.body
  );
};
