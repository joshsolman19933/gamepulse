'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const RECENT_SEARCHES = ['Elden Ring teszt', 'PS5 játékok', 'Xbox Game Pass', 'Baldur\'s Gate 3'];

export default function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setQuery('');
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        background: 'rgba(9,9,16,0.92)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        paddingTop: '10vh',
      }}
    >
      <div onClick={e => e.stopPropagation()} style={{
        width: '100%',
        maxWidth: '640px',
        margin: '0 1.5rem',
      }}>
        <div style={{
          display: 'flex',
          gap: '0.75rem',
          background: 'var(--s2)',
          border: '1px solid var(--brd2)',
          borderRadius: '12px',
          padding: '0.75rem 1rem',
          alignItems: 'center',
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--txt2)" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Keresés játékokban, cikkekben..."
            style={{
              flex: 1,
              background: 'none',
              border: 'none',
              outline: 'none',
              color: 'var(--txt)',
              fontSize: '1.1rem',
            }}
          />
          <button onClick={onClose} style={{
            background: 'none',
            border: '1px solid var(--brd)',
            borderRadius: '4px',
            color: 'var(--txt2)',
            padding: '0.2rem 0.5rem',
            cursor: 'pointer',
            fontSize: '0.75rem',
          }}>ESC</button>
        </div>

        {!query && (
          <div style={{
            background: 'var(--s2)',
            border: '1px solid var(--brd)',
            borderRadius: '8px',
            marginTop: '0.5rem',
            padding: '1rem',
          }}>
            <p style={{ color: 'var(--txt2)', fontSize: '0.75rem', letterSpacing: '0.08em', marginBottom: '0.75rem' }}>
              LEGUTÓBBI KERESÉSEK
            </p>
            {RECENT_SEARCHES.map(s => (
              <Link key={s} href={`/kereses?q=${encodeURIComponent(s)}`} onClick={onClose} style={{
                display: 'block',
                padding: '0.5rem 0',
                color: 'var(--txt)',
                textDecoration: 'none',
                fontSize: '0.9rem',
                borderBottom: '1px solid var(--brd)',
              }}>
                🔍 {s}
              </Link>
            ))}
          </div>
        )}

        {query && (
          <div style={{
            background: 'var(--s2)',
            border: '1px solid var(--brd)',
            borderRadius: '8px',
            marginTop: '0.5rem',
            padding: '1rem',
          }}>
            <Link href={`/kereses?q=${encodeURIComponent(query)}`} onClick={onClose} style={{
              display: 'block',
              padding: '0.75rem',
              background: 'var(--s3)',
              borderRadius: '6px',
              color: 'var(--green)',
              textDecoration: 'none',
              fontSize: '0.9rem',
              fontWeight: 600,
            }}>
              Keresés: &quot;{query}&quot; →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
