import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { TimeStrip } from '../components/TimeStrip';
import { CopyEmailCard } from '../components/CopyEmailCard';

const HERO_BADGE = 'ID';
const HERO_DOMAIN = 'stablenight.com';
const HERO_PHRASE_1 = 'One unified identity';
const HERO_PROFILES = ['instagram', 'bsky', 'youtube', 'anime', 'x', 'webnovel', 'goodreads', 'discord', 'And more.'];
const HERO_PHRASE_2 = 'All verified here.';

const SEARCH_INTRO = 'Looking for our official ID?';
const SEARCH_DOMAIN = 'stablenight.com';
const SEARCH_TAILS = [
  'add any handle after the slash.',
  'need our Instagram?',
  'instagram',
  'or reading our stories?',
  'goodreads',
  'webnovel',
  'youtube',
  'every official profile, verified in one place.',
];

export function IdPage() {
  const { t, navigate } = useApp();

  // Typewriter Hero state
  const [typedMain, setTypedMain] = useState('');
  const [typedSub, setTypedSub] = useState('');
  const [isHeroSlash, setIsHeroSlash] = useState(false);

  // Searchline state
  const [searchMain, setSearchMain] = useState('');
  const [searchSlash, setSearchSlash] = useState(false);
  const [searchTail, setSearchTail] = useState('');

  const linkMapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      setTypedMain(HERO_DOMAIN);
      setIsHeroSlash(true);
      setTypedSub('');
      return;
    }

    let cancelled = false;
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        window.setTimeout(resolve, ms);
      });

    async function typeInto(setter: React.Dispatch<React.SetStateAction<string>>, text: string, baseSpeed: number) {
      for (let i = 0; i < text.length; i++) {
        if (cancelled) return;
        const ch = text[i];
        setter((prev) => prev + ch);
        await wait(baseSpeed + Math.random() * baseSpeed * 0.4);
      }
    }

    async function deleteFrom(setter: React.Dispatch<React.SetStateAction<string>>, length: number, baseSpeed: number) {
      for (let i = 0; i < length; i++) {
        if (cancelled) return;
        setter((prev) => prev.slice(0, -1));
        await wait(baseSpeed);
      }
    }

    async function run() {
      await wait(450);
      while (!cancelled) {
        await typeInto(setTypedMain, HERO_BADGE, 140);
        await wait(1150);
        await deleteFrom(setTypedMain, HERO_BADGE.length, 70);
        await wait(280);

        await typeInto(setTypedMain, HERO_DOMAIN, 75);
        await wait(450);
        if (cancelled) return;
        setIsHeroSlash(true);
        await wait(450);

        await typeInto(setTypedSub, HERO_PHRASE_1, 65);
        await wait(1200);
        await deleteFrom(setTypedSub, HERO_PHRASE_1.length, 32);
        await wait(250);

        for (const profile of HERO_PROFILES) {
          await typeInto(setTypedSub, profile, 62);
          await wait(550);
          await deleteFrom(setTypedSub, profile.length, 30);
          await wait(180);
        }

        await typeInto(setTypedSub, HERO_PHRASE_2, 85);
        await wait(1400);
        await deleteFrom(setTypedSub, HERO_PHRASE_2.length, 40);
        await wait(280);

        if (cancelled) return;
        setIsHeroSlash(false);
        await wait(420);
        await deleteFrom(setTypedMain, HERO_DOMAIN.length, 42);
        await wait(700);
      }
    }

    run();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      setSearchMain(SEARCH_DOMAIN);
      setSearchSlash(true);
      setSearchTail('every official profile, verified in one place.');
      return;
    }

    let cancelled = false;
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        window.setTimeout(resolve, ms);
      });

    async function typeInto(setter: React.Dispatch<React.SetStateAction<string>>, text: string, baseSpeed: number) {
      for (let i = 0; i < text.length; i++) {
        if (cancelled) return;
        const ch = text[i];
        setter((prev) => prev + ch);
        await wait(baseSpeed + Math.random() * baseSpeed * 0.4);
      }
    }

    async function deleteFrom(setter: React.Dispatch<React.SetStateAction<string>>, length: number, baseSpeed: number) {
      for (let i = 0; i < length; i++) {
        if (cancelled) return;
        setter((prev) => prev.slice(0, -1));
        await wait(baseSpeed);
      }
    }

    async function run() {
      await wait(600);
      while (!cancelled) {
        await typeInto(setSearchMain, SEARCH_INTRO, 65);
        await wait(1500);
        await deleteFrom(setSearchMain, SEARCH_INTRO.length, 28);
        await wait(320);

        await typeInto(setSearchMain, SEARCH_DOMAIN, 55);
        await wait(550);

        if (cancelled) return;
        setSearchSlash(true);
        await wait(650);

        for (const tail of SEARCH_TAILS) {
          await typeInto(setSearchTail, tail, 45);
          await wait(1500);
          await deleteFrom(setSearchTail, tail.length, 24);
          await wait(280);
        }

        if (cancelled) return;
        setSearchSlash(false);
        await wait(450);
        await deleteFrom(setSearchMain, SEARCH_DOMAIN.length, 40);
        await wait(800);
      }
    }

    run();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const map = linkMapRef.current;
    if (!map) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cards = Array.from(map.querySelectorAll<HTMLElement>('.g-card'));
    if (!cards.length || reduceMotion) return;

    if (!('IntersectionObserver' in window)) {
      cards.forEach((c) => c.classList.remove('is-pending'));
      return;
    }

    cards.forEach((card, i) => {
      card.style.setProperty('--card-index', String(i));
      card.classList.add('is-pending');
    });

    const revealCard = (card: HTMLElement) => {
      card.classList.remove('is-pending');
      card.classList.add('is-in');
      const handler = () => {
        card.classList.remove('is-in');
        card.style.removeProperty('--card-index');
        card.removeEventListener('animationend', handler);
      };
      card.addEventListener('animationend', handler);
    };

    const io = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          revealCard(entry.target as HTMLElement);
          obs.unobserve(entry.target);
        }
      },
      { threshold: 0.05, rootMargin: '120px 0px 60px 0px' }
    );

    cards.forEach((c) => io.observe(c));

    // Failsafe for app browsers (Instagram/Discord webviews) where scroll events can stall
    const fallbackTimer = window.setTimeout(() => {
      cards.forEach((c) => {
        if (c.classList.contains('is-pending')) {
          revealCard(c);
          io.unobserve(c);
        }
      });
    }, 850);

    return () => {
      window.clearTimeout(fallbackTimer);
      io.disconnect();
    };
  }, []);

  return (
    <>
      {/* ═══════════════════ HERO ═══════════════════ */}
      <section className="hero">
        <div className="hero__inner">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1 className="hero__title" aria-label="stablenight.com/">
            <span className="hero__main" id="typed-main" aria-hidden="true">
              {typedMain}
            </span>
            <span className={`hero__dot${isHeroSlash ? ' is-slash' : ''}`} id="hero-dot" aria-hidden="true" />
            <span className="hero__sub" id="typed-sub" aria-hidden="true">
              {typedSub}
            </span>
          </h1>
          <p className="hero__lede">{t.lede}</p>
          <div className="hero__cta">
            <a
              className="btn btn--primary"
              href="#gallery"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span>{t.cta_browse}</span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a
              className="btn btn--ghost"
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
            >
              <span>{t.cta_main}</span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 17L17 7M7 7h10v10" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════════════ FEATURED: DOCS (with waves) ═══════════════════ */}
      <section className="featured" id="docs">
        <div className="container">
          <div className="featured-wrap">
            <a className="featured-card" href="/doc.html">
              <div className="featured-card__bg" aria-hidden="true" />

              <div className="featured-card__waves" aria-hidden="true">
                <svg viewBox="0 0 1200 200" preserveAspectRatio="none">
                  <path
                    className="wave wave--3"
                    d="M0,140 C300,100 500,180 800,140 C1000,110 1100,160 1200,140 L1200,200 L0,200 Z"
                  />
                </svg>
                <svg viewBox="0 0 1200 200" preserveAspectRatio="none">
                  <path
                    className="wave wave--2"
                    d="M0,120 C300,80 500,160 800,120 C1000,90 1100,140 1200,120 L1200,200 L0,200 Z"
                  />
                </svg>
                <svg viewBox="0 0 1200 200" preserveAspectRatio="none">
                  <path
                    className="wave wave--1"
                    d="M0,100 C200,60 400,140 600,100 C800,60 1000,140 1200,100 L1200,200 L0,200 Z"
                  />
                </svg>
              </div>

              <div className="featured-card__content">
                <div className="featured-card__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="m2 17 10 5 10-5" />
                    <path d="m2 12 10 5 10-5" />
                  </svg>
                </div>
                <span className="featured-card__category">{t.tag_docs}</span>
                <h2 className="featured-card__title">{t.link_docs}</h2>
                <p className="featured-card__meta">stablenight.com/doc</p>
              </div>

              <div className="featured-card__arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════════════ GALLERY — LINK MAP ═══════════════════ */}
      <section className="gallery" id="gallery">
        <div className="container">
          <header className="gallery__header">
            <div>
              <p className="gallery__eyebrow">{t.gallery_eyebrow}</p>
              <h2 className="gallery__title">{t.gallery_title}</h2>
            </div>
          </header>
          <p className="gallery__hint">{t.gallery_hint}</p>

          <p className="searchline" aria-hidden="true">
            <span className="searchline__main" id="searchline-main">
              {searchMain}
            </span>
            <span className={`searchline__slash${searchSlash ? ' is-visible' : ''}`} id="searchline-slash">
              /
            </span>
            <span className="searchline__tail" id="searchline-tail">
              {searchTail}
            </span>
            <span className="searchline__caret" id="searchline-caret" />
          </p>
        </div>

        <div className="link-map" id="link-map" ref={linkMapRef}>
          <a className="g-card" data-brand="instagram" href="/instagram" target="_blank" rel="noopener">
            <span className="g-card__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </span>
            <span className="g-card__label">{t.link_instagram}</span>
          </a>

          <a className="g-card" data-brand="youtube" href="/youtube" target="_blank" rel="noopener">
            <span className="g-card__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </span>
            <span className="g-card__label">{t.link_youtube}</span>
          </a>

          <a className="g-card" data-brand="facebook" href="/facebook" target="_blank" rel="noopener">
            <span className="g-card__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </span>
            <span className="g-card__label">{t.link_facebook}</span>
          </a>

          <a className="g-card" data-brand="bsky" href="/bsky" target="_blank" rel="noopener">
            <span className="g-card__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 3.08 0 3.768c0 .69.378 5.65.624 6.479.815 2.736 3.713 3.66 6.383 3.364.136-.02.275-.039.415-.056-.138.022-.276.04-.415.056-3.912.58-7.387 2.005-2.83 7.078 5.013 5.19 6.87-1.113 7.823-4.308.953 3.195 2.05 9.271 7.733 4.308 4.267-4.308 1.172-6.498-2.74-7.078a8.741 8.741 0 0 1-.415-.056c.14.017.279.036.415.056 2.67.297 5.568-.628 6.383-3.364.246-.828.624-5.79.624-6.478 0-.69-.139-1.861-.902-2.206-.659-.298-1.664-.62-4.3 1.24C16.046 4.748 13.087 8.687 12 10.8Z" />
              </svg>
            </span>
            <span className="g-card__label">{t.link_bsky}</span>
          </a>

          <a className="g-card" data-brand="anime" href="/anime" target="_blank" rel="noopener">
            <span className="g-card__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="15" x="2" y="7" rx="2" ry="2" />
                <polyline points="17 2 12 7 7 2" />
              </svg>
            </span>
            <span className="g-card__label">{t.link_anime}</span>
          </a>

          <a className="g-card" data-brand="goodreads" href="/goodreads" target="_blank" rel="noopener">
            <span className="g-card__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
            </span>
            <span className="g-card__label">{t.link_goodreads}</span>
          </a>

          <a className="g-card" data-brand="webnovel" href="/webnovel" target="_blank" rel="noopener">
            <span className="g-card__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
              </svg>
            </span>
            <span className="g-card__label">{t.link_webnovel}</span>
          </a>
        </div>
      </section>

      <TimeStrip targetRoute="/" />

      <section className="contact" id="contact">
        <div className="container">
          <CopyEmailCard />
        </div>
      </section>
    </>
  );
}
