import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import type { PageRoute } from '../data/i18n';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface SocialLink {
  id: string;
  label: string;
  href: string;
  renderIcon: () => React.ReactNode;
}

const FOOTER_SOCIALS: SocialLink[] = [
  {
    id: 'bsky',
    label: 'Bluesky',
    href: '/bsky',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 3.08 0 3.768c0 .69.378 5.65.624 6.479.815 2.736 3.713 3.66 6.383 3.364.136-.02.275-.039.415-.056-.138.022-.276.04-.415.056-3.912.58-7.387 2.005-2.83 7.078 5.013 5.19 6.87-1.113 7.823-4.308.953 3.195 2.05 9.271 7.733 4.308 4.267-4.308 1.172-6.498-2.74-7.078a8.741 8.741 0 0 1-.415-.056c.14.017.279.036.415.056 2.67.297 5.568-.628 6.383-3.364.246-.828.624-5.79.624-6.478 0-.69-.139-1.861-.902-2.206-.659-.298-1.664-.62-4.3 1.24C16.046 4.748 13.087 8.687 12 10.8Z" />
      </svg>
    ),
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: '/instagram',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    id: 'discord',
    label: 'Discord',
    href: '/discord',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
      </svg>
    ),
  },
  {
    id: 'substack',
    label: 'Substack',
    href: '/substack',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z" />
      </svg>
    ),
  },
  {
    id: 'goodreads',
    label: 'Goodreads',
    href: '/goodreads',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    ),
  },
  {
    id: 'webnovel',
    label: 'Webnovel',
    href: '/webnovel',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
      </svg>
    ),
  },
  {
    id: 'anime',
    label: 'Anime.com',
    href: '/anime',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="20" height="15" x="2" y="7" rx="2" ry="2" />
        <polyline points="17 2 12 7 7 2" />
      </svg>
    ),
  },
  {
    id: 'x',
    label: 'X',
    href: '/x',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    id: 'youtube',
    label: 'YouTube',
    href: '/youtube',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: '/facebook',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
];

const ROW_1 = FOOTER_SOCIALS.slice(0, 5);
const ROW_2 = FOOTER_SOCIALS.slice(5, 10);
const REPEATS_PER_HALF = 6;

function SocialMarqueeRow({
  items,
  direction,
  rowKey,
}: {
  items: SocialLink[];
  direction: 'rtl' | 'ltr';
  rowKey: string;
}) {
  return (
    <div className={`footer-marquee footer-marquee--${direction}`}>
      <div className="footer-marquee__track">
        {[0, 1].map((halfIdx) => (
          <div
            key={halfIdx}
            className="footer-marquee__group"
            aria-hidden={halfIdx === 1 ? true : undefined}
          >
            {Array.from({ length: REPEATS_PER_HALF }).map((_, repIdx) =>
              items.map((item) => {
                const isPrimaryInteractive = halfIdx === 0 && repIdx === 0;
                const key = `${rowKey}-${halfIdx}-${repIdx}-${item.id}`;
                return (
                  <a
                    key={key}
                    className="footer__social"
                    data-social={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={isPrimaryInteractive ? item.label : undefined}
                    aria-hidden={!isPrimaryInteractive ? true : undefined}
                    tabIndex={isPrimaryInteractive ? 0 : -1}
                    title={item.label}
                  >
                    {item.renderIcon()}
                  </a>
                );
              })
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Footer() {
  const { t, navigate } = useApp();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<{ text: string; kind: 'success' | 'error' | '' }>({
    text: '',
    kind: '',
  });
  const [btnState, setBtnState] = useState<'idle' | 'success'>('idle');
  const inputRef = useRef<HTMLInputElement>(null);
  const statusTimer = useRef<number | null>(null);
  const btnTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (statusTimer.current) window.clearTimeout(statusTimer.current);
      if (btnTimer.current) window.clearTimeout(btnTimer.current);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!EMAIL_RE.test(value)) {
      setStatus({ text: t.newsletter_invalid, kind: 'error' });
      inputRef.current?.focus();
    } else {
      setStatus({ text: t.newsletter_success, kind: 'success' });
      setBtnState('success');
      setEmail('');
      if (btnTimer.current) window.clearTimeout(btnTimer.current);
      btnTimer.current = window.setTimeout(() => setBtnState('idle'), 3000);
    }

    if (statusTimer.current) window.clearTimeout(statusTimer.current);
    statusTimer.current = window.setTimeout(() => {
      setStatus({ text: '', kind: '' });
    }, 5000);
  };

  const handlePageLink = (e: React.MouseEvent<HTMLAnchorElement>, path: PageRoute) => {
    e.preventDefault();
    navigate(path);
  };

  const handleBackTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__blocks">
          {/* Compact Two-Class Directory: Pages + Documentation */}
          <div className="footer__nav-pair">
            <nav className="footer-block footer-block--links footer-block--pages" aria-label="Pages">
              <h3 className="footer__heading">{t.footer_connect}</h3>
              <ul className="footer__list">
                <li><a href="/" onClick={(e) => handlePageLink(e, '/')}>{t.menu_home}</a></li>
                <li><a href="/books" onClick={(e) => handlePageLink(e, '/books')}>{t.menu_books}</a></li>
                <li><a href="/id" onClick={(e) => handlePageLink(e, '/id')}>{t.menu_id}</a></li>
                <li><a href="/about" onClick={(e) => handlePageLink(e, '/about')}>{t.menu_about}</a></li>
                <li><a href="/contact" onClick={(e) => handlePageLink(e, '/contact')}>{t.menu_contact}</a></li>
              </ul>
            </nav>

            <nav className="footer-block footer-block--links footer-block--docs" aria-label="Documentation">
              <h3 className="footer__heading">{t.footer_docs}</h3>
              <ul className="footer__list">
                <li><a href="/doc.html">{t.footer_doc_doc}</a></li>
                <li><a href="/terms.html">{t.footer_doc_terms}</a></li>
                <li><a href="/service.html">{t.footer_doc_service}</a></li>
              </ul>
            </nav>
          </div>

          {/* Newsletter */}
          <div className="footer-block footer-block--newsletter">
            <p className="newsletter-card__eyebrow">
              <span className="newsletter-card__dot" aria-hidden="true" />
              <span>{t.newsletter_eyebrow}</span>
            </p>
            <h3 className="newsletter-card__title">{t.newsletter_title}</h3>
            <p className="newsletter-card__desc">{t.newsletter_text}</p>
            <form className="newsletter-card__form" id="newsletter-form" onSubmit={handleSubmit} noValidate>
              <div className="newsletter-card__field">
                <label className="sr-only" htmlFor="newsletter-email">{t.newsletter_label}</label>
                <input
                  ref={inputRef}
                  className="newsletter-card__input"
                  id="newsletter-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder={t.newsletter_placeholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button className="newsletter-card__btn" type="submit" data-state={btnState}>
                  <span className="newsletter-card__btn-label">
                    {btnState === 'success' ? t.newsletter_cta_done : t.newsletter_cta}
                  </span>
                  <svg className="newsletter-card__btn-icon newsletter-card__btn-icon--arrow" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                  <svg className="newsletter-card__btn-icon newsletter-card__btn-icon--check" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </button>
              </div>
              <p
                className={`newsletter-card__status${status.kind ? ` is-${status.kind}` : ''}`}
                id="newsletter-status"
                role="status"
                aria-live="polite"
              >
                {status.text}
              </p>
            </form>
          </div>
        </div>

        {/* Bottom Monochrome Dual-Row Social Media Marquee */}
        <div className="footer__social-bar" aria-label="Social media profiles">
          <p className="footer__social-label">{t.footer_socials_label}</p>
          <div className="footer__social-rows">
            <SocialMarqueeRow items={ROW_1} direction="rtl" rowKey="r1" />
            <SocialMarqueeRow items={ROW_2} direction="ltr" rowKey="r2" />
          </div>
        </div>

        {/* Bottom Legal, Animated Email & Back to Top */}
        <div className="footer__bottom-block">
          <div className="footer__legal-group">
            <p className="footer__legal">{t.footer}</p>
            <a
              className="footer__legal-email"
              href="mailto:ink@stablenight.com"
              aria-label="Email ink@stablenight.com"
            >
              <span className="footer__mail-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <rect className="mail-icon__body" x="2" y="5" width="20" height="14" rx="2" />
                  <path className="mail-icon__flap" d="m2 7 10 6.5L22 7" />
                </svg>
              </span>
              <span className="footer__legal-email-text">ink@stablenight.com</span>
            </a>
          </div>
          <div className="footer__bottom-meta">
            <p className="footer__made">{t.footer_made}</p>
            <a className="footer__top" href="#main" onClick={handleBackTop}>
              {t.back_top}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
