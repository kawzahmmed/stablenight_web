import { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';

const EMAIL = 'ink@stablenight.com';

export function CopyEmailCard({ title }: { title?: string }) {
  const { t, lang } = useApp();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setCopied(false);
  }, [lang]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const triggerCopied = () => {
    setCopied(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 1800);
  };

  const handleCopy = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(EMAIL)
        .then(triggerCopied)
        .catch(() => {
          legacyCopy();
          triggerCopied();
        });
    } else {
      legacyCopy();
      triggerCopied();
    }
  };

  const legacyCopy = () => {
    const ta = document.createElement('textarea');
    ta.value = EMAIL;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch {
      // ignore
    }
    ta.remove();
  };

  return (
    <div className="contact-card">
      <span className="sr-only" role="status" aria-live="polite" id="copy-status">
        {copied ? `${t.copied} ${EMAIL}` : ''}
      </span>
      <div className="contact-card__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      </div>
      <div className="contact-card__content">
        <p className="contact-card__label">{t.tag_email}</p>
        <h2 className="contact-card__title" style={title ? { fontSize: '1.15rem' } : undefined}>
          {title || t.contact_title}
        </h2>
        <a className="contact-card__email" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
      </div>
      <button
        className={`contact-card__copy${copied ? ' is-copied' : ''}`}
        id="copy-card"
        type="button"
        onClick={handleCopy}
      >
        <svg className="contact-card__copy-icon contact-card__copy-icon--copy" viewBox="0 0 24 24" aria-hidden="true">
          <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
          <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
        </svg>
        <svg className="contact-card__copy-icon contact-card__copy-icon--check" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 6 9 17l-5-5" />
        </svg>
        <span className="contact-card__copy-label">{copied ? t.copied : t.copy_email}</span>
      </button>
    </div>
  );
}
