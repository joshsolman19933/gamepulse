'use client';

import { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    setSubscribed(true);
    setLoading(false);
  };

  return (
    <div style={{
      background: 'var(--s2)',
      border: '1px solid var(--brd)',
      borderRadius: '12px',
      padding: '2rem',
      textAlign: 'center',
    }}>
      <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>📬</div>
      <h3 style={{ color: 'var(--txt)', fontWeight: 700, marginBottom: '0.5rem', fontSize: '1.1rem' }}>
        Maradj naprakész!
      </h3>
      <p style={{ color: 'var(--txt2)', fontSize: '0.875rem', marginBottom: '1.25rem', lineHeight: 1.6 }}>
        A legjobb gaming hírek és tesztek egyenesen a postaládádba.
      </p>
      {subscribed ? (
        <div style={{
          padding: '0.75rem',
          background: 'rgba(0,255,136,0.1)',
          border: '1px solid var(--green)',
          borderRadius: '8px',
          color: 'var(--green)',
          fontWeight: 600,
          fontSize: '0.875rem',
        }}>
          ✓ Sikeresen feliratkoztál!
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="email@example.com"
            required
            style={{
              flex: 1,
              minWidth: '180px',
              padding: '0.6rem 1rem',
              background: 'var(--s3)',
              border: '1px solid var(--brd)',
              borderRadius: '6px',
              color: 'var(--txt)',
              fontSize: '0.875rem',
              outline: 'none',
            }}
          />
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: '0.6rem 1.25rem',
              background: 'var(--green)',
              border: 'none',
              borderRadius: '6px',
              color: '#000',
              fontWeight: 700,
              fontSize: '0.875rem',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading ? '...' : 'Feliratkozás'}
          </button>
        </form>
      )}
    </div>
  );
}
