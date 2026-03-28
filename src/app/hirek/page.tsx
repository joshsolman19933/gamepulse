export const revalidate = 60;

import TypeBadge from '@/components/ui/TypeBadge';
import { Article } from '@/lib/types';
import Link from 'next/link';

const MOCK_AUTHOR = { id: '1', username: 'szerkesztoseg', email: 'szerk@gamepulse.hu', role: 'editor' as const, createdAt: '2024-01-01' };

const MOCK_NEWS: Article[] = [
  { id: '1', slug: 'gta-vi-trailer-rekord', title: 'GTA VI trailer 90 millió megtekintéssel rekordot döntött', type: 'HÍR', status: 'published', content: [], excerpt: 'A Rockstar Games visszatér és söpörte el az internetet.', coverImage: '', author: MOCK_AUTHOR, publishedAt: '2023-12-05', readTime: 3, views: 67800, tags: [] },
  { id: '2', slug: 'ps5-pro-specifikációk', title: 'PlayStation 5 Pro specifikációk kiszivárogtak', type: 'HÍR', status: 'published', content: [], excerpt: 'A Pro verzió jelentős teljesítményugrást ígér az alap PS5-höz képest.', coverImage: '', author: MOCK_AUTHOR, publishedAt: '2024-02-14', readTime: 4, views: 34500, tags: [] },
  { id: '3', slug: 'xbox-game-pass-januar', title: 'Xbox Game Pass: 5 új játék érkezik januárban', type: 'HÍR', status: 'published', content: [], excerpt: 'Microsoft bejelentette a januári Game Pass kínálatot.', coverImage: '', author: MOCK_AUTHOR, publishedAt: '2024-01-02', readTime: 2, views: 21000, tags: [] },
  { id: '4', slug: 'baldurs-gate-3-patch-7', title: "Baldur's Gate 3 hatalmas Patch 7 érkezett", type: 'HÍR', status: 'published', content: [], excerpt: 'Larian Studios massive frissítést adott ki számos új tartalommal.', coverImage: '', author: MOCK_AUTHOR, publishedAt: '2024-03-20', readTime: 5, views: 28900, tags: [] },
  { id: '5', slug: 'elden-ring-dlc-datum', title: 'Elden Ring: Shadow of the Erdtree – megjelenési dátum megerősítve', type: 'HÍR', status: 'published', content: [], excerpt: 'FromSoftware megerősítette a DLC megjelenési dátumát.', coverImage: '', author: MOCK_AUTHOR, publishedAt: '2024-04-01', readTime: 3, views: 52100, tags: [] },
  { id: '6', slug: 'starfield-dlc-shattered-space', title: 'Starfield: Shattered Space DLC részletek', type: 'HÍR', status: 'published', content: [], excerpt: 'Bethesda részleteket osztott meg az első Starfield DLC-ről.', coverImage: '', author: MOCK_AUTHOR, publishedAt: '2024-05-09', readTime: 4, views: 15400, tags: [] },
];

const CATEGORIES = ['Mind', 'PC', 'PlayStation', 'Xbox', 'Nintendo', 'Mobilok', 'Ipar'];

export default async function HirekPage() {
  return (
    <div style={{ maxWidth: 'var(--max-content)', margin: '0 auto', padding: '2rem 1.5rem' }}>
      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'baseline', marginBottom: '0.5rem' }}>
          <span style={{ color: 'var(--hot)', fontWeight: 800, fontSize: '0.75rem', letterSpacing: '0.1em' }}>●</span>
          <h1 style={{
            color: 'var(--txt)',
            fontFamily: 'var(--font-barlow-condensed, sans-serif)',
            fontWeight: 800,
            fontSize: '2.5rem',
            letterSpacing: '0.05em',
            margin: 0,
          }}>HÍREK</h1>
        </div>
        <p style={{ color: 'var(--txt2)', fontSize: '0.9rem' }}>A gaming világ legfrissebb hírei</p>
      </div>

      {/* Category filter */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
        {CATEGORIES.map((cat, i) => (
          <button key={cat} style={{
            padding: '0.4rem 1rem',
            border: `1px solid ${i === 0 ? 'var(--hot)' : 'var(--brd)'}`,
            borderRadius: '20px',
            background: i === 0 ? 'rgba(255,59,92,0.15)' : 'transparent',
            color: i === 0 ? 'var(--hot)' : 'var(--txt2)',
            fontSize: '0.8rem',
            fontWeight: i === 0 ? 700 : 400,
            cursor: 'pointer',
          }}>{cat}</button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '2rem', alignItems: 'start' }}>
        {/* News grid */}
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
            {MOCK_NEWS.map(article => (
              <Link key={article.id} href={`/hirek/${article.slug}`} style={{ textDecoration: 'none' }}>
                <article style={{
                  background: 'var(--s2)',
                  border: '1px solid var(--brd)',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  transition: 'transform 0.2s, border-color 0.2s',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)';
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--hot)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--brd)';
                }}
                >
                  <div style={{ height: '140px', background: 'linear-gradient(135deg, var(--s3), var(--s1))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted)', fontSize: '2rem' }}>◉</div>
                  <div style={{ padding: '1rem' }}>
                    <TypeBadge type={article.type} />
                    <h2 style={{ color: 'var(--txt)', fontWeight: 700, fontSize: '0.95rem', margin: '0.5rem 0 0.4rem', lineHeight: 1.4 }}>{article.title}</h2>
                    <p style={{ color: 'var(--txt2)', fontSize: '0.8rem', margin: '0 0 0.75rem', lineHeight: 1.5 }}>{article.excerpt}</p>
                    <div style={{ display: 'flex', gap: '0.75rem', color: 'var(--muted)', fontSize: '0.75rem' }}>
                      <span>{article.author.username}</span>
                      <span>·</span>
                      <span>{article.readTime} perc</span>
                      <span style={{ marginLeft: 'auto' }}>{article.views.toLocaleString()} megtekintés</span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>

          {/* Pagination placeholder */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '2rem' }}>
            {[1, 2, 3].map(p => (
              <button key={p} style={{
                padding: '0.4rem 0.75rem',
                border: `1px solid ${p === 1 ? 'var(--hot)' : 'var(--brd)'}`,
                borderRadius: '4px',
                background: p === 1 ? 'rgba(255,59,92,0.15)' : 'transparent',
                color: p === 1 ? 'var(--hot)' : 'var(--txt2)',
                cursor: 'pointer',
                fontSize: '0.875rem',
              }}>{p}</button>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div>
          <div style={{ background: 'var(--s2)', border: '1px solid var(--brd)', borderRadius: '10px', padding: '1.25rem' }}>
            <h3 style={{ color: 'var(--txt)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem' }}>
              Trending
            </h3>
            {MOCK_NEWS.slice(0, 4).map((a, i) => (
              <Link key={a.id} href={`/hirek/${a.slug}`} style={{ textDecoration: 'none', display: 'block', marginBottom: '0.75rem' }}>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <span style={{ color: 'var(--muted)', fontWeight: 800, fontSize: '1rem', fontFamily: 'var(--font-barlow-condensed, sans-serif)', flexShrink: 0 }}>{String(i + 1).padStart(2, '0')}</span>
                  <p style={{ color: 'var(--txt)', fontSize: '0.8rem', margin: 0, lineHeight: 1.4, fontWeight: 500 }}>{a.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
