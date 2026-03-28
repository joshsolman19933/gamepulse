import { notFound } from 'next/navigation';
import TypeBadge from '@/components/ui/TypeBadge';
import Link from 'next/link';

export async function generateStaticParams() {
  return [];
}

const CHAPTERS = [
  { id: 1, title: 'Bevezetés', steps: ['Telepítés és első lépések', 'Alapbeállítások', 'A világ megismerése'] },
  { id: 2, title: 'Haladó technikák', steps: ['Speciális mechanikák', 'Optimalizálási tippek', 'Titkos területek'] },
  { id: 3, title: 'Főnök harcok', steps: ['Első főnök stratégiák', 'Köztes főnökök', 'Végső boss'] },
];

const MOCK_AUTHOR = { id: '1', username: 'szerkesztoseg', email: 'szerk@gamepulse.hu', role: 'editor' as const, createdAt: '2024-01-01' };

export default async function GuidCikkPage({ params }: { params: { slug: string } }) {
  if (!params.slug) notFound();

  return (
    <div style={{ maxWidth: 'var(--max-content)', margin: '0 auto', padding: '2rem 1.5rem', display: 'grid', gridTemplateColumns: '240px 1fr', gap: '2.5rem', alignItems: 'start' }}>
      {/* Table of Contents */}
      <div style={{ position: 'sticky', top: '80px' }}>
        <div style={{ background: 'var(--s2)', border: '1px solid var(--brd)', borderRadius: '10px', padding: '1.25rem' }}>
          <h3 style={{ color: 'var(--yellow)', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem' }}>TARTALOM</h3>
          {CHAPTERS.map(ch => (
            <div key={ch.id} style={{ marginBottom: '0.75rem' }}>
              <a href={`#ch-${ch.id}`} style={{ color: 'var(--txt)', fontWeight: 600, fontSize: '0.85rem', textDecoration: 'none', display: 'block', marginBottom: '0.3rem' }}>
                {ch.id}. {ch.title}
              </a>
              {ch.steps.map((step, i) => (
                <a key={i} href={`#ch-${ch.id}-${i}`} style={{ color: 'var(--txt2)', fontSize: '0.75rem', textDecoration: 'none', display: 'block', paddingLeft: '0.75rem', marginBottom: '0.2rem' }}>
                  {step}
                </a>
              ))}
            </div>
          ))}
        </div>
        <Link href="/guidok" style={{ display: 'block', marginTop: '1rem', textAlign: 'center', color: 'var(--txt2)', fontSize: '0.85rem', textDecoration: 'none' }}>← Vissza a guidokhoz</Link>
      </div>

      {/* Main content */}
      <div>
        <TypeBadge type="GUIDE" />
        <h1 style={{ color: 'var(--txt)', fontWeight: 800, fontSize: '2rem', lineHeight: 1.3, margin: '0.75rem 0 1rem' }}>
          {params.slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
        </h1>
        <div style={{ display: 'flex', gap: '1rem', color: 'var(--txt2)', fontSize: '0.8rem', marginBottom: '2rem' }}>
          <span>{MOCK_AUTHOR.username}</span>
          <span>·</span>
          <span>2024-01-01</span>
        </div>

        <div style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid var(--yellow)', borderRadius: '8px', padding: '1rem', marginBottom: '2rem' }}>
          <strong style={{ color: 'var(--yellow)' }}>💡 Tipp:</strong>
          <span style={{ color: 'var(--txt2)', fontSize: '0.875rem', marginLeft: '0.5rem' }}>
            Ez az útmutató a legfrissebb patch verzión alapul. Ellenőrizd a játék verzióját.
          </span>
        </div>

        {CHAPTERS.map(ch => (
          <div key={ch.id} id={`ch-${ch.id}`} style={{ marginBottom: '3rem' }}>
            <h2 style={{ color: 'var(--yellow)', fontWeight: 700, fontSize: '1.3rem', margin: '0 0 1rem', borderBottom: '1px solid var(--brd)', paddingBottom: '0.5rem' }}>
              {ch.id}. {ch.title}
            </h2>
            {ch.steps.map((step, i) => (
              <div key={i} id={`ch-${ch.id}-${i}`} style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ color: 'var(--txt)', fontWeight: 600, fontSize: '1rem', margin: '0 0 0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ background: 'var(--yellow)', color: '#000', borderRadius: '4px', padding: '0.1rem 0.4rem', fontSize: '0.75rem', fontWeight: 800 }}>{i + 1}</span>
                  {step}
                </h3>
                <p style={{ color: 'var(--txt2)', lineHeight: 1.7, fontSize: '0.9rem' }}>
                  Részletes leírás ehhez a lépéshez. Kövesd az utasításokat sorban, és figyelj a fontos részletekre.
                </p>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginTop: '0.5rem', color: 'var(--txt2)', fontSize: '0.85rem' }}>
                  <span style={{ color: 'var(--green)' }}>✓</span>
                  <span>Ellenőrizd, hogy sikeresen végrehajtottad a lépést</span>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
