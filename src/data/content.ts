import { MediaAssetKey } from './assets';

export interface BilingualText {
  pt: string;
  en: string;
  es: string;
}

export interface PackageTier {
  id: string;
  index: string;
  name: BilingualText;
  subtitle: BilingualText;
  priceFrom: string;
  priceNote: BilingualText;
  bestFor: BilingualText;
  featured?: boolean;
  exclusive?: boolean;
  includes: BilingualText[];
  image: MediaAssetKey;
  imageAlt: BilingualText;
  compare: {
    duration: BilingualText;
    privacy: BilingualText;
    florals: BilingualText;
    photography: BilingualText;
    video: BilingualText;
    music: BilingualText;
    planB: BilingualText;
  };
}

export interface AddOnItem {
  id: string;
  name: BilingualText;
  price: string;
  description: BilingualText;
  note: BilingualText;
}

export type RegionKey = 'lisboa' | 'cascais' | 'sintra';

export interface VenueLocation {
  id: string;
  region: RegionKey;
  name: BilingualText;
  category: BilingualText;
  privacyLevel: BilingualText;
  bestSeason: BilingualText;
  idealTime: BilingualText;
  permitNote: BilingualText;
  rainPlan: BilingualText;
  description: BilingualText;
  image: MediaAssetKey;
  imagePosition?: string;
}

export type StoryStyle = 'palacio' | 'rooftop' | 'praia' | 'jantar';

export interface RealStory {
  id: string;
  couple: BilingualText;
  origin: BilingualText;
  venue: BilingualText;
  city: string;
  style: StoryStyle;
  styleLabel: BilingualText;
  date: BilingualText;
  quote: BilingualText;
  narrative: BilingualText;
  details: BilingualText;
  image: MediaAssetKey;
  imagePosition?: string;
}

export interface BlogArticle {
  slug: string;
  category: BilingualText;
  date: BilingualText;
  readTime: BilingualText;
  title: BilingualText;
  excerpt: BilingualText;
  image: MediaAssetKey;
  imagePosition?: string;
  body: {
    pt: string[];
    en: string[];
    es: string[];
  };
}

export interface FaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

export interface ReviewItem {
  id: string;
  label: BilingualText;
  highlight: BilingualText;
  text: BilingualText;
  sourceLabel: BilingualText;
}

export const BRAND_CONTACT = {
  whatsappNumber: '351931818046',
  whatsappDisplay: '+351 931 818 046',
  whatsappUrl:
    'https://api.whatsapp.com/send/?phone=351931818046&text&type=phone_number&app_absent=0',
  email: 'info@marryme.com.pt',
  instagramHandle: '@proposalsbymarryme',
  instagramUrl: 'https://www.instagram.com/proposalsbymarryme',
  tiktokUrl: 'https://www.tiktok.com/@proposalsbymarryme',
  pinterestUrl: 'https://pt.pinterest.com/marrymeportugal/',
  reviewsUrl: 'https://marryme.com.pt/#reviews',
  address: 'R. Mouzinho da Silveira 32, 1250-167 Lisboa, Portugal',
};

/** Optional official MP4 hero reel URL provided directly by the brand owner. */
export const HERO_VIDEO_URL: string | null = null;

export const HERO_SLIDES: {
  image: MediaAssetKey;
  label: BilingualText;
  position: string;
}[] = [
  {
    image: 'sunriseHero',
    label: {
      en: 'Lisbon Skyline · Mediterranean Sunrise',
      pt: 'Lisboa · Nascer do Sol Mediterrâneo',
      es: 'Lisboa · Amanecer Mediterráneo',
    },
    position: 'object-[50%_38%]',
  },
  {
    image: 'sunriseFloral',
    label: {
      en: 'Coastal Stone Terrace · Dawn Florals',
      pt: 'Terraço Costeiro · Flores da Alvorada',
      es: 'Terraza Costera · Flores del Alba',
    },
    position: 'object-[55%_32%]',
  },
  {
    image: 'monserrateSintra',
    label: {
      en: 'Monserrate Palace · Sintra',
      pt: 'Palácio de Monserrate · Sintra',
      es: 'Palacio de Monserrate · Sintra',
    },
    position: 'object-center',
  },
  {
    image: 'yachtLisbon',
    label: {
      en: 'Private Yacht · Tagus River',
      pt: 'Iate Privado · Rio Tejo',
      es: 'Yate Privado · Río Tajo',
    },
    position: 'object-center',
  },
];

export const UI_COPY = {
  nav: {
    packages: { pt: 'Coleções', en: 'Collections', es: 'Colecciones' },
    locations: { pt: 'Locais', en: 'Locations', es: 'Lugares' },
    stories: { pt: 'Galeria', en: 'Gallery', es: 'Galería' },
    about: { pt: 'Sobre', en: 'About', es: 'Nosotros' },
    blog: { pt: 'Diário', en: 'Journal', es: 'Diario' },
    inquire: { pt: 'Planejar Pedido', en: 'Plan Your Proposal', es: 'Planear Pedida' },
  },
  footer: {
    tagline: {
      pt: 'Planejamento editorial e exclusivo de pedidos de casamento em Portugal.',
      en: 'Bespoke marriage proposals, thoughtfully designed and beautifully executed across Portugal.',
      es: 'Pedidas de matrimonio a medida, diseñadas con estética editorial en Portugal.',
    },
    exploreTitle: { pt: 'Navegação', en: 'Navigation', es: 'Navegación' },
    contactTitle: { pt: 'Estúdio em Lisboa', en: 'Lisbon Studio', es: 'Estudio en Lisboa' },
    rights: {
      pt: 'Todos os direitos reservados.',
      en: 'All rights reserved.',
      es: 'Todos los derechos reservados.',
    },
    hours: {
      pt: 'Atendimento sob consulta · Segunda a Domingo',
      en: 'By appointment · Monday to Sunday',
      es: 'Con cita previa · Lunes a Domingo',
    },
  },
  home: {
    heroHeadline: {
      en: 'Every Love Story Deserves a Magical Beginning.',
      pt: 'Toda História de Amor Merece um Começo Mágico.',
      es: 'Toda Historia de Amor Merece un Comienzo Mágico.',
    },
    heroLead: {
      en: 'Creating extraordinary marriage proposals in Portugal, inspired by your love story.',
      pt: 'Criamos pedidos de casamento extraordinários em Portugal, inspirados na sua história de amor.',
      es: 'Creamos pedidas de matrimonio extraordinarias en Portugal, inspiradas en vuestra historia de amor.',
    },
    heroPrimaryCta: {
      en: 'CREATE YOUR MOMENT',
      pt: 'CRIAR O SEU MOMENTO',
      es: 'CREAR TU MOMENTO',
    },
    heroSecondaryCta: {
      en: 'DISCOVER OUR EXPERIENCES',
      pt: 'DESCOBRIR EXPERIÊNCIAS',
      es: 'DESCUBRIR EXPERIENCIAS',
    },
    proofStrip: [
      {
        value: '5.0 / 5',
        label: { en: 'Google Reviews', pt: 'Avaliação no Google', es: 'Reseñas en Google' },
      },
      {
        value: '4',
        label: {
          en: 'Signature collections',
          pt: 'Coleções exclusivas',
          es: 'Colecciones exclusivas',
        },
      },
      {
        value: '8',
        label: {
          en: 'Curated destinations',
          pt: 'Cenários selecionados',
          es: 'Escenarios seleccionados',
        },
      },
    ],
    aboutKicker: { en: 'About Marry Me', pt: 'Sobre a Marry Me', es: 'Sobre Marry Me' },
    aboutHeadline: {
      en: 'More Than a Proposal. A Memory for a Lifetime.',
      pt: 'Mais do Que um Pedido. Uma Memória Para a Vida.',
      es: 'Más Que una Pedida. Un Recuerdo Para Toda la Vida.',
    },
    aboutText: {
      en: 'Founded in Lisbon by Anastasiia Myshko, Marry Me pairs intimate local knowledge with editorial event design. From negotiating official palace permits in Sintra to orchestrating a seamless surprise on the Tagus River, every timeline is crafted around your story.',
      pt: 'Fundada em Lisboa por Anastasiia Myshko, a Marry Me une conhecimento local profundo à direção criativa editorial. Da gestão de licenças oficiais em palácios de Sintra à surpresa discreta no Tejo, cada detalhe nasce da história do casal.',
      es: 'Fundada en Lisboa por Anastasiia Myshko, Marry Me combina conocimiento local íntimo con diseño editorial de eventos. Desde permisos oficiales en palacios de Sintra hasta sorpresas privadas en el río Tajo, cada detalle nace de vuestra historia.',
    },
    aboutCta: { en: 'Meet the studio', pt: 'Conhecer o estúdio', es: 'Conocer el estudio' },
    packagesKicker: {
      en: 'Exclusive Collections',
      pt: 'Coleções Exclusivas',
      es: 'Colecciones Exclusivas',
    },
    packagesTitle: {
      en: 'Thoughtful starting points, tailored exclusively to you.',
      pt: 'Coleções transparentes, ajustadas ao estilo do seu pedido.',
      es: 'Colecciones transparentes, adaptadas exclusivamente a vosotros.',
    },
    viewAllPackages: {
      en: 'Compare all collections',
      pt: 'Comparar todas as coleções',
      es: 'Comparar todas las colecciones',
    },
    destinationsKicker: { en: 'Our Locations', pt: 'Nossos Locais', es: 'Nuestros Lugares' },
    destinationsTitle: {
      en: 'Eight iconic backdrops across Lisbon, Sintra, and the Atlantic.',
      pt: 'Oito cenários icônicos entre Lisboa, Sintra e o Atlântico.',
      es: 'Ocho escenarios icónicos entre Lisboa, Sintra y el Atlántico.',
    },
    viewAllLocations: {
      en: 'Explore all locations',
      pt: 'Explorar guia completo',
      es: 'Explorar guía completa',
    },
    howItWorksKicker: { en: 'How It Works', pt: 'Como Funciona', es: 'Cómo Funciona' },
    howItWorksTitle: {
      en: 'Seven calm steps from first enquiry to forever.',
      pt: 'Sete passos tranquilos do primeiro contato às memórias eternas.',
      es: 'Siete pasos tranquilos desde el primer contacto hasta para siempre.',
    },
    reviewsKicker: {
      en: 'Verified Google Reviews · 5.0 / 5',
      pt: 'Avaliações no Google · 5.0 / 5',
      es: 'Reseñas verificadas en Google · 5.0 / 5',
    },
    reviewsTitle: {
      en: 'What couples share after saying yes.',
      pt: 'O que casais destacam depois do sim.',
      es: 'Lo que comparten las parejas tras decir sí.',
    },
    reviewsLink: {
      en: 'Read verified reviews on marryme.com.pt',
      pt: 'Ver avaliações verificadas em marryme.com.pt',
      es: 'Ver reseñas verificadas en marryme.com.pt',
    },
    blogKicker: { en: 'Editorial Journal', pt: 'Diário Editorial', es: 'Diario Editorial' },
    blogTitle: {
      en: 'Guides to planning your proposal in Portugal.',
      pt: 'Guias práticos antes da viagem para Portugal.',
      es: 'Guías prácticas para planear vuestra pedida en Portugal.',
    },
    viewAllBlog: {
      en: 'Read all articles',
      pt: 'Ler todos os artigos',
      es: 'Leer todos los artículos',
    },
    ctaTitle: {
      en: "Let's Create Your Unforgettable Yes.",
      pt: 'Vamos Criar o Seu Sim Inesquecível.',
      es: 'Creemos Vuestro Sí Inolvidable.',
    },
    ctaLead: {
      en: "Tell us your vision. We'll take care of every detail.",
      pt: 'Conte sua visão. Nós cuidamos de cada detalhe.',
      es: 'Contadnos vuestra idea. Nos ocupamos de cada detalle.',
    },
  },
  howItWorksSteps: [
    {
      number: '01',
      title: {
        en: 'Submit your enquiry',
        pt: 'Envie sua solicitação',
        es: 'Envía tu consulta',
      },
      text: {
        en: 'Share your preferred dates, location style, and initial vision.',
        pt: 'Compartilhe suas datas previstas, estilo de cenário e ideia inicial.',
        es: 'Comparte tus fechas previstas, estilo de lugar e idea inicial.',
      },
    },
    {
      number: '02',
      title: {
        en: 'Receive personalised recommendations',
        pt: 'Receba recomendações sob medida',
        es: 'Recibe recomendaciones a medida',
      },
      text: {
        en: 'Within 24 hours we present tailored venues, décor options, and clear pricing.',
        pt: 'Em até 24 horas enviamos opções de locais, estética e valores claros.',
        es: 'En menos de 24 horas enviamos opciones de lugares, estilo y precios claros.',
      },
    },
    {
      number: '03',
      title: {
        en: 'Choose your location and experience',
        pt: 'Escolha o local e a coleção',
        es: 'Elige lugar y colección',
      },
      text: {
        en: 'Refine florals, timing, live music, or keepsake touches together.',
        pt: 'Personalize flores, horário, música ao vivo ou lembranças especiais.',
        es: 'Personaliza flores, horario, música en vivo o detalles especiales.',
      },
    },
    {
      number: '04',
      title: {
        en: 'Confirm your booking',
        pt: 'Confirme sua reserva',
        es: 'Confirma tu reserva',
      },
      text: {
        en: 'Secure the date with a 50% deposit via IBAN, Revolut, or PayPal.',
        pt: 'Garanta a data com sinal de 50% via IBAN, Revolut ou PayPal.',
        es: 'Asegura la fecha con un depósito del 50% vía IBAN, Revolut o PayPal.',
      },
    },
    {
      number: '05',
      title: {
        en: 'Receive your proposal plan',
        pt: 'Receba o roteiro secreto',
        es: 'Recibe el plan secreto',
      },
      text: {
        en: 'Exact map pins, timing cues, cover story, and weather Plan B one week prior.',
        pt: 'Mapa exato, código de horário, álibi natural e plano B uma semana antes.',
        es: 'Mapa exacto, horarios, coartada natural y Plan B de lluvia una semana antes.',
      },
    },
    {
      number: '06',
      title: {
        en: 'Enjoy your special moment',
        pt: 'Viva o momento com calma',
        es: 'Disfruta vuestro momento',
      },
      text: {
        en: 'Our discreet team prepares every candle and petal while you stay present.',
        pt: 'Nossa equipe prepara cada vela e pétala para que você apenas aproveite.',
        es: 'Nuestro equipo prepara cada vela y pétalo para que solo estéis presentes.',
      },
    },
    {
      number: '07',
      title: {
        en: 'Relive the memories',
        pt: 'Reviva em fotos e vídeo',
        es: 'Revive los recuerdos',
      },
      text: {
        en: 'Receive edited photographs and optional highlight film to treasure forever.',
        pt: 'Receba suas fotografias editadas e vídeo para guardar para sempre.',
        es: 'Recibe fotografías editadas y vídeo opcional para guardar para siempre.',
      },
    },
  ],
  packagesPage: {
    kicker: {
      en: 'Exclusive Collections',
      pt: 'Coleções Exclusivas',
      es: 'Colecciones Exclusivas',
    },
    title: {
      en: 'Transparent collections preserving the magic of every setting.',
      pt: 'Coleções desenhadas com transparência e rigor editorial.',
      es: 'Colecciones diseñadas con transparencia y rigor editorial.',
    },
    lead: {
      en: 'From intimate coastal setups to fully private palaces and custom one-of-a-kind productions. Official venue permit fees are quoted individually where applicable.',
      pt: 'De cenários intimistas à beira-mar a palácios totalmente privados e produções exclusivas sob medida. Taxas oficiais de licença são informadas com clareza.',
      es: 'Desde escenarios íntimos frente al mar hasta palacios totalmente privados y producciones únicas. Las tasas oficiales de permiso se detallan aparte cuando aplica.',
    },
    comparisonTitle: {
      en: 'Collection overview',
      pt: 'Comparativo direto',
      es: 'Resumen comparativo',
    },
    addonsTitle: {
      en: 'Optional finishing touches',
      pt: 'Experiências opcionais',
      es: 'Detalles opcionales',
    },
    addonsLead: {
      en: 'Personalise your proposal with live music, bespoke Portuguese ceramics, or same-day film.',
      pt: 'Adicione música ao vivo, azulejo pintado à mão ou vídeo editado no mesmo dia.',
      es: 'Personaliza tu pedida con música en vivo, azulejo portugués pintado a mano o vídeo el mismo día.',
    },
    inquirySectionTitle: {
      en: "Let's Create Your Unforgettable Yes.",
      pt: 'Solicite disponibilidade para a sua data.',
      es: 'Consulta disponibilidad para tu fecha.',
    },
    inquirySectionLead: {
      en: "Tell us your vision. We'll take care of every detail.",
      pt: 'Três passos rápidos para receber recomendações alinhadas ao seu roteiro.',
      es: 'Tres pasos rápidos para recibir propuestas adaptadas a vuestro viaje.',
    },
    selectTier: { en: 'Enquire now', pt: 'Consultar coleção', es: 'Consultar colección' },
    addAddon: { en: 'Include in enquiry', pt: 'Adicionar ao pedido', es: 'Añadir a la consulta' },
  },
  locationsPage: {
    kicker: { en: 'Our Locations', pt: 'Curadoria de Locais', es: 'Nuestros Lugares' },
    title: {
      en: 'Portugal’s most evocative proposal destinations.',
      pt: 'Os cenários mais marcantes de Portugal para dizer sim.',
      es: 'Los escenarios más evocadores de Portugal para decir sí.',
    },
    lead: {
      en: 'Explore Lisbon rooftops, Sintra palaces, ocean cliffs, and private yachts — each paired with privacy guidance, ideal light windows, and rain Plan B.',
      pt: 'Filtre por região para consultar privacidade, melhor luz, exigência de licença e o plano B de chuva de cada local.',
      es: 'Explora terrazas en Lisboa, palacios en Sintra, acantilados y yates privados, con nivel de privacidad, mejor luz y Plan B de lluvia.',
    },
    allFilter: { en: 'All destinations', pt: 'Todos os destinos', es: 'Todos los destinos' },
    labels: {
      privacy: { en: 'Privacy', pt: 'Privacidade', es: 'Privacidad' },
      season: { en: 'Best season', pt: 'Época ideal', es: 'Mejor época' },
      time: { en: 'Light window', pt: 'Horário', es: 'Mejor luz' },
      rainPlan: { en: 'Rain Plan B', pt: 'Plano B de chuva', es: 'Plan B de lluvia' },
      cta: {
        en: 'Enquire about this location',
        pt: 'Consultar este local',
        es: 'Consultar este lugar',
      },
    },
  },
  storiesPage: {
    kicker: {
      en: 'Real Moments. Unforgettable Yes.',
      pt: 'Momentos Reais. Um Sim Inesquecível.',
      es: 'Momentos Reales. Un Sí Inolvidable.',
    },
    title: {
      en: 'Visual stories of light, florals, and quiet emotion.',
      pt: 'Histórias visuais de luz natural, flores e emoção genuína.',
      es: 'Historias visuales de luz natural, flores y emoción genuina.',
    },
    lead: {
      en: 'Explore curated proposal styles across palaces, private rooftops, coastal cliffs, and candlelit dinners.',
      pt: 'Explore estilos de pedido em palácios, terraços privados, costa atlântica e jantares à luz de velas.',
      es: 'Explora estilos de pedida en palacios, terrazas privadas, costa atlántica y cenas a la luz de las velas.',
    },
    filters: {
      all: { en: 'All', pt: 'Todos', es: 'Todos' },
      palacio: { en: 'Palaces', pt: 'Palácio', es: 'Palacio' },
      rooftop: { en: 'Rooftops', pt: 'Rooftop', es: 'Terraza' },
      praia: { en: 'Coastal', pt: 'Praia', es: 'Costa' },
      jantar: { en: 'Dinners', pt: 'Jantar', es: 'Cena' },
    },
    readStory: {
      en: 'View editorial story',
      pt: 'Ver história editorial',
      es: 'Ver historia editorial',
    },
  },
  aboutPage: {
    kicker: { en: 'About Marry Me', pt: 'Sobre a Marry Me', es: 'Sobre Marry Me' },
    title: {
      en: 'More Than a Proposal. A Memory for a Lifetime.',
      pt: 'Mais do Que um Pedido. Uma Memória Para a Vida.',
      es: 'Más Que una Pedida. Un Recuerdo Para Toda la Vida.',
    },
    founderName: 'Anastasiia Myshko',
    founderRole: {
      en: 'Founder & Creative Director',
      pt: 'Fundadora e Diretora Criativa',
      es: 'Fundadora y Directora Creativa',
    },
    founderBio: {
      en: [
        'Based in Lisbon, Anastasiia Myshko founded Marry Me around a calm conviction: asking the most important question of your life should feel unhurried, deeply personal, and visually timeless.',
        'Our team pairs intimate knowledge of Portugal’s historic palaces, hidden cliffs, and private rooftops with editorial floral styling and discreet surprise coordination.',
        'We guide couples travelling from around the world step by step remotely — so by the time you arrive in Lisbon, every permit, candle, song, and weather contingency is quietly in place.',
      ],
      pt: [
        'Baseada em Lisboa, Anastasiia Myshko fundou a Marry Me com uma convicção clara: o pedido de casamento deve ser sereno, autêntico e visualmente atemporal.',
        'Nossa equipe combina conhecimento profundo dos palácios históricos, falésias reservadas e terraços privados de Portugal com florística autoral e coordenação invisível.',
        'Acompanhamos casais do mundo inteiro remotamente passo a passo — para que, ao chegar em Lisboa, cada licença, vela, música e plano B já esteja pronto.',
      ],
      es: [
        'Afincada en Lisboa, Anastasiia Myshko fundó Marry Me con una convicción serena: hacer la pregunta más importante de vuestra vida debe sentirse pausado, personal y atemporal.',
        'Nuestro equipo une un conocimiento íntimo de palacios históricos, acantilados escondidos y terrazas privadas de Portugal con diseño floral editorial y coordinación discreta.',
        'Acompañamos a parejas de todo el mundo paso a paso a distancia, para que al llegar a Lisboa cada permiso, vela, canción y Plan B esté listo.',
      ],
    },
    processTitle: {
      en: 'Seven steps from enquiry to forever',
      pt: 'Sete passos do contato às memórias eternas',
      es: 'Siete pasos desde el primer contacto hasta para siempre',
    },
  },
  blogPage: {
    kicker: { en: 'Marry Me Journal', pt: 'Diário Marry Me', es: 'Diario Marry Me' },
    title: {
      en: 'Notes on light, venues, and planning in Portugal.',
      pt: 'Notas sobre luz, locais e planejamento em Portugal.',
      es: 'Notas sobre luz, lugares y planificación en Portugal.',
    },
    lead: {
      en: 'Practical guides from our Lisbon studio to help you choose season, location, and discreet surprise details.',
      pt: 'Guias objetivos escritos pela nossa equipe em Lisboa para ajudar você a escolher época, local e detalhes.',
      es: 'Guías prácticas escritas por nuestro estudio en Lisboa para elegir época, lugar y detalles discretos.',
    },
    readMore: { en: 'Read article', pt: 'Ler artigo', es: 'Leer artículo' },
    backToBlog: { en: 'Back to journal', pt: 'Voltar ao diário', es: 'Volver al diario' },
  },
  faq: {
    kicker: {
      en: 'Frequently Asked Questions',
      pt: 'Perguntas Frequentes',
      es: 'Preguntas Frecuentes',
    },
    title: {
      en: 'Practical details before you book.',
      pt: 'Detalhes práticos antes de reservar.',
      es: 'Detalles prácticos antes de reservar.',
    },
  },
  inquiry: {
    modalTitle: {
      en: "Let's Create Your Unforgettable Yes.",
      pt: 'Vamos Criar o Seu Sim Inesquecível.',
      es: 'Creemos Vuestro Sí Inolvidable.',
    },
    modalSubtitle: {
      en: "Tell us your vision. We'll take care of every detail. Reply within 24 hours.",
      pt: 'Conte sua visão. Resposta em até 24 horas pela equipe em Lisboa.',
      es: 'Contadnos vuestra idea. Respuesta en menos de 24 horas desde Lisboa.',
    },
    stepLabels: [
      { en: 'Date', pt: 'Data', es: 'Fecha' },
      { en: 'Destination', pt: 'Destino', es: 'Destino' },
      { en: 'Details', pt: 'Contato', es: 'Contacto' },
    ],
    next: { en: 'Continue', pt: 'Continuar', es: 'Continuar' },
    back: { en: 'Back', pt: 'Voltar', es: 'Volver' },
    submit: { en: 'Submit Enquiry', pt: 'Enviar solicitação', es: 'Enviar solicitud' },
    successTitle: {
      en: 'Your enquiry has been received.',
      pt: 'Recebemos o seu pedido de orçamento.',
      es: 'Hemos recibido tu solicitud.',
    },
    successText: {
      en: 'Anastasiia and our Lisbon team will review availability and reply within 24 hours via email or WhatsApp.',
      pt: 'Anastasiia e nossa equipe revisarão a disponibilidade dos locais e retornarão em até 24 horas por e-mail ou WhatsApp.',
      es: 'Anastasiia y nuestro equipo en Lisboa revisarán la disponibilidad y responderán en 24 horas por correo o WhatsApp.',
    },
    referenceLabel: { en: 'Reference', pt: 'Referência', es: 'Referencia' },
    newInquiry: { en: 'Send another enquiry', pt: 'Enviar nova consulta', es: 'Enviar otra consulta' },
  },
};

export const PACKAGES: PackageTier[] = [
  {
    id: 'signature',
    index: '01.',
    name: {
      en: 'SIGNATURE COLLECTION',
      pt: 'SIGNATURE COLLECTION',
      es: 'SIGNATURE COLLECTION',
    },
    subtitle: {
      en: 'Fully planned marriage proposals with professional photography and elegant, minimal décor in iconic Portuguese locations.',
      pt: 'Pedidos totalmente planejados com fotografia profissional e decoração minimalista elegante nos locais mais icônicos de Portugal.',
      es: 'Pedidas de matrimonio totalmente planificadas con fotografía profesional y decoración minimalista elegante en lugares icónicos de Portugal.',
    },
    priceFrom: '€600–€1,300',
    priceNote: {
      en: 'Lisbon, oceanfront beaches, Monserrate, Queluz, Cabo da Roca & Azenhas do Mar',
      pt: 'Lisboa, praias oceânicas, Monserrate, Queluz, Cabo da Roca e Azenhas do Mar',
      es: 'Lisboa, playas oceánicas, Monserrate, Queluz, Cabo da Roca y Azenhas do Mar',
    },
    bestFor: {
      en: 'Ideal for couples drawn to iconic landscapes, natural light, and timeless restraint.',
      pt: 'Ideal para casais que buscam cenários icônicos, luz natural e elegância atemporal.',
      es: 'Ideal para parejas que buscan paisajes icónicos, luz natural y elegancia atemporal.',
    },
    image: 'queluzGarden',
    imageAlt: {
      en: 'Signature Collection proposal setup in historic Portuguese palace gardens',
      pt: 'Cenário Signature Collection em jardins de palácio histórico português',
      es: 'Escenario Signature Collection en jardines de palacio histórico portugués',
    },
    includes: [
      {
        en: 'Full proposal planning & personalised timeline',
        pt: 'Planejamento completo e roteiro personalizado',
        es: 'Planificación completa y cronograma personalizado',
      },
      {
        en: 'Professional proposal photography',
        pt: 'Fotografia profissional do pedido',
        es: 'Fotografía profesional de la pedida',
      },
      {
        en: 'Elegant, minimal floral & candle styling',
        pt: 'Decoração minimalista elegante com flores e velas',
        es: 'Decoración minimalista elegante con flores y velas',
      },
      {
        en: 'Iconic Lisbon, Sintra or coastal location guidance',
        pt: 'Curadoria entre Lisboa, Sintra ou costa atlântica',
        es: 'Asesoramiento entre Lisboa, Sintra o la costa atlántica',
      },
      {
        en: 'Weather monitoring & backup timing window',
        pt: 'Monitoramento climático e janela alternativa',
        es: 'Seguimiento meteorológico y ventana alternativa',
      },
    ],
    compare: {
      duration: { en: 'Tailored', pt: 'Sob medida', es: 'A medida' },
      privacy: { en: 'Curated public / timed', pt: 'Horário reservado', es: 'Horario seleccionado' },
      florals: { en: 'Minimal & elegant', pt: 'Minimalista elegante', es: 'Minimalista elegante' },
      photography: { en: 'Included', pt: 'Incluída', es: 'Incluida' },
      video: { en: 'Optional', pt: 'Opcional', es: 'Opcional' },
      music: { en: 'Optional', pt: 'Opcional', es: 'Opcional' },
      planB: { en: 'Included', pt: 'Incluído', es: 'Incluido' },
    },
  },
  {
    id: 'luxury',
    index: '02.',
    name: { en: 'LUXURY COLLECTION', pt: 'LUXURY COLLECTION', es: 'LUXURY COLLECTION' },
    subtitle: {
      en: 'Fully private marriage proposals in exquisite venues — private yachts, exclusive Lisbon rooftops, and Sintra & Lisbon palaces.',
      pt: 'Pedidos totalmente privados em locais exclusivos — iates privados, rooftops em Lisboa e palácios em Sintra e Lisboa.',
      es: 'Pedidas totalmente privadas en espacios exclusivos: yates privados, terrazas exclusivas en Lisboa y palacios en Sintra y Lisboa.',
    },
    priceFrom: '€1,350–€2,900',
    priceNote: {
      en: 'Private access · exclusive floral arrangements & candlelit décor',
      pt: 'Acesso privado · arranjos florais exclusivos e velas',
      es: 'Acceso privado · arreglos florales exclusivos y velas',
    },
    bestFor: {
      en: 'Our most requested experience for total privacy and elevated floral artistry.',
      pt: 'Nossa coleção mais procurada para privacidade total e direção floral sofisticada.',
      es: 'Nuestra experiencia más solicitada por su privacidad total y diseño floral sofisticado.',
    },
    featured: true,
    image: 'heroLisbon',
    imageAlt: {
      en: 'Luxury Collection private rooftop proposal in Lisbon overlooking the Tagus River',
      pt: 'Cenário Luxury Collection em terraço privado de Lisboa sobre o rio Tejo',
      es: 'Escenario Luxury Collection en terraza privada de Lisboa sobre el río Tajo',
    },
    includes: [
      {
        en: 'Fully private venue access (rooftop, yacht, or palace)',
        pt: 'Acesso totalmente privado (rooftop, iate ou palácio)',
        es: 'Acceso totalmente privado (terraza, yate o palacio)',
      },
      {
        en: 'Exclusive fresh floral arrangements',
        pt: 'Arranjos florais frescos exclusivos',
        es: 'Arreglos florales frescos exclusivos',
      },
      {
        en: 'Candlelit décor & refined styling',
        pt: 'Decoração completa à luz de velas',
        es: 'Decoración a la luz de las velas y estilismo refinado',
      },
      {
        en: 'Full coordination & surprise logistics',
        pt: 'Coordenação integral e logística de surpresa',
        es: 'Coordinación integral y logística de la sorpresa',
      },
      {
        en: 'Professional photography coverage',
        pt: 'Cobertura fotográfica profissional',
        es: 'Cobertura fotográfica profesional',
      },
    ],
    compare: {
      duration: { en: 'Extended', pt: 'Estendida', es: 'Extendida' },
      privacy: { en: '100% Private', pt: '100% Privado', es: '100% Privado' },
      florals: { en: 'Exclusive florals', pt: 'Florais exclusivos', es: 'Flores exclusivas' },
      photography: { en: 'Included', pt: 'Incluída', es: 'Incluida' },
      video: { en: 'Optional', pt: 'Opcional', es: 'Opcional' },
      music: { en: 'Optional live music', pt: 'Música ao vivo opc.', es: 'Música en vivo opc.' },
      planB: {
        en: 'Private sheltered option',
        pt: 'Opção coberta privada',
        es: 'Opción cubierta privada',
      },
    },
  },
  {
    id: 'icon',
    index: '03.',
    name: { en: 'ICON COLLECTION', pt: 'ICON COLLECTION', es: 'ICON COLLECTION' },
    subtitle: {
      en: 'One-of-a-kind, individually designed marriage proposals brought to life in extraordinary locations across Portugal.',
      pt: 'Pedidos únicos e inteiramente personalizados, criados sob medida em locais extraordinários de Portugal.',
      es: 'Pedidas irrepetibles y diseñadas a medida en lugares extraordinarios de todo Portugal.',
    },
    priceFrom: 'From €3,000',
    priceNote: {
      en: 'Bespoke private production · tailored investment',
      pt: 'Produção privada sob medida · orçamento personalizado',
      es: 'Producción privada a medida · presupuesto personalizado',
    },
    bestFor: {
      en: 'Created for couples seeking a truly singular architectural or cinematic moment.',
      pt: 'Criada para casais que desejam um momento arquitetônico e cinematográfico irrepetível.',
      es: 'Creada para parejas que desean un momento arquitectónico y cinematográfico irrepetible.',
    },
    exclusive: true,
    image: 'palaceDinner',
    imageAlt: {
      en: 'Icon Collection bespoke candlelit palace courtyard proposal in Portugal',
      pt: 'Cenário Icon Collection exclusivo em claustro de palácio iluminado por velas',
      es: 'Escenario Icon Collection exclusivo en claustro de palacio iluminado con velas',
    },
    includes: [
      {
        en: 'Individually designed concept & creative direction',
        pt: 'Conceito único e direção criativa personalizada',
        es: 'Concepto exclusivo y dirección creativa personalizada',
      },
      {
        en: 'Extraordinary private venues & permit management',
        pt: 'Locais extraordinários e gestão de autorizações',
        es: 'Espacios privados extraordinarios y gestión de permisos',
      },
      {
        en: 'Bespoke floral & candlelit installations',
        pt: 'Instalações florais e cenografia sob medida',
        es: 'Instalaciones florales y escenografía a medida',
      },
      {
        en: 'Dedicated planning & on-site production team',
        pt: 'Equipe dedicada de planejamento e produção local',
        es: 'Equipo dedicado de planificación y producción local',
      },
      {
        en: 'Tailored photography, film, music & celebration options',
        pt: 'Fotografia, filme, música e celebração personalizados',
        es: 'Fotografía, vídeo, música y celebración personalizados',
      },
    ],
    compare: {
      duration: { en: 'Bespoke', pt: 'Personalizada', es: 'Personalizada' },
      privacy: { en: 'Exclusive buyout', pt: 'Exclusividade total', es: 'Exclusividad total' },
      florals: {
        en: 'Custom installation',
        pt: 'Instalação autoral',
        es: 'Instalación de autor',
      },
      photography: { en: 'Full editorial', pt: 'Editorial completa', es: 'Editorial completa' },
      video: { en: 'Customised', pt: 'Sob medida', es: 'A medida' },
      music: { en: 'Customised', pt: 'Sob medida', es: 'A medida' },
      planB: { en: 'Historic indoor suite', pt: 'Salão histórico', es: 'Salón histórico' },
    },
  },
  {
    id: 'picnic',
    index: '04.',
    name: { en: 'PICNIC ONLY', pt: 'PICNIC ONLY', es: 'PICNIC ONLY' },
    subtitle: {
      en: 'A dedicated romantic picnic setup for two featuring artisanal textiles, fresh florals, and Portuguese grazing boards.',
      pt: 'Um piquenique romântico completo para dois com têxteis artesanais, flores frescas e tábua portuguesa.',
      es: 'Un pícnic romántico completo para dos con textiles artesanales, flores frescas y tabla portuguesa.',
    },
    priceFrom: '€650',
    priceNote: {
      en: 'Dedicated setup for 2 people · styling & light snacks included',
      pt: 'Montagem para 2 pessoas · decoração e petiscos inclusos',
      es: 'Montaje para 2 personas · decoración y aperitivos incluidos',
    },
    bestFor: {
      en: 'Perfect for a relaxed coastal or garden celebration with intimate styling.',
      pt: 'Perfeito para celebrar em praias reservadas ou jardins com leveza.',
      es: 'Perfecto para celebrar en playas reservadas o jardines con estilo relajado.',
    },
    image: 'azenhasSunset',
    imageAlt: {
      en: 'Picnic Only romantic clifftop setup overlooking Azenhas do Mar in Portugal',
      pt: 'Cenário Picnic Only sobre as falésias de Azenhas do Mar ao pôr do sol',
      es: 'Escenario Picnic Only sobre los acantilados de Azenhas do Mar al atardecer',
    },
    includes: [
      {
        en: 'Location arrangement, textiles, pillows & blankets',
        pt: 'Preparação do local, têxteis, almofadas e mantas',
        es: 'Preparación del lugar, textiles, cojines y mantas',
      },
      {
        en: 'Tableware, cutlery & decorative styling elements',
        pt: 'Louças, talheres e elementos decorativos',
        es: 'Vajilla, cubertería y elementos decorativos',
      },
      {
        en: 'Fresh table flowers & basket floral arrangements',
        pt: 'Arranjo floral de mesa e cesto com flores frescas',
        es: 'Flores frescas de mesa y cesta con arreglos florales',
      },
      {
        en: 'Cured meats, cheese, olives, grissini, crackers, nuts & fresh fruits',
        pt: 'Frios, queijos, azeitonas, grissini, crackers, nozes e frutas frescas',
        es: 'Embutidos, quesos, aceitunas, grissini, crackers, frutos secos y fruta fresca',
      },
    ],
    compare: {
      duration: { en: 'Setup for 2', pt: 'Montagem p/ 2', es: 'Montaje para 2' },
      privacy: { en: 'Scenic outdoor spot', pt: 'Local ao ar livre', es: 'Lugar al aire libre' },
      florals: { en: 'Table + basket florals', pt: 'Mesa + cesto floral', es: 'Mesa + cesta floral' },
      photography: { en: 'Not included', pt: 'Não incluída', es: 'No incluida' },
      video: { en: 'Optional', pt: 'Opcional', es: 'Opcional' },
      music: { en: 'Optional', pt: 'Opcional', es: 'Opcional' },
      planB: { en: 'Time shift / backup', pt: 'Ajuste de horário', es: 'Ajuste de horario' },
    },
  },
];

export const ADD_ONS: AddOnItem[] = [
  {
    id: 'violinista',
    name: { en: 'Live violinist', pt: 'Violinista ao vivo', es: 'Violinista en vivo' },
    price: 'On request',
    description: {
      en: 'Classical or modern repertoire featuring your special song performed as you propose.',
      pt: 'Repertório clássico ou contemporâneo com a música especial do casal no momento do pedido.',
      es: 'Repertorio clásico o contemporáneo con vuestra canción especial durante la pedida.',
    },
    note: {
      en: 'Available across Lisbon & Sintra',
      pt: 'Disponível em Lisboa e Sintra',
      es: 'Disponible en Lisboa y Sintra',
    },
  },
  {
    id: 'azulejo',
    name: {
      en: 'Customised Portuguese tile',
      pt: 'Azulejo português personalizado',
      es: 'Azulejo portugués personalizado',
    },
    price: 'On request',
    description: {
      en: 'A hand-painted ceramic keepsake reflecting authentic Portuguese craftsmanship and your story.',
      pt: 'Lembrança artesanal pintada à mão celebrando a tradição portuguesa e a história do casal.',
      es: 'Recuerdo artesanal pintado a mano que celebra la tradición portuguesa y vuestra historia.',
    },
    note: {
      en: 'Advance notice recommended',
      pt: 'Recomendamos encomendar com antecedência',
      es: 'Se recomienda encargar con antelación',
    },
  },
  {
    id: 'video-highlight',
    name: {
      en: 'Highlight video & same-night edit',
      pt: 'Vídeo e edição expressa',
      es: 'Vídeo y edición el mismo día',
    },
    price: 'On request',
    description: {
      en: 'Cinematic video capture of the moment with quick turnaround so you can relive the yes right away.',
      pt: 'Captação cinematográfica do momento com entrega ágil para reviver o sim no mesmo dia.',
      es: 'Grabación cinematográfica del momento con entrega rápida para revivir el sí esa misma noche.',
    },
    note: {
      en: 'Tailored per location rules',
      pt: 'Conforme regras de cada local',
      es: 'Según las normas de cada lugar',
    },
  },
  {
    id: 'roses',
    name: {
      en: 'Custom floral & rose styling',
      pt: 'Upgrade floral com rosas',
      es: 'Estilismo floral con rosas',
    },
    price: 'On request',
    description: {
      en: 'Expanded seasonal rose arrangements designed in your preferred timeless colour palette.',
      pt: 'Arranjos expandidos com rosas frescas em paleta de cores personalizada.',
      es: 'Arreglos ampliados de rosas frescas en vuestra paleta de colores preferida.',
    },
    note: {
      en: 'Fresh seasonal stems',
      pt: 'Flores frescas da estação',
      es: 'Flores frescas de temporada',
    },
  },
];

export const LOCATIONS: VenueLocation[] = [
  {
    id: 'lisbon-rooftops',
    region: 'lisboa',
    name: { en: 'Lisbon Rooftops', pt: 'Rooftops em Lisboa', es: 'Terrazas en Lisboa' },
    category: { en: 'Private Terrace', pt: 'Terraço Privado', es: 'Terraza Privada' },
    privacyLevel: {
      en: 'Complete exclusivity',
      pt: 'Exclusividade total',
      es: 'Exclusividad total',
    },
    bestSeason: { en: 'Year-round', pt: 'Todo o ano', es: 'Todo el año' },
    idealTime: {
      en: 'Golden hour & twilight',
      pt: 'Golden hour e pôr do sol',
      es: 'Golden hour y atardecer',
    },
    permitNote: {
      en: 'Available in Luxury & Icon Collections',
      pt: 'Disponível nas coleções Luxury e Icon',
      es: 'Disponible en Luxury e Icon Collection',
    },
    rainPlan: {
      en: 'Sheltered pergola or adjoining historic lounge preserving skyline views.',
      pt: 'Pérgola coberta ou salão adjacente preservando a vista de Lisboa.',
      es: 'Pérgola cubierta o salón contiguo manteniendo las vistas de Lisboa.',
    },
    description: {
      en: 'Above terracotta rooftops and golden limestone facades, overlooking the calm Tagus River in total privacy.',
      pt: 'Acima dos telhados terracota e fachadas de calcário, com vista aberta e privada para o rio Tejo.',
      es: 'Sobre tejados terracota y fachadas de piedra caliza, con vistas privadas al río Tajo.',
    },
    image: 'heroLisbon',
  },
  {
    id: 'sintra-palaces',
    region: 'sintra',
    name: { en: 'Sintra Palaces', pt: 'Palácios de Sintra', es: 'Palacios de Sintra' },
    category: { en: 'Historic Estates', pt: 'Palácios Históricos', es: 'Palacios Históricos' },
    privacyLevel: {
      en: 'High (reserved wings & gardens)',
      pt: 'Alta (alas e jardins reservados)',
      es: 'Alta (alas y jardines reservados)',
    },
    bestSeason: { en: 'March to November', pt: 'Março a Novembro', es: 'Marzo a Noviembre' },
    idealTime: { en: 'Late afternoon', pt: 'Final de tarde', es: 'Final de la tarde' },
    permitNote: {
      en: 'Official estate clearance arranged by our team',
      pt: 'Autorizações oficiais tratadas pela nossa equipe',
      es: 'Permisos oficiales gestionados por nuestro equipo',
    },
    rainPlan: {
      en: 'Historic indoor salons and vaulted galleries offer effortless shelter.',
      pt: 'Salões históricos e galerias cobertas oferecem abrigo elegante.',
      es: 'Salones históricos y galerías abovedadas ofrecen refugio elegante.',
    },
    description: {
      en: 'Romantic estates tucked beneath ancient cedar canopies and misty hillsides inside Sintra’s UNESCO landscape.',
      pt: 'Palácios românticos cercados por cedros centenários na paisagem cultural de Sintra.',
      es: 'Palacios románticos rodeados de cedros centenarios en el paisaje cultural de Sintra.',
    },
    image: 'palaceDinner',
  },
  {
    id: 'monserrate',
    region: 'sintra',
    name: {
      en: 'Monserrate Palace',
      pt: 'Palácio de Monserrate',
      es: 'Palacio de Monserrate',
    },
    category: { en: 'UNESCO Landmark', pt: 'Patrimônio UNESCO', es: 'Patrimonio UNESCO' },
    privacyLevel: {
      en: 'High (official permit)',
      pt: 'Alta (licença oficial)',
      es: 'Alta (permiso oficial)',
    },
    bestSeason: { en: 'April to October', pt: 'Abril a Outubro', es: 'Abril a Octubre' },
    idealTime: { en: '4:30 PM – 6:30 PM', pt: '16h30 – 18h30', es: '16:30 – 18:30' },
    permitNote: {
      en: 'Requires advance permit coordination',
      pt: 'Requer coordenação prévia de licença',
      es: 'Requiere gestión previa de permiso',
    },
    rainPlan: {
      en: 'Carved Moorish sandstone arcades shield the couple naturally from rain.',
      pt: 'Arcos em pedra arenítica protegem o casal naturalmente em caso de chuva.',
      es: 'Arcos de arenisca tallada protegen naturalmente en caso de lluvia.',
    },
    description: {
      en: 'Intricate sandstone arches and tranquil botanical gardens — timeless European romance at golden hour.',
      pt: 'Arcos esculpidos e jardins botânicos silenciosos — romantismo europeu atemporal.',
      es: 'Arcos esculpidos y jardines botánicos silenciosos: romanticismo europeo atemporal.',
    },
    image: 'monserrateSintra',
  },
  {
    id: 'queluz',
    region: 'sintra',
    name: { en: 'Queluz Palace', pt: 'Palácio de Queluz', es: 'Palacio de Queluz' },
    category: { en: 'Royal Gardens', pt: 'Jardins Reais', es: 'Jardines Reales' },
    privacyLevel: {
      en: 'High (curated garden corners)',
      pt: 'Alta (jardins selecionados)',
      es: 'Alta (jardines seleccionados)',
    },
    bestSeason: { en: 'April to October', pt: 'Abril a Outubro', es: 'Abril a Octubre' },
    idealTime: {
      en: 'Morning or golden hour',
      pt: 'Manhã ou golden hour',
      es: 'Mañana o golden hour',
    },
    permitNote: {
      en: 'Featured in Signature & Luxury Collections',
      pt: 'Destaque nas coleções Signature e Luxury',
      es: 'Destacado en Signature y Luxury Collection',
    },
    rainPlan: {
      en: 'Sheltered stone colonnades and alternate royal courtyard timing.',
      pt: 'Colunatas abrigadas e janela alternativa no mesmo dia.',
      es: 'Columnatas cubiertas y ventana horaria alternativa el mismo día.',
    },
    description: {
      en: 'Symmetrical rococo boxwood gardens, pale limestone balustrades, and classical royal elegance.',
      pt: 'Jardins simétricos em estilo rococó, balaustradas de calcário e elegância clássica.',
      es: 'Jardines simétricos de estilo rococó, balaustradas de piedra caliza y elegancia clásica.',
    },
    image: 'queluzGarden',
  },
  {
    id: 'cabo-da-roca',
    region: 'cascais',
    name: { en: 'Cabo da Roca', pt: 'Cabo da Roca', es: 'Cabo da Roca' },
    category: { en: 'Dramatic Cliffs', pt: 'Falésias Oceânicas', es: 'Acantilados Oceánicos' },
    privacyLevel: {
      en: 'High (off-trail vantage)',
      pt: 'Alta (ponto reservado)',
      es: 'Alta (mirador reservado)',
    },
    bestSeason: { en: 'April to October', pt: 'Abril a Outubro', es: 'Abril a Octubre' },
    idealTime: {
      en: '90 min before sunset',
      pt: '90 min antes do pôr do sol',
      es: '90 min antes del atardecer',
    },
    permitNote: {
      en: 'Styled thoughtfully for coastal breezes',
      pt: 'Decoração adaptada à brisa atlântica',
      es: 'Decoración adaptada a la brisa atlántica',
    },
    rainPlan: {
      en: 'Nearby sheltered Sintra or coastal estate held as contingency.',
      pt: 'Quinta costeira ou espaço coberto próximo como contingência.',
      es: 'Finca costera o espacio cubierto cercano como contingencia.',
    },
    description: {
      en: 'Wild Atlantic horizons where dramatic sea cliffs meet soft apricot skies at Europe’s western edge.',
      pt: 'Horizonte infinito sobre o Atlântico no ponto mais ocidental da Europa continental.',
      es: 'Horizonte infinito sobre el Atlántico en el punto más occidental de Europa continental.',
    },
    image: 'cascaisBeach',
    imagePosition: 'object-right',
  },
  {
    id: 'azenhas-do-mar',
    region: 'cascais',
    name: { en: 'Azenhas do Mar', pt: 'Azenhas do Mar', es: 'Azenhas do Mar' },
    category: { en: 'Cliffside Village', pt: 'Vila na Falésia', es: 'Pueblo en el Acantilado' },
    privacyLevel: {
      en: 'High (quiet viewpoint)',
      pt: 'Alta (miradouro discreto)',
      es: 'Alta (mirador discreto)',
    },
    bestSeason: { en: 'May to October', pt: 'Maio a Outubro', es: 'Mayo a Octubre' },
    idealTime: { en: 'Sunset', pt: 'Pôr do sol', es: 'Atardecer' },
    permitNote: {
      en: 'Popular for Signature & Picnic Only setups',
      pt: 'Ideal para Signature e Picnic Only',
      es: 'Ideal para Signature y Picnic Only',
    },
    rainPlan: {
      en: 'Clear weather window adjustment or boutique clifftop terrace.',
      pt: 'Ajuste para janela sem chuva ou terraço coberto à beira-mar.',
      es: 'Ajuste a una ventana sin lluvia o terraza cubierta frente al mar.',
    },
    description: {
      en: 'Whitewashed village homes cascading down dramatic cliffs above glowing Atlantic surf.',
      pt: 'Casas caiadas de branco sobre as falésias iluminadas pelo pôr do sol atlântico.',
      es: 'Casas encaladas sobre acantilados iluminados por el atardecer atlántico.',
    },
    image: 'azenhasSunset',
  },
  {
    id: 'oceanfront-beaches',
    region: 'cascais',
    name: { en: 'Oceanfront Beaches', pt: 'Praias Oceânicas', es: 'Playas Oceánicas' },
    category: { en: 'Secluded Coast', pt: 'Costa Reservada', es: 'Costa Reservada' },
    privacyLevel: {
      en: 'High (tide-timed coves)',
      pt: 'Alta (enseadas reservadas)',
      es: 'Alta (calas reservadas)',
    },
    bestSeason: { en: 'May to October', pt: 'Maio a Outubro', es: 'Mayo a Octubre' },
    idealTime: {
      en: 'Sunset & golden hour',
      pt: 'Pôr do sol e golden hour',
      es: 'Atardecer y golden hour',
    },
    permitNote: {
      en: 'Timed around tide charts and wind conditions',
      pt: 'Agendado conforme maré e vento',
      es: 'Programado según marea y viento',
    },
    rainPlan: {
      en: 'Nearby coastal boutique terrace held on standby.',
      pt: 'Terraço coberto de hotel boutique em Cascais como alternativa.',
      es: 'Terraza cubierta de hotel boutique en Cascais como alternativa.',
    },
    description: {
      en: 'Golden sand coves sheltered by limestone cliffs, bare feet, soft linen, and calm Atlantic waves.',
      pt: 'Enseadas de areia dourada emolduradas por falésias calcárias e som calmo do oceano.',
      es: 'Calas de arena dorada protegidas por acantilados de piedra caliza y suaves olas atlánticas.',
    },
    image: 'cascaisBeach',
  },
  {
    id: 'private-yachts',
    region: 'lisboa',
    name: { en: 'Private Yachts', pt: 'Iates Privados', es: 'Yates Privados' },
    category: { en: 'Tagus River Charter', pt: 'Passeio no Tejo', es: 'Travesía por el Tajo' },
    privacyLevel: {
      en: 'Total (private vessel)',
      pt: 'Total (embarcação privada)',
      es: 'Total (embarcación privada)',
    },
    bestSeason: { en: 'April to October', pt: 'Abril a Outubro', es: 'Abril a Octubre' },
    idealTime: { en: 'Sunset sail', pt: 'Navegação ao entardecer', es: 'Navegación al atardecer' },
    permitNote: {
      en: 'Featured in Luxury & Icon Collections',
      pt: 'Destaque nas coleções Luxury e Icon',
      es: 'Destacado en Luxury e Icon Collection',
    },
    rainPlan: {
      en: 'Flexible rescheduling window or private Lisbon rooftop lounge.',
      pt: 'Reagendamento flexível ou terraço coberto privado em Lisboa.',
      es: 'Reprogramación flexible o terraza cubierta privada en Lisboa.',
    },
    description: {
      en: 'Drift past Lisbon’s historic waterfront with champagne, white roses, and golden light mirrored on the water.',
      pt: 'Navegue diante da frente ribeirinha de Lisboa com champanhe, rosas brancas e luz dourada na água.',
      es: 'Navegad frente a la ribera histórica de Lisboa con champán, rosas blancas y luz dorada en el agua.',
    },
    image: 'yachtLisbon',
  },
];

export const REAL_STORIES: RealStory[] = [
  {
    id: 'monserrate-story',
    couple: {
      en: 'Monserrate Palace',
      pt: 'Palácio de Monserrate',
      es: 'Palacio de Monserrate',
    },
    origin: {
      en: 'Sintra · Palace Proposal',
      pt: 'Sintra · Pedido em Palácio',
      es: 'Sintra · Pedida en Palacio',
    },
    venue: {
      en: 'Monserrate Palace Arcades',
      pt: 'Arcos do Palácio de Monserrate',
      es: 'Arcos del Palacio de Monserrate',
    },
    city: 'Sintra',
    style: 'palacio',
    styleLabel: { en: 'Palace', pt: 'Palácio', es: 'Palacio' },
    date: {
      en: 'Icon & Luxury Styling',
      pt: 'Estética Icon & Luxury',
      es: 'Estilo Icon & Luxury',
    },
    quote: {
      en: '“Carved stone, quiet botanical gardens, and natural golden light slipping softly through the arches.”',
      pt: '“Pedra esculpida, jardins botânicos silenciosos e luz dourada atravessando os arcos.”',
      es: '“Piedra tallada, jardines botánicos silenciosos y luz dorada atravesando los arcos.”',
    },
    narrative: {
      en: 'Our Sintra palace proposals honour the original architecture with low ivory blooms, hurricane glass candles, and discreet photographer placement timed around quieter visiting hours.',
      pt: 'Nossos pedidos nos palácios de Sintra respeitam a arquitetura original com arranjos baixos em marfim, velas protegidas em vidro e fotografia discreta em horários tranquilos.',
      es: 'Nuestras pedidas en los palacios de Sintra respetan la arquitectura original con arreglos bajos en marfil, velas en cristal y fotografía discreta en horas tranquilas.',
    },
    details: {
      en: 'Signature, Luxury & Icon Collections · Official permits managed',
      pt: 'Coleções Signature, Luxury e Icon · Licenças oficiais inclusas na gestão',
      es: 'Colecciones Signature, Luxury e Icon · Permisos oficiales gestionados',
    },
    image: 'monserrateSintra',
  },
  {
    id: 'rooftop-story',
    couple: {
      en: 'Private Lisbon Rooftop',
      pt: 'Terraço Privado em Lisboa',
      es: 'Terraza Privada en Lisboa',
    },
    origin: {
      en: 'Lisbon · Exclusive Terrace',
      pt: 'Lisboa · Terraço Exclusivo',
      es: 'Lisboa · Terraza Exclusiva',
    },
    venue: {
      en: 'Historic Tagus Terrace',
      pt: 'Terraço Histórico Sobre o Tejo',
      es: 'Terraza Histórica Sobre el Tajo',
    },
    city: 'Lisboa',
    style: 'rooftop',
    styleLabel: { en: 'Rooftop', pt: 'Rooftop', es: 'Terraza' },
    date: { en: 'Luxury Collection', pt: 'Luxury Collection', es: 'Luxury Collection' },
    quote: {
      en: '“Knowing the terrace belonged entirely to the two of us made every second feel calm and unhurried.”',
      pt: '“Saber que o terraço era inteiramente nosso tornou cada segundo calmo e memorável.”',
      es: '“Saber que la terraza era completamente nuestra hizo cada segundo sereno e inolvidable.”',
    },
    narrative: {
      en: 'Framed by terracotta roofs and the wide Tagus River, our private rooftops pair tailored candlelit styling with seamless champagne service and post-proposal portrait sessions.',
      pt: 'Emoldurados pelos telhados terracota e pelo rio Tejo, nossos rooftops privados combinam velas, flores frescas, champanhe e retratos pós-pedido.',
      es: 'Enmarcadas por tejados terracota y el río Tajo, nuestras terrazas privadas combinan velas, flores frescas, champán y retratos tras la pedida.',
    },
    details: {
      en: 'Luxury Collection · 100% private access · Sheltered Plan B',
      pt: 'Luxury Collection · Acesso 100% privado · Plano B coberto',
      es: 'Luxury Collection · Acceso 100% privado · Plan B cubierto',
    },
    image: 'heroLisbon',
  },
  {
    id: 'yacht-story',
    couple: {
      en: 'Tagus River Sunset Sail',
      pt: 'Veleiro ao Pôr do Sol',
      es: 'Velero al Atardecer en el Tajo',
    },
    origin: {
      en: 'Lisbon · Private Yacht',
      pt: 'Lisboa · Iate Privado',
      es: 'Lisboa · Yate Privado',
    },
    venue: {
      en: 'Private Sailing Charter',
      pt: 'Embarcação Privada no Tejo',
      es: 'Embarcación Privada en el Tajo',
    },
    city: 'Lisboa',
    style: 'praia',
    styleLabel: { en: 'Coastal & Yacht', pt: 'Costa & Iate', es: 'Costa y Yate' },
    date: { en: 'Luxury Collection', pt: 'Luxury Collection', es: 'Luxury Collection' },
    quote: {
      en: '“Soft river breeze, glowing bridge silhouette, and champagne waiting on the bow at sunset.”',
      pt: '“Brisa suave do Tejo, silhueta iluminada e champanhe à espera na proa ao pôr do sol.”',
      es: '“Brisa suave del Tajo, silueta iluminada y champán esperando en la proa al atardecer.”',
    },
    narrative: {
      en: 'For couples seeking open horizons and effortless privacy, a sunset sail along Lisbon’s waterfront delivers an unforgettable backdrop away from every crowd.',
      pt: 'Para casais que buscam horizonte aberto e privacidade natural, navegar pelo Tejo ao entardecer cria um cenário inesquecível.',
      es: 'Para parejas que buscan horizonte abierto y privacidad total, navegar por el Tajo al atardecer crea un escenario inolvidable.',
    },
    details: {
      en: 'Private charter · White garden roses · Chilled champagne',
      pt: 'Iate privado · Rosas brancas · Champanhe gelado',
      es: 'Yate privado · Rosas blancas · Champán frío',
    },
    image: 'yachtLisbon',
  },
  {
    id: 'dinner-story',
    couple: {
      en: 'Candlelit Courtyard Evening',
      pt: 'Noite à Luz de Velas no Claustro',
      es: 'Velada a la Luz de las Velas',
    },
    origin: {
      en: 'Sintra & Lisbon · Bespoke Evening',
      pt: 'Sintra & Lisboa · Jantar Privado',
      es: 'Sintra y Lisboa · Cena Privada',
    },
    venue: {
      en: 'Private Palace Cloister',
      pt: 'Claustro de Palácio Privado',
      es: 'Claustro de Palacio Privado',
    },
    city: 'Sintra',
    style: 'jantar',
    styleLabel: { en: 'Dinner', pt: 'Jantar', es: 'Cena' },
    date: { en: 'Icon Collection', pt: 'Icon Collection', es: 'Icon Collection' },
    quote: {
      en: '“Extending the question into a private candlelit table lets the evening linger long after yes.”',
      pt: '“Estender o pedido para uma mesa à luz de velas faz a noite durar muito além do sim.”',
      es: '“Prolongar la pedida en una mesa a la luz de las velas alarga la magia mucho más allá del sí.”',
    },
    narrative: {
      en: 'Designed under the Icon Collection, private courtyard dinners unite handmade ceramics, sculptural florals, aged brass tapers, and seasonal Portuguese cuisine.',
      pt: 'Desenhados na Icon Collection, nossos jantares privados unem cerâmica artesanal, flores esculturais, castiçais dourados e gastronomia portuguesa sazonal.',
      es: 'Diseñadas bajo la Icon Collection, nuestras cenas privadas unen cerámica artesanal, flores escultóricas, candelabros clásicos y cocina portuguesa de temporada.',
    },
    details: {
      en: 'Icon Collection · Custom concept · Full production team',
      pt: 'Icon Collection · Conceito sob medida · Produção completa',
      es: 'Icon Collection · Concepto a medida · Equipo de producción completo',
    },
    image: 'palaceDinner',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    label: {
      en: 'Verified Google Review Summary',
      pt: 'Resumo Verificado no Google',
      es: 'Resumen verificado en Google',
    },
    highlight: {
      en: 'Stress-free coordination',
      pt: 'Coordenação tranquila',
      es: 'Coordinación sin estrés',
    },
    text: {
      en: 'Couples consistently highlight responsive, warm communication with Anastasiia and transparent scheduling — letting the proposer relax completely and stay present in the moment.',
      pt: 'Casais destacam a comunicação atenciosa com a Anastasiia e o cronograma transparente — permitindo relaxar e viver o momento sem tensão.',
      es: 'Las parejas destacan la comunicación cálida y ágil con Anastasiia y la claridad del cronograma, permitiendo vivir el momento con total tranquilidad.',
    },
    sourceLabel: {
      en: '5.0 on Google · marryme.com.pt/#reviews',
      pt: '5.0 no Google · marryme.com.pt/#reviews',
      es: '5.0 en Google · marryme.com.pt/#reviews',
    },
  },
  {
    id: 'rev-2',
    label: {
      en: 'Verified Google Review Summary',
      pt: 'Resumo Verificado no Google',
      es: 'Resumen verificado en Google',
    },
    highlight: {
      en: 'Florals, live violin & personal touches',
      pt: 'Flores, violino e detalhes pessoais',
      es: 'Flores, violín y detalles personales',
    },
    text: {
      en: 'Reviews frequently praise stunning custom rose arrangements, live violinists performing the couple’s special song, and bespoke keepsakes like hand-painted Portuguese tiles.',
      pt: 'Avaliações elogiam os arranjos de rosas personalizados, violinistas tocando a música do casal e lembranças como azulejos portugueses pintados à mão.',
      es: 'Las reseñas elogian arreglos de rosas a medida, violinistas interpretando la canción de la pareja y recuerdos como azulejos portugueses pintados a mano.',
    },
    sourceLabel: {
      en: '5.0 on Google · marryme.com.pt/#reviews',
      pt: '5.0 no Google · marryme.com.pt/#reviews',
      es: '5.0 en Google · marryme.com.pt/#reviews',
    },
  },
  {
    id: 'rev-3',
    label: {
      en: 'Verified Google Review Summary',
      pt: 'Resumo Verificado no Google',
      es: 'Resumen verificado en Google',
    },
    highlight: {
      en: 'Fast photo & video delivery',
      pt: 'Entrega ágil de fotos e vídeo',
      es: 'Entrega rápida de fotos y vídeo',
    },
    text: {
      en: 'Clients regularly note the rapid turnaround of professional photographs and same-night highlight videos, along with clear guidance on every step of the proposal day.',
      pt: 'Clientes ressaltam a entrega rápida das fotografias profissionais e do vídeo da noite, além da clareza em cada etapa do dia.',
      es: 'Los clientes subrayan la rapidez en la entrega de las fotografías profesionales y el vídeo resumen, junto con instrucciones claras en cada paso.',
    },
    sourceLabel: {
      en: '5.0 on Google · marryme.com.pt/#reviews',
      pt: '5.0 no Google · marryme.com.pt/#reviews',
      es: '5.0 en Google · marryme.com.pt/#reviews',
    },
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'best-season-propose-portugal',
    category: { en: 'Planning', pt: 'Planejamento', es: 'Planificación' },
    date: { en: 'Guide', pt: 'Guia', es: 'Guía' },
    readTime: { en: '4 min read', pt: '4 min de leitura', es: '4 min de lectura' },
    title: {
      en: 'When is the best season to propose in Lisbon and Sintra?',
      pt: 'Qual a melhor época do ano para pedir em casamento em Lisboa e Sintra?',
      es: '¿Cuál es la mejor época para pedir matrimonio en Lisboa y Sintra?',
    },
    excerpt: {
      en: 'A practical overview of golden light, coastal wind, and quieter hours across Portugal.',
      pt: 'Guia prático de luz dourada, vento costeiro e horários mais tranquilos em Portugal.',
      es: 'Resumen práctico de luz dorada, viento costero y las horas más tranquilas en Portugal.',
    },
    image: 'heroLisbon',
    body: {
      en: [
        'Lisbon offers over 280 sunlit days a year, yet the atmosphere of a proposal shifts noticeably between spring, summer, and autumn. For warm golden light paired with calmer historic centres, May, June, September, and early October are favourites.',
        'Sintra carries its own microclimate: soft mist occasionally drifts across Monserrate and Queluz, creating an unforgettable editorial atmosphere. We check local weather closely to refine your exact window.',
        'During cooler months (November to February), private glass-enclosed rooftops and candlelit palace salons keep every moment effortlessly comfortable.',
      ],
      pt: [
        'Lisboa oferece mais de 280 dias de sol por ano, mas a experiência muda entre primavera, verão e outono. Para luz dourada e menos movimento, maio, junho, setembro e início de outubro são as janelas preferidas.',
        'Sintra possui microclima próprio: uma névoa suave ocasionalmente envolve Monserrate e Queluz, criando atmosfera cinematográfica única.',
        'Nos meses mais frescos (novembro a fevereiro), privilegiamos rooftops com área abrigada e salões históricos iluminados por velas.',
      ],
      es: [
        'Lisboa ofrece más de 280 días de sol al año, aunque la luz cambia entre primavera, verano y otoño. Para luz dorada y menos afluencia, mayo, junio, septiembre y principios de octubre son los meses favoritos.',
        'Sintra tiene microclima propio: una bruma suave envuelve a veces Monserrate y Queluz, creando una atmósfera editorial inolvidable.',
        'En los meses más frescos (noviembre a febrero), priorizamos terrazas privadas cubiertas y salones históricos a la luz de las velas.',
      ],
    },
  },
  {
    slug: 'monserrate-vs-queluz-sintra',
    category: { en: 'Locations', pt: 'Locais', es: 'Lugares' },
    date: { en: 'Guide', pt: 'Guia', es: 'Guía' },
    readTime: { en: '5 min read', pt: '5 min de leitura', es: '5 min de lectura' },
    title: {
      en: 'Monserrate vs. Queluz: choosing the right Sintra palace',
      pt: 'Monserrate ou Queluz: qual palácio de Sintra combina com você?',
      es: 'Monserrate o Queluz: ¿qué palacio de Sintra encaja con vosotros?',
    },
    excerpt: {
      en: 'Comparing architecture, royal gardens, permit timelines, and sheltered rain plans.',
      pt: 'Comparativo de arquitetura, jardins reais, prazos de licença e planos de chuva.',
      es: 'Comparativa de arquitectura, jardines reales, plazos de permisos y planes de lluvia.',
    },
    image: 'queluzGarden',
    body: {
      en: [
        'Monserrate Palace captivates with carved sandstone arches and lush botanical gardens. Official permits should be arranged well in advance so your preferred light window is protected.',
        'Queluz Palace charms with symmetrical rococo boxwood parterres and pale limestone balustrades evoking classic European royalty.',
        'Our studio handles permit coordination, timing strategy, and discreet photographer placement in both estates.',
      ],
      pt: [
        'O Palácio de Monserrate encanta pela simetria dos arcos em arenito e pelos jardins exóticos. As licenças oficiais devem ser tratadas com antecedência.',
        'O Palácio de Queluz conquista pelos jardins rococó simétricos e balaustradas de calcário com elegância clássica.',
        'Nossa equipe conduz todas as autorizações, horários e posicionamento discreto da fotografia.',
      ],
      es: [
        'El Palacio de Monserrate cautiva con arcos de arenisca tallada y jardines botánicos exuberantes. Conviene gestionar el permiso oficial con antelación.',
        'El Palacio de Queluz enamora con parterres rococó simétricos y balaustradas de piedra caliza de elegancia real clásica.',
        'Nuestro estudio se ocupa de los permisos, el horario óptimo y la ubicación discreta del fotógrafo en ambos palacios.',
      ],
    },
  },
  {
    slug: 'proposal-yacht-lisbon-guide',
    category: { en: 'Experiences', pt: 'Experiências', es: 'Experiencias' },
    date: { en: 'Guide', pt: 'Guia', es: 'Guía' },
    readTime: { en: '3 min read', pt: '3 min de leitura', es: '3 min de lectura' },
    title: {
      en: 'Planning a private yacht proposal on the Tagus River',
      pt: 'Como planejar um pedido em iate privado no rio Tejo',
      es: 'Cómo planear una pedida en yate privado en el río Tajo',
    },
    excerpt: {
      en: 'Timing the sunset sail, discreet styling on deck, and how to hide the ring onboard.',
      pt: 'Horário do pôr do sol, decoração discreta no convés e como esconder o anel.',
      es: 'Horario del atardecer, decoración discreta en cubierta y cómo esconder el anillo.',
    },
    image: 'yachtLisbon',
    body: {
      en: [
        'Boarding a private sailing yacht in Lisbon gives you complete seclusion while gliding past centuries-old monuments washed in sunset light.',
        'We coordinate with the skipper to position the yacht smoothly for the ideal backdrop before you move to the bow with champagne and white roses.',
        'Keep the ring safely in a slim box inside your jacket or let our coordinator discreetly stow it onboard beforehand.',
      ],
      pt: [
        'Embarcar em um veleiro privado em Lisboa garante privacidade total enquanto a cidade histórica se ilumina ao pôr do sol.',
        'Combinamos com o capitão o ângulo exato para o momento do pedido na proa com champanhe e rosas brancas.',
        'Recomendamos viajar com o anel em estojo fino ou entregá-lo previamente à nossa equipe.',
      ],
      es: [
        'Navegar en un velero privado en Lisboa garantiza intimidad absoluta frente a los monumentos bañados en luz dorada.',
        'Coordinamos con el patrón el ángulo exacto antes de pasar a la proa con champán y rosas blancas.',
        'Guarda el anillo en un estuche fino o confíalo previamente a nuestro equipo para prepararlo a bordo.',
      ],
    },
  },
  {
    slug: 'travelling-with-engagement-ring',
    category: { en: 'Advice', pt: 'Dicas', es: 'Consejos' },
    date: { en: 'Guide', pt: 'Guia', es: 'Guía' },
    readTime: { en: '3 min read', pt: '3 min de leitura', es: '3 min de lectura' },
    title: {
      en: 'How to travel discreetly with an engagement ring',
      pt: 'Como viajar com o anel de noivado sem estragar a surpresa',
      es: 'Cómo viajar discretamente con el anillo de compromiso',
    },
    excerpt: {
      en: 'Airport carry-on habits, slim travel boxes, and keeping your secret safe until sunset.',
      pt: 'Dicas de bagagem de mão, caixas finas e como manter o segredo até o pôr do sol.',
      es: 'Consejos para el equipaje de mano, estuches finos y cómo guardar el secreto hasta el atardecer.',
    },
    image: 'storyRooftop',
    body: {
      en: [
        'Always carry your engagement ring in your hand luggage inside a secure zipped pocket — never inside checked bags.',
        'Bulky traditional ring boxes can stand out beneath tailored linen clothing. A slim travel box helps preserve the surprise effortlessly.',
        'If you prefer, our Lisbon producer can collect the ring before the proposal and stage it discreetly inside your private floral setting.',
      ],
      pt: [
        'Leve o anel sempre na bagagem de mão em bolso interno com zíper — nunca na mala despachada.',
        'Caixas tradicionais costumam marcar no bolso. Um estojo fino preserva o segredo com leveza.',
        'Se preferir, nossa equipe em Lisboa pode receber e posicionar o anel com segurança na decoração antes da sua chegada.',
      ],
      es: [
        'Lleva siempre el anillo en el equipaje de mano dentro de un bolsillo con cremallera, nunca facturado.',
        'Los estuches tradicionales suelen abultar bajo la ropa ligera. Una caja plana protege mejor la sorpresa.',
        'Si lo prefieres, nuestro equipo en Lisboa puede recoger el anillo y colocarlo con discreción en la decoración antes de vuestra llegada.',
      ],
    },
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-rain',
    question: {
      en: 'What happens if it rains on our proposal date?',
      pt: 'E se chover no dia do pedido?',
      es: '¿Qué ocurre si llueve el día de la pedida?',
    },
    answer: {
      en: 'We closely track weather forecasts and look for clear timing windows throughout the day so your proposal goes ahead seamlessly. For private rooftops and palaces, sheltered Plan B areas are prepared in advance.',
      pt: 'Acompanhamos a previsão do tempo e buscamos janelas abertas ao longo do dia para que o pedido aconteça com tranquilidade. Em rooftops privados e palácios, mantemos opções cobertas de plano B.',
      es: 'Seguimos de cerca el pronóstico para encontrar ventanas despejadas durante el día. En terrazas privadas y palacios preparamos con antelación un Plan B cubierto.',
    },
  },
  {
    id: 'faq-payment',
    question: {
      en: 'How do booking and deposits work?',
      pt: 'Como funcionam reserva e pagamento?',
      es: '¿Cómo funcionan la reserva y el pago?',
    },
    answer: {
      en: 'Once you select your date, location, and collection, a 50% non-refundable prepayment secures your reservation via international bank transfer (IBAN), PayPal, or Revolut. The remaining 50% is paid the day before the event.',
      pt: 'Após escolher data, local e coleção, um sinal de 50% garante a reserva via transferência internacional (IBAN), PayPal ou Revolut. Os 50% restantes são pagos na véspera do pedido.',
      es: 'Una vez elegidos fecha, lugar y colección, un depósito del 50% confirma la reserva mediante transferencia (IBAN), PayPal o Revolut. El 50% restante se abona el día anterior.',
    },
  },
  {
    id: 'faq-ring',
    question: {
      en: 'How can I hide the ring without spoiling the surprise?',
      pt: 'Como esconder o anel sem estragar a surpresa?',
      es: '¿Cómo puedo esconder el anillo sin arruinar la sorpresa?',
    },
    answer: {
      en: 'Keep the ring in your carry-on bag and opt for a slim box. We also share a believable cover story and exact minute-by-minute arrival plan roughly one week prior.',
      pt: 'Mantenha o anel na bagagem de mão e prefira um estojo fino. Uma semana antes enviamos um roteiro completo com horário exato e dicas discretas.',
      es: 'Lleva el anillo en tu equipaje de mano en un estuche fino. Una semana antes enviamos una coartada creíble y el plan minuto a minuto.',
    },
  },
  {
    id: 'faq-advance',
    question: {
      en: 'How far in advance should we enquire?',
      pt: 'Com quanta antecedência devo reservar?',
      es: '¿Con cuánta antelación conviene reservar?',
    },
    answer: {
      en: 'For Sintra palaces requiring official permits, 4–8 weeks is ideal. For Lisbon rooftops, coastal beaches, and private yachts, we often coordinate unforgettable proposals on shorter notice subject to availability.',
      pt: 'Para palácios de Sintra que exigem licença oficial, o ideal é entre 4 e 8 semanas. Para rooftops, praias e iates privados, também atendemos prazos mais curtos conforme disponibilidade.',
      es: 'Para palacios de Sintra que requieren permiso oficial, lo ideal son 4–8 semanas. Para terrazas, playas y yates privados, también coordinamos plazos más cortos según disponibilidad.',
    },
  },
  {
    id: 'faq-custom',
    question: {
      en: 'Can we customise florals, song choice, and names?',
      pt: 'Posso personalizar flores, música e detalhes?',
      es: '¿Podemos personalizar flores, canción y detalles?',
    },
    answer: {
      en: 'Yes. After booking, we collect personal details including names, your preferred bouquet palette, and your special song so the experience feels unmistakably yours.',
      pt: 'Sim. Após a reserva, alinhamos nomes, preferências de buquê e a música especial do casal para que o momento tenha a sua identidade.',
      es: 'Sí. Tras reservar, recopilamos vuestros nombres, paleta floral preferida y canción especial para que la experiencia sea totalmente vuestra.',
    },
  },
];
