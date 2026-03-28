import Link from 'next/link';
import ArticleCard from '@/components/article/ArticleCard';
import BreakingTicker from '@/components/layout/BreakingTicker';
import Newsletter from '@/components/ui/Newsletter';
import TypeBadge from '@/components/ui/TypeBadge';
import { Article, Game } from '@/lib/types';

const MOCK_AUTHOR = {
  id: '1',
  username: 'szerkesztoseg',
  email: 'szerk@gamepulse.hu',
  role: 'editor' as const,
  createdAt: '2024-01-01',
};

const MOCK_ARTICLES: Article[] = [
  {
    id: '1',
    slug: 'elden-ring-shadow-of-the-erdtree-teszt',
    title: 'Elden Ring: Shadow of the Erdtree – A FromSoftware remekbe szabott búcsúja',
    type: 'TEST',
    status: 'published',
    content: [],
    excerpt: 'A Shadow of the Erdtree DLC mindent felülmúl, amit valaha kiegészítőtől vártunk. Ez az összefoglaló az Elden Ring legjobb élményeit nyújtja.',
    coverImage: '',
    author: MOCK_AUTHOR,
    score: { graphics: 95, audio: 92, gameplay: 98, story: 90, value: 85, total: 92, verdict: 'KÖTELEZŐ' },
    publishedAt: '2024-06-21',
    readTime: 12,
    views: 45200,
    tags: [{ id: '1', name: 'FromSoftware', slug: 'fromsoftware' }, { id: '2', name: 'RPG', slug: 'rpg' }],
  },
  {
    id: '2',
    slug: 'baldurs-gate-3-goty-2023',
    title: 'Baldur\'s Gate 3 nyerte a The Game Awards 2023 fődíját',
    type: 'HÍR',
    status: 'published',
    content: [],
    excerpt: 'Larian Studios alkotása söpörte le a díjakat a gaming világ legrangosabb ceremóniáján.',
    coverImage: '',
    author: MOCK_AUTHOR,
    publishedAt: '2024-01-10',
    readTime: 4,
    views: 18900,
    tags: [{ id: '3', name: 'GOTY', slug: 'goty' }],
  },
  {
    id: '3',
    slug: 'cyberpunk-2077-ultimate-build-guide',
    title: 'Cyberpunk 2077: A tökéletes build útmutató 2.0 patch után',
    type: 'GUIDE',
    status: 'published',
    content: [],
    excerpt: 'Night City-t meghódítod ezzel az átfogó build útmutatóval. Netrunner, Street Kid és Corpo megközelítések részletesen.',
    coverImage: '',
    author: MOCK_AUTHOR,
    publishedAt: '2024-03-15',
    readTime: 18,
    views: 32100,
    tags: [{ id: '4', name: 'RPG', slug: 'rpg' }, { id: '5', name: 'Build Guide', slug: 'build-guide' }],
  },
  {
    id: '4',
    slug: 'alan-wake-2-teszt',
    title: 'Alan Wake 2 – Remedy legjobb alkotása valaha',
    type: 'TEST',
    status: 'published',
    content: [],
    excerpt: 'A horror-thriller mesterien ötvözi a narratívát és a játékmenetet, új mércét állítva a műfajban.',
    coverImage: '',
    author: MOCK_AUTHOR,
    score: { graphics: 97, audio: 95, gameplay: 88, story: 96, value: 82, total: 91, verdict: 'KÖTELEZŐ' },
    publishedAt: '2023-10-27',
    readTime: 10,
    views: 28700,
    tags: [{ id: '6', name: 'Horror', slug: 'horror' }, { id: '7', name: 'Remedy', slug: 'remedy' }],
  },
  {
    id: '5',
    slug: 'gta-vi-trailer-rekord',
    title: 'GTA VI trailer 90 millió megtekintéssel rekordot döntött',
    type: 'HÍR',
    status: 'published',
    content: [],
    excerpt: 'A Rockstar Games visszatér: a GTA VI első trailere söpörte el az internet.',
    coverImage: '',
    author: MOCK_AUTHOR,
    publishedAt: '2023-12-05',
    readTime: 3,
    views: 67800,
    tags: [{ id: '8', name: 'Rockstar', slug: 'rockstar' }],
  },
  {
    id: '6',
    slug: 'star-wars-outlaws-preview',
    title: 'Star Wars Outlaws – Ubisoft legnagyobb becsvágyú projektje',
    type: 'PREVIEW',
    status: 'published',
    content: [],
    excerpt: 'Az első nyílt világú Star Wars játék ígéretei lenyűgözőek – de megváltja-e a Massive Entertainment?',
    coverImage: '',
    author: MOCK_AUTHOR,
    publishedAt: '2024-04-10',
    readTime: 7,
    views: 15600,
    tags: [{ id: '9', name: 'Star Wars', slug: 'star-wars' }],
  },
];

const MOCK_GAMES: Game[] = [
  {
    id: '1', slug: 'elden-ring', title: 'Elden Ring',
    developer: 'FromSoftware', publisher: 'Bandai Namco',
    releaseDate: '2022-02-25', platforms: ['PC', 'PS5', 'XSX'],
    genres: ['RPG', 'Action'], coverUrl: '', editorialScore: 97, userScore: 9.2,
  },
  {
    id: '2', slug: 'baldurs-gate-3', title: "Baldur's Gate 3",
    developer: 'Larian Studios', publisher: 'Larian Studios',
    releaseDate: '2023-08-03', platforms: ['PC', 'PS5'],
    genres: ['RPG', 'Strategy'], coverUrl: '', editorialScore: 96, userScore: 9.5,
  },
  {
    id: '3', slug: 'alan-wake-2', title: 'Alan Wake 2',
    developer: 'Remedy Entertainment', publisher: 'Epic Games Publishing',
    releaseDate: '2023-10-27', platforms: ['PC', 'PS5', 'XSX'],
    genres: ['Horror', 'Action'], coverUrl: '', editorialScore: 89, userScore: 8.7,
  },
];

export default async function HomePage() {
  const featured = MOCK_ARTICLES[0];
  const latestArticles = MOCK_ARTICLES.slice(1, 5);
  const trendingArticles = MOCK_ARTICLES.slice(0, 4);

  return (
    <div>
      <BreakingTicker />

      {/* Hero Section */}
      <section style={{
        maxWidth: 'var(--max-content)',
        margin: '0 auto',
        padding: '2rem 1.5rem 0',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 340px',
          gap: '1.5rem',
          alignItems: 'start',
        }} className="hero-grid">
          {/* Featured Article */}
          <Link href={`/tesztek/${featured.slug}`} style={{ textDecoration: 'none' }}>
            <div style={{
              background: 'var(--s2)',
              border: '1px solid var(--brd)',
              borderRadius: '12px',
              overflow: 'hidden',
              transition: 'border-color 0.2s',
              cursor: 'pointer',
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--green)')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--brd)')}
            >
              <div style={{
                height: '360px',
                background: 'linear-gradient(135deg, var(--s3) 0%, #1a1a2e 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
              }}>
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(9,9,16,0.9) 0%, transparent 50%)',
                }} />
                <div style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: 'rgba(0,255,136,0.1)',
                  border: '2px solid var(--green)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--green)',
                  fontSize: '2rem',
                }}>◈</div>
                <div style={{ position: 'absolute', bottom: '1.25rem', left: '1.25rem', right: '1.25rem' }}>
                  <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem', alignItems: 'center' }}>
                    <TypeBadge type={featured.type} />
                    <span style={{ color: 'var(--green)', fontSize: '0.75rem', fontWeight: 700 }}>KIEMELT</span>
                    {featured.score && (
                      <span style={{
                        marginLeft: 'auto',
                        background: 'var(--green)',
                        color: '#000',
                        fontWeight: 800,
                        borderRadius: '6px',
                        padding: '0.2rem 0.6rem',
                        fontSize: '1.1rem',
                      }}>{featured.score.total}</span>
                    )}
                  </div>
                  <h1 style={{
                    color: 'var(--txt)',
                    fontWeight: 800,
                    fontSize: '1.6rem',
                    lineHeight: 1.3,
                    margin: '0 0 0.5rem',
                  }}>{featured.title}</h1>
                  <p style={{ color: 'var(--txt2)', fontSize: '0.9rem', margin: 0, lineHeight: 1.6 }}>
                    {featured.excerpt}
                  </p>
                </div>
              </div>
            </div>
          </Link>

          {/* Trending sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <h2 style={{
              color: 'var(--txt2)',
              fontWeight: 700,
              fontSize: '0.75rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              margin: '0 0 0.25rem',
            } as React.CSSProperties}>
              Trending
            </h2>
            {trendingArticles.map((article, i) => (
              <Link key={article.id} href={`/hirek/${article.slug}`} style={{ textDecoration: 'none' }}>
                <div style={{
                  display: 'flex',
                  gap: '0.75rem',
                  alignItems: 'flex-start',
                  padding: '0.75rem',
                  background: 'var(--s2)',
                  border: '1px solid var(--brd)',
                  borderRadius: '8px',
                  transition: 'border-color 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--brd2)')}
                onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--brd)')}
                >
                  <span style={{
                    color: 'var(--muted)',
                    fontWeight: 800,
                    fontSize: '1.1rem',
                    fontFamily: 'var(--font-barlow-condensed, sans-serif)',
                    flexShrink: 0,
                    width: '1.5rem',
                  }}>{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <TypeBadge type={article.type} />
                    <p style={{ color: 'var(--txt)', fontSize: '0.85rem', fontWeight: 600, margin: '0.35rem 0 0', lineHeight: 1.4 }}>
                      {article.title}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <section style={{
        maxWidth: 'var(--max-content)',
        margin: '3rem auto 0',
        padding: '0 1.5rem',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{
            color: 'var(--txt)',
            fontFamily: 'var(--font-barlow-condensed, sans-serif)',
            fontWeight: 800,
            fontSize: '1.5rem',
            letterSpacing: '0.05em',
            margin: 0,
          }}>
            LEGÚJABB CIKKEK
          </h2>
          <Link href="/hirek" style={{ color: 'var(--green)', fontSize: '0.85rem', textDecoration: 'none', fontWeight: 600 }}>
            Összes →
          </Link>
        </div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '1.25rem',
        }}>
          {latestArticles.map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </section>

      {/* Featured Games */}
      <section style={{
        maxWidth: 'var(--max-content)',
        margin: '3rem auto 0',
        padding: '0 1.5rem',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{
            color: 'var(--txt)',
            fontFamily: 'var(--font-barlow-condensed, sans-serif)',
            fontWeight: 800,
            fontSize: '1.5rem',
            letterSpacing: '0.05em',
            margin: 0,
          }}>
            KIEMELT JÁTÉKOK
          </h2>
          <Link href="/jatekek" style={{ color: 'var(--indigo)', fontSize: '0.85rem', textDecoration: 'none', fontWeight: 600 }}>
            Játékadatbázis →
          </Link>
        </div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: '1.25rem',
        }}>
          {MOCK_GAMES.map(game => (
            <Link key={game.id} href={`/jatekek/${game.slug}`} style={{ textDecoration: 'none' }}>
              <div style={{
                background: 'var(--s2)',
                border: '1px solid var(--brd)',
                borderRadius: '10px',
                overflow: 'hidden',
                transition: 'transform 0.2s, border-color 0.2s',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)';
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--indigo)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--brd)';
              }}
              >
                <div style={{
                  height: '140px',
                  background: `linear-gradient(135deg, var(--s3), var(--s1))`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--muted)',
                  fontSize: '3rem',
                }}>◎</div>
                <div style={{ padding: '1rem' }}>
                  <h3 style={{ color: 'var(--txt)', fontWeight: 700, fontSize: '1rem', margin: '0 0 0.35rem' }}>{game.title}</h3>
                  <p style={{ color: 'var(--txt2)', fontSize: '0.8rem', margin: '0 0 0.75rem' }}>{game.developer}</p>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <span style={{ color: 'var(--green)', fontWeight: 800, fontSize: '1rem' }}>
                      {game.editorialScore}
                    </span>
                    <span style={{ color: 'var(--txt2)', fontSize: '0.75rem' }}>/ 100</span>
                    <span style={{ marginLeft: 'auto', color: 'var(--txt2)', fontSize: '0.75rem' }}>
                      {game.platforms.slice(0, 2).join(' · ')}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section style={{
        maxWidth: '640px',
        margin: '4rem auto',
        padding: '0 1.5rem',
      }}>
        <Newsletter />
      </section>
    </div>
  );
}
