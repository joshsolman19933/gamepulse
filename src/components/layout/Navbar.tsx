'use client';

import { useState } from 'react';
import Link from 'next/link';
import SearchOverlay from '@/components/ui/SearchOverlay';

export default function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <nav style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: 'var(--s1)',
        borderBottom: '1px solid var(--brd)',
        backdropFilter: 'blur(8px)',
      }}>
        <div style={{
          maxWidth: 'var(--max-content)',
          margin: '0 auto',
          padding: '0 1.5rem',
          height: '60px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '2rem',
        }}>
          <Link href="/" style={{ textDecoration: 'none' }}>
            <span style={{
              fontFamily: 'var(--font-barlow-condensed, "Barlow Condensed", sans-serif)',
              fontWeight: 800,
              fontSize: '1.6rem',
              letterSpacing: '0.05em',
              color: 'var(--green)',
            }}>
              GAME<span style={{ color: 'var(--txt)' }}>PULSE</span>
            </span>
          </Link>

          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            {[
              { href: '/tesztek', label: 'Tesztek' },
              { href: '/hirek', label: 'Hírek' },
              { href: '/guidok', label: 'Guidok' },
              { href: '/jatekek', label: 'Játékadatbázis' },
            ].map(({ href, label }) => (
              <Link key={href} href={href} style={{
                color: 'var(--txt2)',
                textDecoration: 'none',
                fontSize: '0.9rem',
                fontWeight: 500,
                letterSpacing: '0.03em',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--txt)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--txt2)')}
              >
                {label}
              </Link>
            ))}
          </div>

          <button
            onClick={() => setSearchOpen(true)}
            style={{
              background: 'none',
              border: '1px solid var(--brd)',
              borderRadius: '6px',
              padding: '0.4rem 0.8rem',
              color: 'var(--txt2)',
              cursor: 'pointer',
              fontSize: '0.85rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: 'border-color 0.2s, color 0.2s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'var(--green)';
              e.currentTarget.style.color = 'var(--txt)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'var(--brd)';
              e.currentTarget.style.color = 'var(--txt2)';
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            Keresés
          </button>
        </div>
      </nav>
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
