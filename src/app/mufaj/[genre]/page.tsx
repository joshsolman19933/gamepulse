import { notFound } from 'next/navigation';
import TypeBadge from '@/components/ui/TypeBadge';
import Link from 'next/link';

export async function generateStaticParams() {
  return [];
}

const MOCK_AUTHOR = { id: '1', username: 'szerkesztoseg', email: 'szerk@gamepulse.hu', role: 'editor' as const, createdAt: '2024-01-01' };

const MOCK_ARTICLES = [
  { id: '1', slug: 'mufaj-cikk-1', title: 'Műfaj cikk 1', type: 'HÍR' as const, status: 'published' as const, content: [], excerpt: 'Cikk ehhez a műfajhoz.', coverImage: '', author: MOCK_AUTHOR, publishedAt: '2024-01-01', readTime: 5, views: 4500, tags: [] },
  { id: '2', slug: 'mufaj-cikk-2', title: 'Műfaj cikk 2', type: 'TEST' as const, status: 'published' as const, content: [], excerpt: 'Teszt cikk a műfajhoz.', coverImage: '', author: MOCK_AUTHOR, publishedAt: '2024-02-01', readTime: 10, views: 7800, tags: [] },
];

export default async function MufajPage({ params }: { params: { genre: string } }) {
  if (!params.genre) notFound();
  const genreLabel = decodeURIComponent(params.genre);

  return (
    <div style={{ maxWidth: 'var(--max-content)', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <span style={{ color: 'var(--purple)', fontWeight: 800, fontSize: '0.75rem', letterSpacing: '0.1em' }}>◆</span>
        <h1 style={{ color: 'var(--txt)', fontFamily: 'var(--font-barlow-condensed, sans-serif)', fontWeight: 800, fontSize: '2.5rem', letterSpacing: '0.05em', display: 'inline', marginLeft: '0.5rem' }}>
          {genreLabel.toUpperCase()}
        </h1>
        <p style={{ color: 'var(--txt2)', fontSize: '0.9rem', marginTop: '0.5rem' }}>Cikkek és játékok {genreLabel} műfajban</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem' }}>
        {MOCK_ARTICLES.map(article => (
          <Link key={article.id} href={`/hirek/${article.slug}`} style={{ textDecoration: 'none' }}>
            <article style={{ background: 'var(--s2)', border: '1px solid var(--brd)', borderRadius: '10px', overflow: 'hidden', padding: '1.25rem', transition: 'border-color 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--purple)')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--brd)')}
            >
              <TypeBadge type={article.type} />
              <h2 style={{ color: 'var(--txt)', fontWeight: 700, fontSize: '1rem', margin: '0.5rem 0 0.4rem', lineHeight: 1.4 }}>{article.title}</h2>
              <p style={{ color: 'var(--txt2)', fontSize: '0.8rem', margin: 0, lineHeight: 1.5 }}>{article.excerpt}</p>
            </article>
          </Link>
        ))}
      </div>
    </div>
  );
}
