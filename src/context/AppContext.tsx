import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';

export type Locale = 'pt' | 'en' | 'es';

export type RoutePath =
  | '/'
  | '/pacotes'
  | '/locais'
  | '/portfolio'
  | '/sobre'
  | '/blog';

export interface InquiryPrefill {
  packageId?: string;
  destination?: string;
  venueName?: string;
  style?: string;
}

export interface SavedInquiry {
  id: string;
  createdAt: string;
  date: string;
  flexible: boolean;
  timeOfDay: string;
  destination: string;
  style: string;
  packageId: string;
  addOns: string[];
  name: string;
  partnerName: string;
  email: string;
  whatsapp: string;
  notes: string;
}

interface AppContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  route: RoutePath;
  articleSlug: string | null;
  navigate: (path: string) => void;
  inquiryOpen: boolean;
  inquiryPrefill: InquiryPrefill;
  openInquiry: (prefill?: InquiryPrefill) => void;
  closeInquiry: () => void;
  savedInquiries: SavedInquiry[];
  addSavedInquiry: (inquiry: Omit<SavedInquiry, 'id' | 'createdAt'>) => SavedInquiry;
}

const VALID_ROUTES: RoutePath[] = ['/', '/pacotes', '/locais', '/portfolio', '/sobre', '/blog'];

function parseLocation(pathname: string): { route: RoutePath; articleSlug: string | null } {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean.startsWith('/blog/')) {
    const slug = clean.slice('/blog/'.length);
    return { route: '/blog', articleSlug: slug || null };
  }
  if (VALID_ROUTES.includes(clean as RoutePath)) {
    return { route: clean as RoutePath, articleSlug: null };
  }
  return { route: '/', articleSlug: null };
}

const STORAGE_LOCALE_KEY = 'marryme_locale';
const STORAGE_INQUIRIES_KEY = 'marryme_inquiries';

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocaleState] = useState<Locale>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_LOCALE_KEY);
      if (saved === 'pt' || saved === 'es' || saved === 'en') return saved;
      return 'en';
    } catch {
      return 'en';
    }
  });

  const [locationState, setLocationState] = useState<{ route: RoutePath; articleSlug: string | null }>(() =>
    parseLocation(window.location.pathname)
  );

  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryPrefill, setInquiryPrefill] = useState<InquiryPrefill>({});

  const [savedInquiries, setSavedInquiries] = useState<SavedInquiry[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_INQUIRIES_KEY);
      return raw ? (JSON.parse(raw) as SavedInquiry[]) : [];
    } catch {
      return [];
    }
  });

  const getLangTag = (code: Locale) =>
    code === 'pt' ? 'pt-PT' : code === 'es' ? 'es' : 'en';

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    document.documentElement.lang = getLangTag(next);
    try {
      window.localStorage.setItem(STORAGE_LOCALE_KEY, next);
    } catch {
      // ignore storage quota errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = getLangTag(locale);
  }, [locale]);

  useEffect(() => {
    const onPopState = () => {
      setLocationState(parseLocation(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((path: string) => {
    const next = parseLocation(path);
    const targetUrl = next.articleSlug ? `/blog/${next.articleSlug}` : next.route;
    if (window.location.pathname !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
    setLocationState(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openInquiry = useCallback((prefill?: InquiryPrefill) => {
    setInquiryPrefill(prefill ?? {});
    setInquiryOpen(true);
  }, []);

  const closeInquiry = useCallback(() => {
    setInquiryOpen(false);
  }, []);

  const addSavedInquiry = useCallback((inquiry: Omit<SavedInquiry, 'id' | 'createdAt'>): SavedInquiry => {
    const created: SavedInquiry = {
      ...inquiry,
      id: `MM-${Date.now().toString(36).toUpperCase().slice(-5)}`,
      createdAt: new Date().toISOString(),
    };
    setSavedInquiries((prev) => {
      const updated = [created, ...prev].slice(0, 10);
      try {
        window.localStorage.setItem(STORAGE_INQUIRIES_KEY, JSON.stringify(updated));
      } catch {
        // ignore storage errors
      }
      return updated;
    });
    return created;
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      locale,
      setLocale,
      route: locationState.route,
      articleSlug: locationState.articleSlug,
      navigate,
      inquiryOpen,
      inquiryPrefill,
      openInquiry,
      closeInquiry,
      savedInquiries,
      addSavedInquiry,
    }),
    [
      locale,
      setLocale,
      locationState,
      navigate,
      inquiryOpen,
      inquiryPrefill,
      openInquiry,
      closeInquiry,
      savedInquiries,
      addSavedInquiry,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
