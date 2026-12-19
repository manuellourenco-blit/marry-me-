import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { UI_COPY } from '../data/content';
import { InquiryForm } from './InquiryForm';

export const InquiryModal: React.FC = () => {
  const { locale, inquiryOpen, inquiryPrefill, closeInquiry } = useApp();

  useEffect(() => {
    if (!inquiryOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeInquiry();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [inquiryOpen, closeInquiry]);

  if (!inquiryOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#352B3D]/55 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeInquiry();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-[680px] overflow-y-auto rounded-3xl border border-[#EDD3C7] bg-[#FFF9F6] p-6 shadow-2xl sm:p-10">
        <div className="mb-7 flex items-start justify-between gap-4">
          <div>
            <h2
              id="inquiry-modal-title"
              className="font-serif text-[30px] leading-[1.12] text-[#352B3D] sm:text-[36px]"
            >
              {UI_COPY.inquiry.modalTitle[locale]}
            </h2>
            <p className="mt-2 text-[14px] text-[#8E6478]">
              {UI_COPY.inquiry.modalSubtitle[locale]}
            </p>
          </div>
          <button
            type="button"
            onClick={closeInquiry}
            aria-label={
              locale === 'pt'
                ? 'Fechar formulário'
                : locale === 'es'
                ? 'Cerrar formulario'
                : 'Close enquiry form'
            }
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#8E6478] transition-colors hover:bg-[#F8D5C3]/55 hover:text-[#352B3D]"
          >
            <X className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>

        <InquiryForm prefill={inquiryPrefill} compact />
      </div>
    </div>,
    document.body
  );
};
