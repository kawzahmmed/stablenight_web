import React from 'react';
import { useApp } from '../context/AppContext';
import { TimeStrip } from '../components/TimeStrip';
import heroStudioImg from '../assets/images/hero_night_studio_1796707639374.jpg';
import type { PageRoute } from '../data/i18n';

export function HomePage() {
  const { t, navigate } = useApp();

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: PageRoute) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero__split">
            <div className="page-hero__copy">
              <p className="eyebrow">{t.home_eyebrow}</p>
              <h1 className="page-hero__title">{t.home_title}</h1>
              <p className="page-hero__lede">{t.home_lede}</p>
              <div className="hero__cta">
                <a className="btn btn--primary" href="/id" onClick={(e) => handleNav(e, '/id')}>
                  <span>{t.home_cta_id}</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
                <a className="btn btn--ghost" href="/books" onClick={(e) => handleNav(e, '/books')}>
                  <span>{t.home_cta_books}</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 17L17 7M7 7h10v10" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="page-hero__media">
              <img
                className="page-hero__img"
                src={heroStudioImg}
                alt="Minimalist creative desk lit by a warm lamp at dusk"
                referrerPolicy="no-referrer"
              />
              <div className="page-hero__caption">{t.home_caption}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="section-head__eyebrow">{t.home_dir_eyebrow}</p>
              <h2 className="section-head__title">{t.home_dir_title}</h2>
            </div>
          </div>

          <div className="subpage-grid">
            <a className="subpage-card subpage-card--id" href="/id" onClick={(e) => handleNav(e, '/id')}>
              <div className="subpage-card__top">
                <span className="subpage-card__meta">01 · Identity &amp; Links</span>
                <svg className="subpage-card__arrow" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 17L17 7M7 7h10v10" />
                </svg>
              </div>
              <div>
                <h3 className="subpage-card__title">
                  <span>{t.menu_id}</span>
                  <span className="brand__dot" aria-hidden="true" />
                </h3>
                <p className="subpage-card__desc">{t.home_card_id}</p>
              </div>
            </a>

            <a className="subpage-card" href="/books" onClick={(e) => handleNav(e, '/books')}>
              <div className="subpage-card__top">
                <span className="subpage-card__meta">{t.home_meta_books}</span>
                <svg className="subpage-card__arrow" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 17L17 7M7 7h10v10" />
                </svg>
              </div>
              <div>
                <h3 className="subpage-card__title">{t.menu_books}</h3>
                <p className="subpage-card__desc">{t.home_card_books}</p>
              </div>
            </a>

            <a className="subpage-card" href="/about" onClick={(e) => handleNav(e, '/about')}>
              <div className="subpage-card__top">
                <span className="subpage-card__meta">{t.home_meta_about}</span>
                <svg className="subpage-card__arrow" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 17L17 7M7 7h10v10" />
                </svg>
              </div>
              <div>
                <h3 className="subpage-card__title">{t.menu_about}</h3>
                <p className="subpage-card__desc">{t.home_card_about}</p>
              </div>
            </a>

            <a className="subpage-card" href="/contact" onClick={(e) => handleNav(e, '/contact')}>
              <div className="subpage-card__top">
                <span className="subpage-card__meta">04 · ink@stablenight.com</span>
                <svg className="subpage-card__arrow" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 17L17 7M7 7h10v10" />
                </svg>
              </div>
              <div>
                <h3 className="subpage-card__title">{t.menu_contact}</h3>
                <p className="subpage-card__desc">{t.home_card_contact}</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      <TimeStrip targetRoute="/id" />
    </>
  );
}
