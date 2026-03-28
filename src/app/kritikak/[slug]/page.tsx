import { notFound } from 'next/navigation';
import TypeBadge from '@/components/ui/TypeBadge';
import Link from 'next/link';

export async function generateStaticParams() {
  return [];
}

const MOCK_AUTHOR = { id: '1', username: 'szerkesztoseg', email: 'szerk@gamepulse.hu', role: 'editor' as const, createdAt: '2024-01-01' };

export default async function KritikaCikkPage({ params }: { params: { slug: string } }) {
  if (!params.slug) notFound();

  return (
    <div style={{ maxWidth: 'var(--max-article)', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <nav style={{ display: 'flex', gap: '0.5rem', color: 'var(--txt2)', fontSize: '0.8rem', marginBottom: '1.5rem', alignItems: 'center' }}>
        <Link href="/" style={{ color: 'var(--txt2)', textDecoration: 'none' }}>Főoldal</Link>
        <span>/</span>
        <span style={{ color: 'var(--txt)' }}>Kritikák</span>
      </nav>

      <TypeBadge type="KRITIKA" />
      <h1 style={{ color: 'var(--txt)', fontWeight: 800, fontSize: '2rem', lineHeight: 1.3, margin: '0.75rem 0 1rem' }}>
        {params.slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
      </h1>

      <div style={{ display: 'flex', gap: '1rem', color: 'var(--txt2)', fontSize: '0.8rem', marginBottom: '2rem', borderBottom: '1px solid var(--brd)', paddingBottom: '1rem' }}>
        <span>Szerző: <strong style={{ color: 'var(--txt)' }}>{MOCK_AUTHOR.username}</strong></span>
        <span>·</span>
        <span>2024-01-01</span>
      </div>

      <div style={{ height: '300px', background: 'linear-gradient(135deg, var(--s3), #001a1a)', borderRadius: '12px', marginBottom: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--cyan)', fontSize: '4rem', border: '1px solid var(--brd)' }}>◎</div>

      <p style={{ color: 'var(--txt)', fontSize: '1.1rem', lineHeight: 1.8, marginBottom: '2rem', fontStyle: 'italic', borderLeft: '3px solid var(--cyan)', paddingLeft: '1.25rem', fontFamily: 'var(--font-lora, serif)' }}>
        Ez egy minta kritika bevezető. A kritika elemzi a játék erős és gyenge oldalait, kulturális kontextusban vizsgálja az alkotást.
      </p>

      {['Kontextus és elvárások', 'Erős oldalak', 'Kritikus pontok', 'Összefoglalás'].map(section => (
        <div key={section}>
          <h2 style={{ color: 'var(--cyan)', fontWeight: 700, fontSize: '1.3rem', margin: '2rem 0 1rem' }}>{section}</h2>
          <p style={{ color: 'var(--txt2)', lineHeight: 1.8, marginBottom: '1rem' }}>
            Részletes elemzés ezen a területen. A kritika mélyreható gondolatokat és értékeléseket tartalmaz a játék ezen aspektusáról.
          </p>
        </div>
      ))}
    </div>
  );
}
