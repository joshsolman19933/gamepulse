'use client';

import { useEffect, useRef } from 'react';

const BREAKING_ITEMS = [
  'Új Elden Ring DLC bejelentés: Shadow of the Erdtree megjelenési dátum megerősítve',
  'PlayStation 5 Pro specifikációk kiszivárogtak',
  'Xbox Game Pass: 5 új játék érkezik januárban',
  'GTA VI trailer rekordot döntött: 90 millió megtekintés 24 óra alatt',
  'Baldur\'s Gate 3 nyerte a The Game Awards 2023 fődíját',
];

export default function BreakingTicker() {
  const tickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ticker = tickerRef.current;
    if (!ticker) return;
    let pos = 0;
    const speed = 0.5;
    let raf: number;
    const animate = () => {
      pos -= speed;
      if (Math.abs(pos) >= ticker.scrollWidth / 2) pos = 0;
      ticker.style.transform = `translateX(${pos}px)`;
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, []);

  const items = [...BREAKING_ITEMS, ...BREAKING_ITEMS];

  return (
    <div style={{
      background: 'var(--hot)',
      overflow: 'hidden',
      height: '36px',
      display: 'flex',
      alignItems: 'center',
    }}>
      <div style={{
        flexShrink: 0,
        background: '#c0002a',
        padding: '0 1rem',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        fontWeight: 700,
        fontSize: '0.7rem',
        letterSpacing: '0.1em',
        color: '#fff',
        zIndex: 1,
        position: 'relative',
      }}>
        BREAKING
      </div>
      <div style={{ overflow: 'hidden', flex: 1, position: 'relative' }}>
        <div ref={tickerRef} style={{ display: 'flex', whiteSpace: 'nowrap', willChange: 'transform' }}>
          {items.map((item, i) => (
            <span key={i} style={{
              padding: '0 2rem',
              fontSize: '0.8rem',
              fontWeight: 500,
              color: '#fff',
            }}>
              {item}
              <span style={{ marginLeft: '2rem', opacity: 0.5 }}>●</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
