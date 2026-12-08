import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';
import { I18N, PAGE_META, type Lang, type PageRoute, type TranslationDict } from '../data/i18n';

export type Theme = 'light' | 'dark';

interface AppContextValue {
  theme: Theme;
  toggleTheme: () => void;
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: TranslationDict;
  route: PageRoute;
  navigate: (to: PageRoute, hash?: string) => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  toggleMenu: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function normalizeRoute(pathname: string): PageRoute {
  const clean = pathname.replace(/\.html$/i, '').replace(/\/+$/, '') || '/';
  if (clean === '/index') return '/';
  if (clean === '/carbon') return '/id';
  if (clean === '/books' || clean === '/id' || clean === '/about' || clean === '/contact') {
    return clean;
  }
  return '/';
}

function getInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem('carbon-theme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore storage errors
  }
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

function getInitialLang(): Lang {
  try {
    const saved = localStorage.getItem('carbon-lang');
    if (saved === 'en' || saved === 'id' || saved === 'ja') return saved;
  } catch {
    // ignore storage errors
  }
  if (typeof navigator !== 'undefined') {
    const browser = (navigator.language || 'en').slice(0, 2).toLowerCase();
    if (browser === 'en' || browser === 'id' || browser === 'ja') return browser;
  }
  return 'en';
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [lang, setLangState] = useState<Lang>(getInitialLang);
  const [route, setRoute] = useState<PageRoute>(() => normalizeRoute(window.location.pathname));
  const [menuOpen, setMenuOpenState] = useState(false);
  const savedScrollY = useRef(0);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#08080a' : '#ffffff');
  }, [theme]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => {
      try {
        if (!localStorage.getItem('carbon-theme')) {
          setTheme(e.matches ? 'dark' : 'light');
        }
      } catch {
        // ignore
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: Theme = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('carbon-theme', next);
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    try {
      localStorage.setItem('carbon-lang', lang);
    } catch {
      // ignore
    }
  }, [lang]);

  const setLang = useCallback((nextLang: Lang) => {
    setLangState(nextLang);
  }, []);

  useEffect(() => {
    const meta = PAGE_META[route];
    document.title = meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', meta.description);
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
      setMenuOpenState(false);
      document.body.classList.remove('is-menu-open');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const setMenuOpen = useCallback((open: boolean) => {
    setMenuOpenState((prev) => {
      if (prev === open) return prev;
      if (open) {
        savedScrollY.current = window.scrollY;
        document.body.classList.add('is-menu-open');
        window.scrollTo(0, 0);
      } else {
        document.body.classList.remove('is-menu-open');
        window.scrollTo(0, savedScrollY.current);
      }
      return open;
    });
  }, []);

  const toggleMenu = useCallback(() => {
    setMenuOpen(!menuOpen);
  }, [menuOpen, setMenuOpen]);

  const navigate = useCallback((to: PageRoute, hash?: string) => {
    document.body.classList.remove('is-menu-open');
    setMenuOpenState(false);

    const targetUrl = hash ? `${to}${hash}` : to;
    if (window.location.pathname !== to || (hash && window.location.hash !== hash)) {
      window.history.pushState({}, '', targetUrl);
    }
    setRoute(to);

    requestAnimationFrame(() => {
      if (hash) {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo(0, 0);
    });
  }, []);

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        lang,
        setLang,
        t: I18N[lang],
        route,
        navigate,
        menuOpen,
        setMenuOpen,
        toggleMenu,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
