import React, { useEffect } from 'react';
import { useApp } from '../context/AppContext';
import type { PageRoute } from '../data/i18n';

export function SiteMenu() {
  const { t, route, navigate, menuOpen, setMenuOpen } = useApp();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        document.getElementById('menu-toggle')?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen, setMenuOpen]);

  const items: { path: PageRoute; title: string; desc: string; hasDot?: boolean }[] = [
    { path: '/', title: t.menu_home, desc: t.menu_home_desc },
    { path: '/books', title: t.menu_books, desc: t.menu_books_desc },
    { path: '/id', title: t.menu_id, desc: t.menu_id_desc, hasDot: true },
    { path: '/about', title: t.menu_about, desc: t.menu_about_desc },
    { path: '/contact', title: t.menu_contact, desc: t.menu_contact_desc },
  ];

  const handleSelect = (e: React.MouseEvent<HTMLAnchorElement>, path: PageRoute) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <aside
      className={`site-menu${menuOpen ? ' is-open' : ''}`}
      id="site-menu"
      aria-label="Site menu"
      aria-hidden={!menuOpen}
    >
      <div className="site-menu__inner">
        <p className="site-menu__label">{t.menu_pages_label}</p>
        <nav className="site-menu__pages" aria-label="Subpages">
          {items.map((item) => {
            const active = route === item.path;
            return (
              <a
                key={item.path}
                className={`site-menu__item${active ? ' is-active' : ''}`}
                href={item.path}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => handleSelect(e, item.path)}
              >
                <span>
                  <span className="site-menu__title">
                    <span>{item.title}</span>
                    {item.hasDot && <span className="site-menu__dot" aria-hidden="true" />}
                  </span>
                  <span className="site-menu__desc">{item.desc}</span>
                </span>
                <svg className="site-menu__arrow" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
