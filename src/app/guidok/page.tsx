export const revalidate = 60;

import Link from 'next/link';
import TypeBadge from '@/components/ui/TypeBadge';
import { Article } from '@/lib/types';

const MOCK_AUTHOR = { id: '1', username: 'szerkesztoseg', email: 'szerk@gamepulse.hu', role: 'editor' as const, createdAt: '2024-01-01' };

const MOCK_GUIDES: Article[] = [
  { id: '1', slug: 'cyberpunk-2077-ultimate-build-guide', title: 'Cyberpunk 2077: A tökéletes build útmutató 2.0 patch után', type: 'GUIDE', status: 'published', content: [], excerpt: 'Netrunner, Street Kid és Corpo megközelítések részletesen.', coverImage: '', author: MOCK_AUTHOR, publishedAt: '2024-03-15', readTime: 18, views: 32100, tags: [] },
  { id: '2', slug: 'elden-ring-kezdok-kalauz', title: 'Elden Ring: Kezdők kalauza Lands Between felfedezéséhez', type: 'GUIDE', status: 'published', content: [], excerpt: 'Minden, amit tudnod kell az első Elden Ring kalandra induláshoz.', coverImage: '', author: MOCK_AUTHOR, publishedAt: '2024-01-20', readTime: 22, views: 47800, tags: [] },
  { id: '3', slug: 'baldurs-gate-3-osztaly-valasztas', title: "Baldur's Gate 3: Legjobb osztályok 2024-ben", type: 'GUIDE', status: 'published', content: [], excerpt: 'Minden osztály részletes elemzése és a legjobb multiclass opciók.', coverImage: '', author: MOCK_AUTHOR, publishedAt: '2024-02-08', readTime: 15, views: 29300, tags: [] },
  { id: '4', slug: 'zelda-totk-templomos-megoldas', title: 'Zelda: Tears of the Kingdom – Összes templom megoldása', type: 'GUIDE', status: 'published', content: [], excerpt: 'Lépésről lépésre végigvezetünk minden templomon.', coverImage: '', author: MOCK_AUTHOR, publishedAt: '2023-12-10', readTime: 35, views: 54200, tags: [] },
];

export default async function GuidokPage() {
  return (
    <div style={{ maxWidth: 'var(--max-content)', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'baseline', marginBottom: '0.5rem' }}>
          <span style={{ color: 'var(--yellow)', fontWeight: 800, fontSize: '0.75rem', letterSpacing: '0.1em' }}>◆</span>
          <h1 style={{ color: 'var(--txt)', fontFamily: 'var(--font-barlow-condensed, sans-serif)', fontWeight: 800, fontSize: '2.5rem', letterSpacing: '0.05em', margin: 0 }}>GUIDOK</h1>
        </div>
        <p style={{ color: 'var(--txt2)', fontSize: '0.9rem' }}>Részletes útmutatók és walkthrough-k</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {MOCK_GUIDES.map(guide => (
          <Link key={guide.id} href={`/guidok/${guide.slug}`} style={{ textDecoration: 'none' }}>
            <article style={{
              background: 'var(--s2)',
              border: '1px solid var(--brd)',
              borderRadius: '12px',
              overflow: 'hidden',
              transition: 'transform 0.2s, border-color 0.2s',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)';
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--yellow)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--brd)';
            }}
            >
              <div style={{ height: '160px', background: 'linear-gradient(135deg, var(--s3), #1a1600)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--yellow)', fontSize: '2.5rem', position: 'relative' }}>
                ◆
                <div style={{ position: 'absolute', top: '0.75rem', left: '0.75rem' }}>
                  <TypeBadge type={guide.type} />
                </div>
              </div>
              <div style={{ padding: '1.25rem' }}>
                <h2 style={{ color: 'var(--txt)', fontWeight: 700, fontSize: '1rem', margin: '0 0 0.5rem', lineHeight: 1.4 }}>{guide.title}</h2>
                <p style={{ color: 'var(--txt2)', fontSize: '0.85rem', margin: '0 0 0.75rem', lineHeight: 1.5 }}>{guide.excerpt}</p>
                <div style={{ display: 'flex', gap: '0.75rem', color: 'var(--muted)', fontSize: '0.75rem' }}>
                  <span>{guide.author.username}</span>
                  <span>·</span>
                  <span>{guide.readTime} perc olvasás</span>
                  <span style={{ marginLeft: 'auto' }}>{guide.views.toLocaleString()} megtekintés</span>
                </div>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </div>
  );
}
