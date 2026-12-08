import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import type { Lang, PageRoute } from '../data/i18n';

const LANG_OPTIONS: { code: Lang; label: string; name: string }[] = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'id', label: 'ID', name: 'Indonesia' },
  { code: 'ja', label: 'JA', name: '日本語' },
];

export function Navbar() {
  const { theme, toggleTheme, lang, setLang, t, route, navigate, menuOpen, toggleMenu } = useApp();
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeIdSection, setActiveIdSection] = useState('');
  const langPickerRef = useRef<HTMLDivElement>(null);
  const langToggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let queued = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(max > 0 ? (window.scrollY / max) * 100 : 0);
      queued = false;
    };
    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => window.removeEventListener('scroll', onScroll);
  }, [route, menuOpen]);

  useEffect(() => {
    if (route !== '/id' || !('IntersectionObserver' in window)) {
      setActiveIdSection('');
      return;
    }
    const ids = ['docs', 'gallery', 'time', 'contact'];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveIdSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [route]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (langPickerRef.current && !langPickerRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && langMenuOpen) {
        setLangMenuOpen(false);
        langToggleRef.current?.focus();
      }
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [langMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, target: PageRoute) => {
    e.preventDefault();
    navigate(target);
  };

  const handleHashClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      window.history.replaceState({}, '', `/id#${id}`);
    }
  };

  const ROUTE_ORDER: PageRoute[] = ['/', '/books', '/id', '/about', '/contact'];
  const isIdPage = route === '/id';
  const brandTitle =
    route === '/'
      ? 'Stable Night'
      : route === '/id'
        ? 'Id.'
        : route === '/books'
          ? t.menu_books
          : route === '/about'
            ? t.menu_about
            : t.menu_contact;

  const [displayedTitle, setDisplayedTitle] = useState(brandTitle);
  const [outgoingTitle, setOutgoingTitle] = useState<string | null>(null);
  const [swapSeq, setSwapSeq] = useState(0);
  const [swapDir, setSwapDir] = useState<'up' | 'down'>('up');
  const [slotWidth, setSlotWidth] = useState<number | null>(null);
  const prevRouteRef = useRef<PageRoute>(route);
  const swapTimerRef = useRef<number | null>(null);
  const slotRef = useRef<HTMLSpanElement>(null);
  const incomingRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (prevRouteRef.current !== route) {
      const prevIdx = ROUTE_ORDER.indexOf(prevRouteRef.current);
      const nextIdx = ROUTE_ORDER.indexOf(route);
      const dir = nextIdx >= prevIdx ? 'up' : 'down';
      const currentSlotW = slotRef.current?.getBoundingClientRect().width ?? null;

      prevRouteRef.current = route;
      setSwapDir(dir);
      setOutgoingTitle(displayedTitle);
      setDisplayedTitle(brandTitle);
      setSwapSeq((seq) => seq + 1);
      if (currentSlotW !== null) {
        setSlotWidth(currentSlotW);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            const nextW = incomingRef.current?.getBoundingClientRect().width;
            if (nextW) setSlotWidth(nextW);
          });
        });
      }

      if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
      swapTimerRef.current = window.setTimeout(() => {
        setOutgoingTitle(null);
        setSlotWidth(null);
      }, 560);
    } else if (brandTitle !== displayedTitle) {
      setDisplayedTitle(brandTitle);
    }
  }, [route, brandTitle, displayedTitle]);

  useEffect(() => {
    return () => {
      if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
    };
  }, []);

  return (
    <header className="nav">
      <div className="nav__inner">
        <a
          className="brand"
          href={route}
          aria-label={`${brandTitle} page`}
          onClick={(e) => handleNavClick(e, route)}
        >
          <span
            key={swapSeq > 0 ? `dot-${swapSeq}` : 'dot-init'}
            className={`brand__dot${swapSeq > 0 ? ' brand__dot--swap' : ''}`}
            aria-hidden="true"
          />
          <span
            ref={slotRef}
            className="brand__slot"
            data-dir={swapDir}
            style={slotWidth !== null ? { width: `${slotWidth}px` } : undefined}
          >
            {outgoingTitle !== null && (
              <span key={`out-${swapSeq}`} className="brand__name brand__name--out" aria-hidden="true">
                {outgoingTitle}
              </span>
            )}
            <span
              ref={incomingRef}
              key={swapSeq > 0 ? `in-${swapSeq}` : 'initial'}
              className={`brand__name${swapSeq > 0 ? ' brand__name--in' : ''}`}
            >
              {displayedTitle}
            </span>
          </span>
        </a>

        {isIdPage ? (
          <nav key="nav-id" className={`nav__links${swapSeq > 0 ? ' nav__links--swap' : ''}`} aria-label="Page sections">
            <a
              className={`nav__link${activeIdSection === 'docs' ? ' is-active' : ''}`}
              href="#docs"
              onClick={(e) => handleHashClick(e, 'docs')}
            >
              {t.nav_docs}
            </a>
            <a
              className={`nav__link${activeIdSection === 'gallery' ? ' is-active' : ''}`}
              href="#gallery"
              onClick={(e) => handleHashClick(e, 'gallery')}
            >
              {t.nav_gallery}
            </a>
            <a
              className={`nav__link${activeIdSection === 'time' ? ' is-active' : ''}`}
              href="#time"
              onClick={(e) => handleHashClick(e, 'time')}
            >
              {t.nav_time}
            </a>
            <a
              className={`nav__link${activeIdSection === 'contact' ? ' is-active' : ''}`}
              href="#contact"
              onClick={(e) => handleHashClick(e, 'contact')}
            >
              {t.nav_contact}
            </a>
          </nav>
        ) : (
          <nav key="nav-primary" className={`nav__links${swapSeq > 0 ? ' nav__links--swap' : ''}`} aria-label="Primary navigation">
            <a
              className={`nav__link${route === '/' ? ' is-active' : ''}`}
              href="/"
              aria-current={route === '/' ? 'page' : undefined}
              onClick={(e) => handleNavClick(e, '/')}
            >
              {t.menu_home}
            </a>
            <a
              className={`nav__link${route === '/books' ? ' is-active' : ''}`}
              href="/books"
              aria-current={route === '/books' ? 'page' : undefined}
              onClick={(e) => handleNavClick(e, '/books')}
            >
              {t.menu_books}
            </a>
            <a
              className="nav__link"
              href="/id"
              onClick={(e) => handleNavClick(e, '/id')}
            >
              {t.menu_id}
            </a>
            <a
              className={`nav__link${route === '/about' ? ' is-active' : ''}`}
              href="/about"
              aria-current={route === '/about' ? 'page' : undefined}
              onClick={(e) => handleNavClick(e, '/about')}
            >
              {t.menu_about}
            </a>
            <a
              className={`nav__link${route === '/contact' ? ' is-active' : ''}`}
              href="/contact"
              aria-current={route === '/contact' ? 'page' : undefined}
              onClick={(e) => handleNavClick(e, '/contact')}
            >
              {t.menu_contact}
            </a>
          </nav>
        )}

        <div className="nav__actions">
          {isIdPage && (
            <a className="nav__back" href="/" onClick={(e) => handleNavClick(e, '/')}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 12H5M11 18l-6-6 6-6" />
              </svg>
              <span>{t.nav_back}</span>
            </a>
          )}

          <div className="lang" id="lang-picker" ref={langPickerRef}>
            <button
              ref={langToggleRef}
              className="lang__trigger"
              type="button"
              id="lang-toggle"
              aria-haspopup="listbox"
              aria-expanded={langMenuOpen}
              aria-controls="lang-menu"
              aria-label={t.menu_lang_label}
              onClick={(e) => {
                e.stopPropagation();
                setLangMenuOpen((prev) => !prev);
              }}
            >
              <span className="lang__current" id="lang-current">
                {lang.toUpperCase()}
              </span>
              <svg className="lang__chevron" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>

            <div
              className={`lang__menu${langMenuOpen ? ' is-open' : ''}`}
              id="lang-menu"
              role="listbox"
              aria-label="Select language"
              aria-hidden={!langMenuOpen}
            >
              {LANG_OPTIONS.map((opt) => {
                const active = opt.code === lang;
                return (
                  <button
                    key={opt.code}
                    className={`lang__btn${active ? ' is-active' : ''}`}
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => {
                      setLang(opt.code);
                      setLangMenuOpen(false);
                    }}
                  >
                    <span className="lang__code">{opt.label}</span>
                    <span className="lang__name">{opt.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            className="theme-btn"
            type="button"
            id="theme-toggle"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={theme === 'dark'}
            onClick={toggleTheme}
          >
            <svg className="theme-btn__sun" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
            </svg>
            <svg className="theme-btn__moon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          </button>

          <button
            className="menu-btn"
            type="button"
            id="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={toggleMenu}
          >
            <svg className="menu-btn__icon menu-btn__icon--open" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 8h16M4 16h16" />
            </svg>
            <svg className="menu-btn__icon menu-btn__icon--close" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
            <span>{t.menu_btn}</span>
          </button>
        </div>
      </div>

      <div className="nav__progress" aria-hidden="true">
        <div className="nav__progress-bar" id="scroll-progress" style={{ width: `${scrollPct}%` }} />
      </div>
    </header>
  );
}
