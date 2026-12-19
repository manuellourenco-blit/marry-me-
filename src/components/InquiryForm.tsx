import React, { useState, useEffect } from 'react';
import { Check, ArrowRight, ArrowLeft } from 'lucide-react';
import { useApp, InquiryPrefill, SavedInquiry } from '../context/AppContext';
import { ADD_ONS, PACKAGES, UI_COPY } from '../data/content';

interface InquiryFormProps {
  prefill?: InquiryPrefill;
  selectedAddOns?: string[];
  onComplete?: (saved: SavedInquiry) => void;
  compact?: boolean;
}

export const InquiryForm: React.FC<InquiryFormProps> = ({
  prefill,
  selectedAddOns: externalAddOns,
  onComplete,
  compact = false,
}) => {
  const { locale, addSavedInquiry } = useApp();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [date, setDate] = useState('');
  const [flexible, setFlexible] = useState(true);
  const [timeOfDay, setTimeOfDay] = useState('sunset');

  const [destination, setDestination] = useState(prefill?.destination || 'lisboa');
  const [style, setStyle] = useState(prefill?.style || 'rooftop');
  const [packageId, setPackageId] = useState(prefill?.packageId || 'luxury');
  const [addOns, setAddOns] = useState<string[]>(externalAddOns || []);

  const [name, setName] = useState('');
  const [partnerName, setPartnerName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [notes, setNotes] = useState(
    prefill?.venueName
      ? locale === 'pt'
        ? `Interesse no local: ${prefill.venueName}`
        : locale === 'es'
        ? `Interés en el lugar: ${prefill.venueName}`
        : `Interested in location: ${prefill.venueName}`
      : ''
  );

  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SavedInquiry | null>(null);

  useEffect(() => {
    if (prefill?.packageId) setPackageId(prefill.packageId);
    if (prefill?.destination) setDestination(prefill.destination);
    if (prefill?.style) setStyle(prefill.style);
    if (prefill?.venueName) {
      setNotes(
        locale === 'pt'
          ? `Interesse no local: ${prefill.venueName}`
          : locale === 'es'
          ? `Interés en el lugar: ${prefill.venueName}`
          : `Interested in location: ${prefill.venueName}`
      );
    }
  }, [prefill, locale]);

  useEffect(() => {
    if (externalAddOns) setAddOns(externalAddOns);
  }, [externalAddOns]);

  const toggleAddOn = (id: string) => {
    setAddOns((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleNext = () => {
    setError(null);
    if (step === 1 && !date && !flexible) {
      setError(
        locale === 'pt'
          ? 'Indique uma data prevista ou marque que tem datas flexíveis.'
          : locale === 'es'
          ? 'Indica una fecha aproximada o marca que tienes fechas flexibles.'
          : 'Please choose an approximate date or mark your dates as flexible.'
      );
      return;
    }
    if (step === 1) setStep(2);
    else if (step === 2) setStep(3);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!name.trim()) {
      setError(
        locale === 'pt'
          ? 'Informe seu nome.'
          : locale === 'es'
          ? 'Introduce tu nombre.'
          : 'Please enter your name.'
      );
      return;
    }
    if (!emailValid) {
      setError(
        locale === 'pt'
          ? 'Informe um e-mail válido.'
          : locale === 'es'
          ? 'Introduce un correo electrónico válido.'
          : 'Please enter a valid email address.'
      );
      return;
    }
    if (!whatsapp.trim() || whatsapp.trim().length < 7) {
      setError(
        locale === 'pt'
          ? 'Informe um número de WhatsApp ou telefone com código do país.'
          : locale === 'es'
          ? 'Indica un número de WhatsApp o teléfono con prefijo internacional.'
          : 'Please provide a WhatsApp or phone number with country code.'
      );
      return;
    }

    const saved = addSavedInquiry({
      date:
        date ||
        (locale === 'pt' ? 'A definir' : locale === 'es' ? 'Flexible' : 'Flexible'),
      flexible,
      timeOfDay,
      destination,
      style,
      packageId,
      addOns,
      name: name.trim(),
      partnerName: partnerName.trim(),
      email: email.trim(),
      whatsapp: whatsapp.trim(),
      notes: notes.trim(),
    });

    setSubmitted(saved);
    onComplete?.(saved);
  };

  const resetForm = () => {
    setSubmitted(null);
    setStep(1);
    setError(null);
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-[#EDD3C7] bg-[#FFFFFF] p-7 shadow-sm sm:p-10">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FF765F] text-[#352B3D]">
          <Check className="h-5 w-5" strokeWidth={2} />
        </div>
        <h3 className="mt-6 font-serif text-[32px] leading-[1.15] text-[#352B3D]">
          {UI_COPY.inquiry.successTitle[locale]}
        </h3>
        <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-[#8E6478]">
          {UI_COPY.inquiry.successText[locale]}
        </p>
        <div className="mt-6 border-t border-[#EDD3C7] pt-5 text-[13px] text-[#8E6478] tabular-nums">
          <span>{UI_COPY.inquiry.referenceLabel[locale]}</span>
          <span aria-hidden="true" className="mx-2">·</span>
          <span className="font-semibold text-[#352B3D]">{submitted.id}</span>
          <span aria-hidden="true" className="mx-2">·</span>
          <span>{submitted.email}</span>
        </div>
        <button
          type="button"
          onClick={resetForm}
          className="mt-7 rounded-full border border-[#352B3D]/25 px-6 py-2.5 text-[13px] font-medium text-[#352B3D] transition-colors hover:border-[#FF765F] hover:text-[#8E6478]"
        >
          {UI_COPY.inquiry.newInquiry[locale]}
        </button>
      </div>
    );
  }

  const timeOptions = [
    {
      id: 'sunrise',
      label:
        locale === 'pt' ? 'Nascer do sol' : locale === 'es' ? 'Amanecer' : 'Sunrise',
    },
    { id: 'sunset', label: 'Golden hour' },
    {
      id: 'evening',
      label:
        locale === 'pt'
          ? 'Noite com velas'
          : locale === 'es'
          ? 'Noche con velas'
          : 'Candlelit evening',
    },
  ];

  const destinationOptions = [
    { id: 'lisboa', label: locale === 'en' ? 'Lisbon' : 'Lisboa' },
    { id: 'sintra', label: 'Sintra' },
    { id: 'cascais', label: 'Cascais' },
    {
      id: 'indeciso',
      label:
        locale === 'pt' ? 'A decidir' : locale === 'es' ? 'Por decidir' : 'Undecided',
    },
  ];

  const styleOptions = [
    {
      id: 'palacio',
      label:
        locale === 'pt' ? 'Palácio' : locale === 'es' ? 'Palacio' : 'Palace',
    },
    { id: 'rooftop', label: locale === 'es' ? 'Terraza' : 'Rooftop' },
    {
      id: 'praia',
      label:
        locale === 'pt'
          ? 'Costa / Iate'
          : locale === 'es'
          ? 'Costa / Yate'
          : 'Coast / Yacht',
    },
    {
      id: 'jantar',
      label:
        locale === 'pt'
          ? 'Jantar / Picnic'
          : locale === 'es'
          ? 'Cena / Pícnic'
          : 'Dinner / Picnic',
    },
  ];

  return (
    <form
      onSubmit={handleSubmit}
      className={compact ? '' : 'rounded-3xl border border-[#EDD3C7] bg-[#FFFFFF] p-6 shadow-sm sm:p-10'}
      noValidate
    >
      <div className="mb-8 flex items-center gap-5 border-b border-[#EDD3C7] pb-4 overflow-x-auto">
        {([1, 2, 3] as const).map((s) => {
          const isCurrent = step === s;
          const isDone = step > s;
          return (
            <button
              key={s}
              type="button"
              onClick={() => {
                if (s < step) setStep(s);
              }}
              className={`flex min-h-[36px] items-center gap-2 text-[13px] whitespace-nowrap transition-colors ${
                isCurrent
                  ? 'font-semibold text-[#352B3D]'
                  : isDone
                  ? 'text-[#8E6478]'
                  : 'text-[#8E6478]/50 cursor-default'
              }`}
            >
              <span className={`tabular-nums ${isCurrent ? 'text-[#FF765F]' : 'text-[#E8A8A0]'}`}>
                0{s}.
              </span>
              <span>{UI_COPY.inquiry.stepLabels[s - 1][locale]}</span>
            </button>
          );
        })}
      </div>

      {error && (
        <div
          role="alert"
          className="mb-6 rounded-2xl border border-[#FF765F]/45 bg-[#F8D5C3]/45 px-4 py-3 text-[13px] text-[#352B3D]"
        >
          {error}
        </div>
      )}

      {step === 1 && (
        <div className="space-y-6">
          <div>
            <label htmlFor="inquiry-date" className="block text-[13px] font-medium text-[#352B3D]">
              {locale === 'pt'
                ? 'Data desejada'
                : locale === 'es'
                ? 'Fecha deseada'
                : 'Preferred date'}
            </label>
            <input
              id="inquiry-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-2 min-h-[48px] w-full rounded-xl border border-[#E8A8A0]/60 bg-[#FFF9F6] px-4 py-3 text-[15px] text-[#352B3D] tabular-nums transition-colors focus:border-[#FF765F]"
            />
            <label className="mt-3 flex min-h-[40px] cursor-pointer items-center gap-2.5 text-[14px] text-[#8E6478]">
              <input
                type="checkbox"
                checked={flexible}
                onChange={(e) => setFlexible(e.target.checked)}
                className="h-4 w-4 accent-[#FF765F]"
              />
              <span>
                {locale === 'pt'
                  ? 'Tenho flexibilidade de 1 a 3 dias na viagem'
                  : locale === 'es'
                  ? 'Tengo flexibilidad de 1 a 3 días durante el viaje'
                  : 'I have 1–3 days of flexibility during our trip'}
              </span>
            </label>
          </div>

          <div>
            <p className="text-[13px] font-medium text-[#352B3D]">
              {locale === 'pt'
                ? 'Luz / período preferido'
                : locale === 'es'
                ? 'Luz / horario preferido'
                : 'Preferred light window'}
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {timeOptions.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setTimeOfDay(option.id)}
                  className={`min-h-[46px] rounded-full border px-4 py-2.5 text-[14px] whitespace-nowrap transition-colors ${
                    timeOfDay === option.id
                      ? 'border-[#352B3D] bg-[#352B3D] font-medium text-[#FFF9F6]'
                      : 'border-[#E8A8A0]/60 bg-[#FFF9F6] text-[#352B3D] hover:border-[#FF765F]'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-end pt-3">
            <button
              type="button"
              onClick={handleNext}
              className="btn-sunrise inline-flex min-h-[48px] items-center gap-2 rounded-full px-7 py-3 text-[13px] font-semibold tracking-[0.05em]"
            >
              <span>{UI_COPY.inquiry.next[locale]}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <div>
            <p className="text-[13px] font-medium text-[#352B3D]">
              {locale === 'pt'
                ? 'Destino em Portugal'
                : locale === 'es'
                ? 'Destino en Portugal'
                : 'Destination in Portugal'}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {destinationOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDestination(opt.id)}
                  className={`min-h-[46px] rounded-full border px-4 py-2.5 text-[14px] whitespace-nowrap transition-colors ${
                    destination === opt.id
                      ? 'border-[#352B3D] bg-[#352B3D] font-medium text-[#FFF9F6]'
                      : 'border-[#E8A8A0]/60 bg-[#FFF9F6] text-[#352B3D] hover:border-[#FF765F]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[13px] font-medium text-[#352B3D]">
              {locale === 'pt'
                ? 'Estilo de cenário'
                : locale === 'es'
                ? 'Estilo de escenario'
                : 'Setting aesthetic'}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {styleOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setStyle(opt.id)}
                  className={`min-h-[46px] rounded-full border px-4 py-2.5 text-[14px] whitespace-nowrap transition-colors ${
                    style === opt.id
                      ? 'border-[#352B3D] bg-[#352B3D] font-medium text-[#FFF9F6]'
                      : 'border-[#E8A8A0]/60 bg-[#FFF9F6] text-[#352B3D] hover:border-[#FF765F]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[13px] font-medium text-[#352B3D]">
              {locale === 'pt'
                ? 'Coleção de interesse'
                : locale === 'es'
                ? 'Colección de interés'
                : 'Collection of interest'}
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {PACKAGES.map((pkg) => (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setPackageId(pkg.id)}
                  className={`min-h-[54px] rounded-2xl border px-4 py-3 text-left transition-colors ${
                    packageId === pkg.id
                      ? 'border-[#FF765F] bg-[#F8D5C3]/45'
                      : 'border-[#E8A8A0]/55 bg-[#FFF9F6] hover:border-[#FF765F]'
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-serif text-[19px] text-[#352B3D]">{pkg.name[locale]}</span>
                    <span className="text-[13px] font-medium text-[#8E6478] tabular-nums">{pkg.priceFrom}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-3">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex min-h-[44px] items-center gap-2 py-2 text-[14px] text-[#8E6478] transition-colors hover:text-[#352B3D]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
              <span>{UI_COPY.inquiry.back[locale]}</span>
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="btn-sunrise inline-flex min-h-[48px] items-center gap-2 rounded-full px-7 py-3 text-[13px] font-semibold tracking-[0.05em]"
            >
              <span>{UI_COPY.inquiry.next[locale]}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-5">
          <div>
            <p className="text-[13px] font-medium text-[#352B3D]">
              {locale === 'pt'
                ? 'Opcionais desejados'
                : locale === 'es'
                ? 'Detalles opcionales'
                : 'Optional touches'}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {ADD_ONS.map((addon) => {
                const active = addOns.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddOn(addon.id)}
                    className={`min-h-[38px] rounded-full border px-3.5 py-1.5 text-[12px] transition-colors ${
                      active
                        ? 'border-[#352B3D] bg-[#352B3D] font-medium text-[#FFF9F6]'
                        : 'border-[#E8A8A0]/60 bg-[#FFF9F6] text-[#8E6478] hover:border-[#FF765F] hover:text-[#352B3D]'
                    }`}
                  >
                    {addon.name[locale]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="inq-name" className="block text-[13px] font-medium text-[#352B3D]">
                {locale === 'pt'
                  ? 'Seu nome *'
                  : locale === 'es'
                  ? 'Tu nombre *'
                  : 'Your name *'}
              </label>
              <input
                id="inq-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={
                  locale === 'pt'
                    ? 'Ex: Henrique Costa'
                    : locale === 'es'
                    ? 'Ej.: Mateo Silva'
                    : 'e.g. Thomas Miller'
                }
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#E8A8A0]/60 bg-[#FFF9F6] px-4 py-2.5 text-[14px] text-[#352B3D] focus:border-[#FF765F]"
              />
            </div>
            <div>
              <label htmlFor="inq-partner" className="block text-[13px] font-medium text-[#352B3D]">
                {locale === 'pt'
                  ? 'Nome do seu par'
                  : locale === 'es'
                  ? 'Nombre de tu pareja'
                  : 'Partner’s name'}
              </label>
              <input
                id="inq-partner"
                type="text"
                value={partnerName}
                onChange={(e) => setPartnerName(e.target.value)}
                placeholder={
                  locale === 'pt'
                    ? 'Ex: Sofia'
                    : locale === 'es'
                    ? 'Ej.: Lucía'
                    : 'e.g. Claire'
                }
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#E8A8A0]/60 bg-[#FFF9F6] px-4 py-2.5 text-[14px] text-[#352B3D] focus:border-[#FF765F]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="inq-email" className="block text-[13px] font-medium text-[#352B3D]">
                Email *
              </label>
              <input
                id="inq-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#E8A8A0]/60 bg-[#FFF9F6] px-4 py-2.5 text-[14px] text-[#352B3D] focus:border-[#FF765F]"
              />
            </div>
            <div>
              <label htmlFor="inq-whatsapp" className="block text-[13px] font-medium text-[#352B3D]">
                WhatsApp *
              </label>
              <input
                id="inq-whatsapp"
                type="tel"
                required
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="+44 7700 900000"
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#E8A8A0]/60 bg-[#FFF9F6] px-4 py-2.5 text-[14px] text-[#352B3D] tabular-nums focus:border-[#FF765F]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="inq-notes" className="block text-[13px] font-medium text-[#352B3D]">
              {locale === 'pt'
                ? 'Conte um pouco sobre a surpresa'
                : locale === 'es'
                ? 'Cuéntanos vuestra idea'
                : 'Tell us your vision'}
            </label>
            <textarea
              id="inq-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={
                locale === 'pt'
                  ? 'Preferências de flores, música especial ou horários da viagem...'
                  : locale === 'es'
                  ? 'Preferencias florales, canción especial o fechas del viaje...'
                  : 'Floral palette preferences, special song, or travel schedule details...'
              }
              className="mt-1.5 w-full rounded-xl border border-[#E8A8A0]/60 bg-[#FFF9F6] px-4 py-2.5 text-[14px] text-[#352B3D] focus:border-[#FF765F]"
            />
          </div>

          <div className="flex items-center justify-between pt-3">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex min-h-[44px] items-center gap-2 py-2 text-[14px] text-[#8E6478] transition-colors hover:text-[#352B3D]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
              <span>{UI_COPY.inquiry.back[locale]}</span>
            </button>
            <button
              type="submit"
              className="btn-sunrise min-h-[48px] rounded-full px-7 py-3 text-[13px] font-semibold tracking-[0.05em]"
            >
              {UI_COPY.inquiry.submit[locale]}
            </button>
          </div>
        </div>
      )}
    </form>
  );
};
