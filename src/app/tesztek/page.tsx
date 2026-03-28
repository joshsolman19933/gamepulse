export const revalidate = 60;

import Link from 'next/link';
import TypeBadge from '@/components/ui/TypeBadge';
import { Article } from '@/lib/types';

const MOCK_AUTHOR = { id: '1', username: 'szerkesztoseg', email: 'szerk@gamepulse.hu', role: 'editor' as const, createdAt: '2024-01-01' };

const MOCK_REVIEWS: Article[] = [
  { id: '1', slug: 'elden-ring-shadow-of-the-erdtree-teszt', title: 'Elden Ring: Shadow of the Erdtree', type: 'TEST', status: 'published', content: [], excerpt: 'A FromSoftware masterpiece DLC-je, ami mindent felülmúl.', coverImage: '', author: MOCK_AUTHOR, score: { graphics: 95, audio: 92, gameplay: 98, story: 90, value: 85, total: 92, verdict: 'KÖTELEZŐ' }, publishedAt: '2024-06-21', readTime: 12, views: 45200, tags: [] },
  { id: '2', slug: 'alan-wake-2-teszt', title: 'Alan Wake 2', type: 'TEST', status: 'published', content: [], excerpt: 'Remedy legjobb alkotása, horror-thriller remeke.', coverImage: '', author: MOCK_AUTHOR, score: { graphics: 97, audio: 95, gameplay: 88, story: 96, value: 82, total: 91, verdict: 'KÖTELEZŐ' }, publishedAt: '2023-10-27', readTime: 10, views: 28700, tags: [] },
  { id: '3', slug: 'baldurs-gate-3-teszt', title: "Baldur's Gate 3", type: 'TEST', status: 'published', content: [], excerpt: 'Az RPG műfaj újradefiniálása Larian Studios által.', coverImage: '', author: MOCK_AUTHOR, score: { graphics: 90, audio: 88, gameplay: 97, story: 95, value: 96, total: 93, verdict: 'KÖTELEZŐ' }, publishedAt: '2023-08-10', readTime: 15, views: 61200, tags: [] },
  { id: '4', slug: 'starfield-teszt', title: 'Starfield', type: 'TEST', status: 'published', content: [], excerpt: 'Bethesda sci-fi epikája – megérte a várakozást?', coverImage: '', author: MOCK_AUTHOR, score: { graphics: 82, audio: 79, gameplay: 75, story: 72, value: 68, total: 73, verdict: 'MEGFONTOLHATÓ' }, publishedAt: '2023-09-06', readTime: 14, views: 38900, tags: [] },
  { id: '5', slug: 'spider-man-2-teszt', title: 'Marvel\'s Spider-Man 2', type: 'TEST', status: 'published', content: [], excerpt: 'Insomniac Games kifinomult szuperhős szimulátora.', coverImage: '', author: MOCK_AUTHOR, score: { graphics: 96, audio: 91, gameplay: 90, story: 87, value: 84, total: 89, verdict: 'AJÁNLOTT' }, publishedAt: '2023-10-20', readTime: 11, views: 35400, tags: [] },
  { id: '6', slug: 'cyberpunk-phantom-liberty-teszt', title: 'Cyberpunk 2077: Phantom Liberty', type: 'TEST', status: 'published', content: [], excerpt: 'A Night City megváltása – CD Projekt Red visszatér.', coverImage: '', author: MOCK_AUTHOR, score: { graphics: 93, audio: 89, gameplay: 86, story: 92, value: 85, total: 89, verdict: 'AJÁNLOTT' }, publishedAt: '2023-09-26', readTime: 12, views: 42100, tags: [] },
];

export default async function TesztekPage() {
  return (
    <div style={{ maxWidth: 'var(--max-content)', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'baseline', marginBottom: '0.5rem' }}>
          <span style={{ color: 'var(--green)', fontWeight: 800, fontSize: '0.75rem', letterSpacing: '0.1em' }}>★</span>
          <h1 style={{ color: 'var(--txt)', fontFamily: 'var(--font-barlow-condensed, sans-serif)', fontWeight: 800, fontSize: '2.5rem', letterSpacing: '0.05em', margin: 0 }}>TESZTEK</h1>
        </div>
        <p style={{ color: 'var(--txt2)', fontSize: '0.9rem' }}>Részletes játéktesztek pontszámokkal és verdikttel</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {MOCK_REVIEWS.map(article => (
          <Link key={article.id} href={`/tesztek/${article.slug}`} style={{ textDecoration: 'none' }}>
            <article style={{
              background: 'var(--s2)',
              border: '1px solid var(--brd)',
              borderRadius: '12px',
              overflow: 'hidden',
              transition: 'transform 0.2s, border-color 0.2s',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)';
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--green)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--brd)';
            }}
            >
              <div style={{ height: '180px', background: 'linear-gradient(135deg, var(--s3), var(--s1))', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted)', fontSize: '2.5rem' }}>
                ◈
                {article.score && (
                  <div style={{ position: 'absolute', top: '0.75rem', left: '0.75rem' }}>
                    <TypeBadge type={article.type} />
                  </div>
                )}
                {article.score && (
                  <div style={{ position: 'absolute', bottom: '0.75rem', right: '0.75rem', background: article.score.total >= 90 ? 'var(--green)' : article.score.total >= 75 ? 'var(--cyan)' : article.score.total >= 60 ? 'var(--orange)' : 'var(--red)', color: '#000', fontWeight: 800, fontSize: '1.1rem', borderRadius: '6px', padding: '0.3rem 0.75rem' }}>
                    {article.score.total}
                  </div>
                )}
              </div>
              <div style={{ padding: '1.25rem' }}>
                <h2 style={{ color: 'var(--txt)', fontWeight: 700, fontSize: '1.05rem', margin: '0 0 0.5rem', lineHeight: 1.4 }}>{article.title}</h2>
                <p style={{ color: 'var(--txt2)', fontSize: '0.85rem', margin: '0 0 1rem', lineHeight: 1.5 }}>{article.excerpt}</p>
                {article.score && (
                  <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '0.75rem' }}>
                    {[['Grafika', article.score.graphics], ['Audio', article.score.audio], ['Gameplay', article.score.gameplay]].map(([label, val]) => (
                      <div key={String(label)} style={{ flex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.2rem' }}>
                          <span style={{ color: 'var(--txt2)', fontSize: '0.7rem' }}>{label}</span>
                          <span style={{ color: 'var(--green)', fontSize: '0.7rem', fontWeight: 700 }}>{val}</span>
                        </div>
                        <div style={{ height: '3px', background: 'var(--s3)', borderRadius: '2px' }}>
                          <div style={{ height: '100%', width: `${val}%`, background: 'var(--green)', borderRadius: '2px' }} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                <div style={{ display: 'flex', gap: '0.75rem', color: 'var(--muted)', fontSize: '0.75rem' }}>
                  <span>{article.author.username}</span>
                  <span>·</span>
                  <span>{article.readTime} perc</span>
                  {article.score && (
                    <span style={{ marginLeft: 'auto', color: article.score.verdict === 'KÖTELEZŐ' ? 'var(--green)' : article.score.verdict === 'AJÁNLOTT' ? 'var(--cyan)' : article.score.verdict === 'MEGFONTOLHATÓ' ? 'var(--orange)' : 'var(--red)', fontWeight: 700, fontSize: '0.7rem' }}>
                      {article.score.verdict}
                    </span>
                  )}
                </div>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </div>
  );
}
