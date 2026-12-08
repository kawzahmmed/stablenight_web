import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import type { PageRoute } from '../data/i18n';

const TZ = 'America/New_York';
const timeFmt = new Intl.DateTimeFormat('en-US', {
  timeZone: TZ,
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: true,
});
const dateFmt = new Intl.DateTimeFormat('en-US', {
  timeZone: TZ,
  weekday: 'short',
  month: 'short',
  day: 'numeric',
});

export function TimeStrip({ targetRoute }: { targetRoute: PageRoute }) {
  const { t, navigate } = useApp();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigate(targetRoute);
  };

  return (
    <section className="time-strip" id="time">
      <div className="container">
        <div className="time-strip__inner">
          <div className="time-strip__label">
            <span className="live-dot" aria-hidden="true" />
            <span>{t.tag_time}</span>
          </div>
          <div className="time-strip__clock">
            <p className="clock" id="clock">{timeFmt.format(now)}</p>
            <p className="date" id="date">{dateFmt.format(now)}</p>
          </div>
          <a className="time-strip__back" href={targetRoute} onClick={handleClick}>
            <span>{t.time_back}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 17L17 7M7 7h10v10" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
