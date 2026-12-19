import { MediaAssetKey } from './assets';
import { BilingualText } from './content';

export interface InstagramGallerySlide {
  label: string;
  url: string;
  embedUrl: string;
  poster: MediaAssetKey;
  posterPosition?: string;
}

export interface InstagramGallerySeries {
  id: string;
  shortcode: string;
  title: BilingualText;
  location: BilingualText;
  category: BilingualText;
  hasTransition: boolean;
  slides: InstagramGallerySlide[];
}

/**
 * Expanded official Instagram gallery series (singles + multi-slide transitions).
 */
export const INSTAGRAM_GALLERY_SERIES: InstagramGallerySeries[] = [
  {
    id: 'gal-DgN-iHwkURa',
    shortcode: 'DgN-iHwkURa',
    title: {
      en: 'Editorial Moment I',
      pt: 'Momento Editorial I',
      es: 'Momento Editorial I',
    },
    location: { en: 'Portugal', pt: 'Portugal', es: 'Portugal' },
    category: {
      en: 'Instagram Gallery',
      pt: 'Galeria Instagram',
      es: 'Galería Instagram',
    },
    hasTransition: false,
    slides: [
      {
        label: '01',
        url: 'https://www.instagram.com/p/DgN-iHwkURa/?img_index=1',
        embedUrl: 'https://www.instagram.com/p/DgN-iHwkURa/embed/',
        poster: 'sunriseHero',
      },
    ],
  },
  {
    id: 'gal-Df-iV_lCtwt',
    shortcode: 'Df-iV_lCtwt',
    title: {
      en: 'Editorial Moment II',
      pt: 'Momento Editorial II',
      es: 'Momento Editorial II',
    },
    location: { en: 'Lisbon Coast', pt: 'Costa de Lisboa', es: 'Costa de Lisboa' },
    category: {
      en: 'Instagram Gallery',
      pt: 'Galeria Instagram',
      es: 'Galería Instagram',
    },
    hasTransition: false,
    slides: [
      {
        label: '01',
        url: 'https://www.instagram.com/p/Df-iV_lCtwt/?img_index=1',
        embedUrl: 'https://www.instagram.com/p/Df-iV_lCtwt/embed/',
        poster: 'sunriseFloral',
      },
    ],
  },
  {
    id: 'gal-DfIbQXdjuDI',
    shortcode: 'DfIbQXdjuDI',
    title: {
      en: 'Editorial Moment III',
      pt: 'Momento Editorial III',
      es: 'Momento Editorial III',
    },
    location: { en: 'Sintra, Portugal', pt: 'Sintra, Portugal', es: 'Sintra, Portugal' },
    category: {
      en: 'Palace Gardens',
      pt: 'Jardins do Palácio',
      es: 'Jardines del Palacio',
    },
    hasTransition: false,
    slides: [
      {
        label: '01',
        url: 'https://www.instagram.com/p/DfIbQXdjuDI/?img_index=1',
        embedUrl: 'https://www.instagram.com/p/DfIbQXdjuDI/embed/',
        poster: 'queluzGarden',
      },
    ],
  },
  {
    id: 'gal-DefFfIoCL9X',
    shortcode: 'DefFfIoCL9X',
    title: {
      en: 'Editorial Moment IV',
      pt: 'Momento Editorial IV',
      es: 'Momento Editorial IV',
    },
    location: { en: 'Lisbon, Portugal', pt: 'Lisboa, Portugal', es: 'Lisboa, Portugal' },
    category: {
      en: 'Rooftop Terrace',
      pt: 'Terraço Privado',
      es: 'Terraza Privada',
    },
    hasTransition: false,
    slides: [
      {
        label: '01',
        url: 'https://www.instagram.com/p/DefFfIoCL9X/?img_index=1',
        embedUrl: 'https://www.instagram.com/p/DefFfIoCL9X/embed/',
        poster: 'heroLisbon',
      },
    ],
  },
  {
    id: 'gal-DePvgmiCvHJ',
    shortcode: 'DePvgmiCvHJ',
    title: {
      en: 'Editorial Moment V',
      pt: 'Momento Editorial V',
      es: 'Momento Editorial V',
    },
    location: { en: 'Cascais Coast', pt: 'Costa de Cascais', es: 'Costa de Cascais' },
    category: { en: 'Oceanfront', pt: 'Beira-Mar', es: 'Frente al Mar' },
    hasTransition: false,
    slides: [
      {
        label: '01',
        url: 'https://www.instagram.com/p/DePvgmiCvHJ/?img_index=1',
        embedUrl: 'https://www.instagram.com/p/DePvgmiCvHJ/embed/',
        poster: 'cascaisBeach',
      },
    ],
  },
  {
    id: 'gal-DdcZlbOjhYm',
    shortcode: 'DdcZlbOjhYm',
    title: {
      en: 'Carousel Series · DdcZlbOjhYm',
      pt: 'Série com Transição · DdcZlbOjhYm',
      es: 'Serie con Transición · DdcZlbOjhYm',
    },
    location: { en: 'Sintra, Portugal', pt: 'Sintra, Portugal', es: 'Sintra, Portugal' },
    category: {
      en: 'Transition · 2 Frames',
      pt: 'Transição · 2 Fotos',
      es: 'Transición · 2 Fotos',
    },
    hasTransition: true,
    slides: [
      {
        label: '1',
        url: 'https://www.instagram.com/p/DdcZlbOjhYm/?img_index=1',
        embedUrl: 'https://www.instagram.com/p/DdcZlbOjhYm/embed/',
        poster: 'monserrateSintra',
      },
      {
        label: '2',
        url: 'https://www.instagram.com/p/DdcZlbOjhYm/?img_index=2',
        embedUrl: 'https://www.instagram.com/p/DdcZlbOjhYm/embed/',
        poster: 'reelVertical',
      },
    ],
  },
  {
    id: 'gal-DcGoQhviv8b',
    shortcode: 'DcGoQhviv8b',
    title: {
      en: 'Carousel Series · DcGoQhviv8b',
      pt: 'Série com Transição · DcGoQhviv8b',
      es: 'Serie con Transición · DcGoQhviv8b',
    },
    location: { en: 'Lisbon, Portugal', pt: 'Lisboa, Portugal', es: 'Lisboa, Portugal' },
    category: {
      en: 'Transition · 4 Frames',
      pt: 'Transição · 4 Fotos',
      es: 'Transición · 4 Fotos',
    },
    hasTransition: true,
    slides: [
      {
        label: '1',
        url: 'https://www.instagram.com/p/DcGoQhviv8b/?img_index=1',
        embedUrl: 'https://www.instagram.com/p/DcGoQhviv8b/embed/',
        poster: 'heroLisbon',
      },
      {
        label: '2',
        url: 'https://www.instagram.com/p/DcGoQhviv8b/?img_index=2',
        embedUrl: 'https://www.instagram.com/p/DcGoQhviv8b/embed/',
        poster: 'storyRooftop',
      },
      {
        label: '3',
        url: 'https://www.instagram.com/p/DcGoQhviv8b/?img_index=3',
        embedUrl: 'https://www.instagram.com/p/DcGoQhviv8b/embed/',
        poster: 'sunriseHero',
      },
      {
        label: '4',
        url: 'https://www.instagram.com/p/DcGoQhviv8b/?img_index=4',
        embedUrl: 'https://www.instagram.com/p/DcGoQhviv8b/embed/',
        poster: 'sunriseFloral',
      },
    ],
  },
  {
    id: 'gal-DcGrDumioj2',
    shortcode: 'DcGrDumioj2',
    title: {
      en: 'Carousel Series · DcGrDumioj2',
      pt: 'Série com Transição · DcGrDumioj2',
      es: 'Serie con Transición · DcGrDumioj2',
    },
    location: { en: 'Tagus River', pt: 'Rio Tejo', es: 'Río Tajo' },
    category: {
      en: 'Transition · 3 Frames',
      pt: 'Transição · 3 Fotos',
      es: 'Transición · 3 Fotos',
    },
    hasTransition: true,
    slides: [
      {
        label: '1',
        url: 'https://www.instagram.com/p/DcGrDumioj2/?img_index=1',
        embedUrl: 'https://www.instagram.com/p/DcGrDumioj2/embed/',
        poster: 'yachtLisbon',
      },
      {
        label: '2',
        url: 'https://www.instagram.com/p/DcGrDumioj2/?img_index=2',
        embedUrl: 'https://www.instagram.com/p/DcGrDumioj2/embed/',
        poster: 'azenhasSunset',
      },
      {
        label: '3',
        url: 'https://www.instagram.com/p/DcGrDumioj2/?img_index=3',
        embedUrl: 'https://www.instagram.com/p/DcGrDumioj2/embed/',
        poster: 'cascaisBeach',
      },
    ],
  },
  {
    id: 'gal-Db8z9SPDqAI',
    shortcode: 'Db8z9SPDqAI',
    title: {
      en: 'Carousel Series · Db8z9SPDqAI',
      pt: 'Série com Transição · Db8z9SPDqAI',
      es: 'Serie con Transición · Db8z9SPDqAI',
    },
    location: { en: 'Sintra Estates', pt: 'Palácios de Sintra', es: 'Palacios de Sintra' },
    category: {
      en: 'Transition · 3 Frames',
      pt: 'Transição · 3 Fotos',
      es: 'Transición · 3 Fotos',
    },
    hasTransition: true,
    slides: [
      {
        label: '1',
        url: 'https://www.instagram.com/p/Db8z9SPDqAI/?img_index=1',
        embedUrl: 'https://www.instagram.com/p/Db8z9SPDqAI/embed/',
        poster: 'palaceDinner',
      },
      {
        label: '2',
        url: 'https://www.instagram.com/p/Db8z9SPDqAI/?img_index=2',
        embedUrl: 'https://www.instagram.com/p/Db8z9SPDqAI/embed/',
        poster: 'queluzGarden',
      },
      {
        label: '2*',
        url: 'https://www.instagram.com/p/Db8whpNDrNt/?img_index=2',
        embedUrl: 'https://www.instagram.com/p/Db8whpNDrNt/embed/',
        poster: 'monserrateSintra',
      },
    ],
  },
  {
    id: 'gal-DbyIrfVijmF',
    shortcode: 'DbyIrfVijmF',
    title: {
      en: 'Carousel Series · DbyIrfVijmF',
      pt: 'Série com Transição · DbyIrfVijmF',
      es: 'Serie con Transición · DbyIrfVijmF',
    },
    location: { en: 'Atlantic Coast', pt: 'Costa Atlântica', es: 'Costa Atlántica' },
    category: {
      en: 'Transition · 3 Frames',
      pt: 'Transição · 3 Fotos',
      es: 'Transición · 3 Fotos',
    },
    hasTransition: true,
    slides: [
      {
        label: '1',
        url: 'https://www.instagram.com/p/DbyIrfVijmF/?img_index=1',
        embedUrl: 'https://www.instagram.com/p/DbyIrfVijmF/embed/',
        poster: 'azenhasSunset',
      },
      {
        label: '2',
        url: 'https://www.instagram.com/p/DbyIrfVijmF/?img_index=2',
        embedUrl: 'https://www.instagram.com/p/DbyIrfVijmF/embed/',
        poster: 'cascaisBeach',
        posterPosition: 'object-right',
      },
      {
        label: '3',
        url: 'https://www.instagram.com/p/DbyIrfVijmF/?img_index=3',
        embedUrl: 'https://www.instagram.com/p/DbyIrfVijmF/embed/',
        poster: 'sunriseFloral',
      },
    ],
  },
  {
    id: 'gal-DbtOjhiijat',
    shortcode: 'DbtOjhiijat',
    title: {
      en: 'Carousel Series · DbtOjhiijat',
      pt: 'Série com Transição · DbtOjhiijat',
      es: 'Serie con Transición · DbtOjhiijat',
    },
    location: { en: 'Lisbon, Portugal', pt: 'Lisboa, Portugal', es: 'Lisboa, Portugal' },
    category: {
      en: 'Transition · 2 Frames',
      pt: 'Transição · 2 Fotos',
      es: 'Transición · 2 Fotos',
    },
    hasTransition: true,
    slides: [
      {
        label: '1',
        url: 'https://www.instagram.com/p/DbtOjhiijat/?img_index=1',
        embedUrl: 'https://www.instagram.com/p/DbtOjhiijat/embed/',
        poster: 'storyRooftop',
      },
      {
        label: '3',
        url: 'https://www.instagram.com/p/DbtOjhiijat/?img_index=3',
        embedUrl: 'https://www.instagram.com/p/DbtOjhiijat/embed/',
        poster: 'heroLisbon',
      },
    ],
  },
  {
    id: 'gal-DayJEIljsib',
    shortcode: 'DayJEIljsib',
    title: {
      en: 'Carousel Series · DayJEIljsib',
      pt: 'Série com Transição · DayJEIljsib',
      es: 'Serie con Transición · DayJEIljsib',
    },
    location: { en: 'Portugal', pt: 'Portugal', es: 'Portugal' },
    category: {
      en: 'Transition · 3 Frames',
      pt: 'Transição · 3 Fotos',
      es: 'Transición · 3 Fotos',
    },
    hasTransition: true,
    slides: [
      {
        label: '1',
        url: 'https://www.instagram.com/p/DayJEIljsib/?img_index=1',
        embedUrl: 'https://www.instagram.com/p/DayJEIljsib/embed/',
        poster: 'sunriseHero',
      },
      {
        label: '2',
        url: 'https://www.instagram.com/p/DayJEIljsib/?img_index=2',
        embedUrl: 'https://www.instagram.com/p/DayJEIljsib/embed/',
        poster: 'palaceDinner',
      },
      {
        label: '3',
        url: 'https://www.instagram.com/p/DayJEIljsib/?img_index=3',
        embedUrl: 'https://www.instagram.com/p/DayJEIljsib/embed/',
        poster: 'yachtLisbon',
      },
    ],
  },
];
