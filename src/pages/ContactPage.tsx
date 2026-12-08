import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CopyEmailCard } from '../components/CopyEmailCard';
import { TimeStrip } from '../components/TimeStrip';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactPage() {
  const { t } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('general');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<{ text: string; kind: 'success' | 'error' | '' }>({
    text: '',
    kind: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !EMAIL_RE.test(email.trim()) || !message.trim()) {
      setStatus({ text: t.contact_form_invalid, kind: 'error' });
      return;
    }
    setStatus({ text: t.contact_form_success, kind: 'success' });
    setName('');
    setEmail('');
    setTopic('general');
    setMessage('');
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">{t.tag_email}</p>
          <h1 className="page-hero__title">{t.contact_title}</h1>
          <p className="page-hero__lede">{t.contact_page_lede}</p>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="contact-layout">
            <div className="contact-form-card">
              <form id="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-grid">
                  <div className="form-field">
                    <label className="form-label" htmlFor="contact-name">{t.contact_form_name}</label>
                    <input
                      className="form-input"
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="contact-email">{t.newsletter_label}</label>
                    <input
                      className="form-input"
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="contact-topic">{t.contact_form_topic}</label>
                  <select
                    className="form-select"
                    id="contact-topic"
                    name="topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                  >
                    <option value="general">General inquiry</option>
                    <option value="books">Books &amp; Publishing</option>
                    <option value="id">ID. &amp; Links</option>
                    <option value="collab">Collaboration</option>
                  </select>
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="contact-message">{t.contact_form_message}</label>
                  <textarea
                    className="form-textarea"
                    id="contact-message"
                    name="message"
                    placeholder="Write your message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                </div>
                <button className="btn btn--primary" type="submit">
                  <span>{t.contact_form_submit}</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
                <p
                  className={`form-status${status.kind ? ` is-${status.kind}` : ''}`}
                  id="contact-form-status"
                  role="status"
                  aria-live="polite"
                >
                  {status.text}
                </p>
              </form>
            </div>

            <div className="contact-side">
              <CopyEmailCard title="Direct Email" />
              <div className="channel-list">
                <p className="site-menu__label" style={{ margin: '0 0 0.35rem' }}>Active Channels</p>
                <a className="channel-link" href="/discord" target="_blank" rel="noopener"><span>Discord</span><span>Community ↗</span></a>
                <a className="channel-link" href="/bsky" target="_blank" rel="noopener"><span>Bluesky</span><span>@stablenight.com ↗</span></a>
                <a className="channel-link" href="/instagram" target="_blank" rel="noopener"><span>Instagram</span><span>@stablenight256 ↗</span></a>
                <a className="channel-link" href="/youtube" target="_blank" rel="noopener"><span>YouTube</span><span>@stablenight ↗</span></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TimeStrip targetRoute="/id" />
    </>
  );
}
