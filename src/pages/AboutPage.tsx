import React from 'react';
import { useApp } from '../context/AppContext';
import heroStudioImg from '../assets/images/hero_night_studio_1796707639374.jpg';
import type { PageRoute } from '../data/i18n';

export function AboutPage() {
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
              <p className="eyebrow">{t.about_eyebrow}</p>
              <h1 className="page-hero__title">{t.about_title}</h1>
              <p className="page-hero__lede">{t.about_lede}</p>
              <div className="hero__cta">
                <a className="btn btn--primary" href="/id" onClick={(e) => handleNav(e, '/id')}>
                  <span>{t.home_cta_id}</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
                <a className="btn btn--ghost" href="/contact" onClick={(e) => handleNav(e, '/contact')}>
                  <span>{t.menu_contact}</span>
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
                alt="Stable Night late-hour studio desk"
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
              <p className="section-head__eyebrow">{t.about_pillars_eyebrow}</p>
              <h2 className="section-head__title">{t.about_pillars_title}</h2>
            </div>
          </div>
          <div className="pillars-grid">
            <article className="pillar-card">
              <p className="pillar-card__index">01 · ID.</p>
              <h3 className="pillar-card__title">One verified identity, zero dead ends</h3>
              <p className="pillar-card__body">
                ID. routes every official handle, writing platform, and documentation page straight back through stablenight.com so links stay predictable and permanent.
              </p>
            </article>
            <article className="pillar-card">
              <p className="pillar-card__index">02 · Books</p>
              <h3 className="pillar-card__title">Stories written without noise</h3>
              <p className="pillar-card__body">
                From short-form essays to ongoing serials on Webnovel and Inkitt, every piece is drafted late at night with care for pacing and voice.
              </p>
            </article>
            <article className="pillar-card">
              <p className="pillar-card__index">03 · Craft</p>
              <h3 className="pillar-card__title">Lightweight web first</h3>
              <p className="pillar-card__body">
                Accessible keyboard navigation, multi-language support (EN / ID / JA), and dual light/dark themes built on clean semantic markup.
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
