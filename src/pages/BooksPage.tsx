import { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import coverNightShift from '../assets/images/book_night_shift_1796707639912.jpg';
import coverQuietOrbit from '../assets/images/book_quiet_orbit_1796707639577.jpg';
import coverAfterMidnight from '../assets/images/book_after_midnight_1796707640871.jpg';

type BookCategory = 'all' | 'fiction' | 'serialized' | 'essays';

interface BookItem {
  id: string;
  category: Exclude<BookCategory, 'all'>;
  cover: string;
  alt: string;
  meta: string;
  title: string;
  desc: string;
  modalMeta: string;
  excerpt: string;
  url: string;
  extLabel: string;
}

const BOOKS: BookItem[] = [
  {
    id: 'night-shift',
    category: 'essays',
    cover: coverNightShift,
    alt: 'Notes from the Night Shift minimalist book cover',
    meta: 'Essays · 2026 · 184 pages',
    title: 'Notes from the Night Shift',
    desc: 'Quiet reflections on building small independent projects after midnight, designing clean links, and working without rush.',
    modalMeta: 'Essays · 2026 · Stable Night Press',
    excerpt:
      'Chapter 01 — The city goes quiet around 1:00 AM, and that is usually when the simplest ideas survive. Most software and writing gets buried under noise because people try to build everything at once. ID. began as a single sheet of paper: one name, one dot, and a straight path back home.',
    url: '/goodreads',
    extLabel: 'Goodreads ↗',
  },
  {
    id: 'quiet-orbit',
    category: 'serialized',
    cover: coverQuietOrbit,
    alt: 'Quiet Orbit serialized novel book cover',
    meta: 'Serialized · 2026 · 24 chapters',
    title: 'Quiet Orbit',
    desc: 'An ongoing serialized story following an archivist mapping abandoned relay stations along a coastal rail line.',
    modalMeta: 'Serialized Novel · 2026 · Webnovel',
    excerpt:
      'Chapter 04 — The relay log still held timestamps from three winters ago, neatly inked in margins no train conductor ever checked. She opened the brass latch, set the pocket lamp on the sill, and copied every coordinate into her slate notebook before the tide turned.',
    url: '/webnovel',
    extLabel: 'Webnovel ↗',
  },
  {
    id: 'after-midnight',
    category: 'fiction',
    cover: coverAfterMidnight,
    alt: 'After Midnight Cartography short stories book cover',
    meta: 'Fiction · 2025 · 12 short stories',
    title: 'After Midnight Cartography',
    desc: 'Twelve compact stories set in train platforms, late-night bookshops, and silent observatories across changing seasons.',
    modalMeta: 'Short Fiction · 2025 · Inkitt',
    excerpt:
      'Story 02 — Every map leaves out the things that only happen when nobody is commuting: the hum of vending machines at 2:14 AM, the warmth of a paper cup between gloved hands, and the stray chalk arrow pointing down the quietest stairwell.',
    url: '/inkitt',
    extLabel: 'Inkitt ↗',
  },
];

export function BooksPage() {
  const { t } = useApp();
  const [filter, setFilter] = useState<BookCategory>('all');
  const [previewBook, setPreviewBook] = useState<BookItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && previewBook) {
        setPreviewBook(null);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [previewBook]);

  const visibleBooks = filter === 'all' ? BOOKS : BOOKS.filter((b) => b.category === filter);

  const filterTabs: { id: BookCategory; label: string }[] = [
    { id: 'all', label: t.books_filter_all },
    { id: 'fiction', label: t.books_filter_fiction },
    { id: 'serialized', label: t.books_filter_serialized },
    { id: 'essays', label: t.books_filter_essays },
  ];

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">{t.books_eyebrow}</p>
          <h1 className="page-hero__title">{t.books_title}</h1>
          <p className="page-hero__lede">{t.books_lede}</p>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="section-head__eyebrow">{t.books_catalog_eyebrow}</p>
              <h2 className="section-head__title">{t.books_catalog_title}</h2>
            </div>
            <div className="filter-bar" role="group" aria-label="Filter books">
              {filterTabs.map((tab) => (
                <button
                  key={tab.id}
                  className={`filter-tab${filter === tab.id ? ' is-active' : ''}`}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="books-grid" id="books-grid">
            {visibleBooks.map((book) => (
              <article key={book.id} className="book-card" data-category={book.category}>
                <div className="book-card__cover">
                  <img src={book.cover} alt={book.alt} referrerPolicy="no-referrer" />
                </div>
                <div className="book-card__body">
                  <span className="book-card__meta">{book.meta}</span>
                  <h3 className="book-card__title">{book.title}</h3>
                  <p className="book-card__desc">{book.desc}</p>
                  <div className="book-card__actions">
                    <button
                      className="book-card__btn"
                      type="button"
                      onClick={() => setPreviewBook(book)}
                    >
                      {t.books_preview_btn}
                    </button>
                    <a className="book-card__ext" href={book.url} target="_blank" rel="noopener">
                      {book.extLabel}
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="section-head__eyebrow">{t.books_platforms_eyebrow}</p>
              <h2 className="section-head__title">{t.books_platforms_title}</h2>
            </div>
          </div>
          <div className="pillars-grid">
            <a className="pillar-card" href="/webnovel" target="_blank" rel="noopener" style={{ textDecoration: 'none' }}>
              <p className="pillar-card__index">01 · Serialized</p>
              <h3 className="pillar-card__title">Webnovel ↗</h3>
              <p className="pillar-card__body">Weekly chapter drops, drafts, and ongoing long-form fiction arcs.</p>
            </a>
            <a className="pillar-card" href="/inkitt" target="_blank" rel="noopener" style={{ textDecoration: 'none' }}>
              <p className="pillar-card__index">02 · Short Fiction</p>
              <h3 className="pillar-card__title">Inkitt ↗</h3>
              <p className="pillar-card__body">Standalone stories, reader feedback threads, and seasonal anthologies.</p>
            </a>
            <a className="pillar-card" href="/goodreads" target="_blank" rel="noopener" style={{ textDecoration: 'none' }}>
              <p className="pillar-card__index">03 · Reading Log</p>
              <h3 className="pillar-card__title">Goodreads ↗</h3>
              <p className="pillar-card__body">Tracked reading lists, book notes, and recommended literary references.</p>
            </a>
          </div>
        </div>
      </section>

      <div
        className={`book-modal${previewBook ? ' is-open' : ''}`}
        id="book-modal"
        aria-hidden={!previewBook}
        role="dialog"
        aria-modal="true"
        aria-labelledby="book-modal-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) setPreviewBook(null);
        }}
      >
        <div className="book-modal__dialog">
          <div className="book-modal__head">
            <div>
              <p className="section-head__eyebrow" id="book-modal-meta">
                {previewBook?.modalMeta}
              </p>
              <h2 className="section-head__title" id="book-modal-title">
                {previewBook?.title}
              </h2>
            </div>
            <button
              className="book-modal__close"
              type="button"
              id="book-modal-close"
              aria-label="Close excerpt"
              onClick={() => setPreviewBook(null)}
            >
              ✕
            </button>
          </div>
          <div className="book-modal__excerpt" id="book-modal-excerpt">
            {previewBook?.excerpt}
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', flexWrap: 'wrap' }}>
            <a
              className="btn btn--primary"
              id="book-modal-link"
              href={previewBook?.url || '/webnovel'}
              target="_blank"
              rel="noopener"
            >
              <span>{t.books_read_platform}</span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 17L17 7M7 7h10v10" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
