import Link from 'next/link';
import TypeBadge from '@/components/ui/TypeBadge';

export async function generateStaticParams() {
  return [
    { platform: 'PC' },
    { platform: 'PS5' },
    { platform: 'XSX' },
    { platform: 'Switch' },
  ];
}

const PLATFORM_COLORS: Record<string, string> = {
  PC: 'var(--cyan)',
  PS5: 'var(--indigo)',
  XSX: 'var(--green)',
  Switch: 'var(--red)',
};

const MOCK_AUTHOR = { id: '1', username: 'szerkesztoseg', email: 'szerk@gamepulse.hu', role: 'editor' as const, createdAt: '2024-01-01' };

const MOCK_ARTICLES = [
  { id: '1', slug: 'teszt-1', title: 'Kiemelt platform cikk 1', type: 'HÍR' as const, status: 'published' as const, content: [], excerpt: 'Cikk erre a platformra.', coverImage: '', author: MOCK_AUTHOR, publishedAt: '2024-01-01', readTime: 5, views: 5000, tags: [] },
  { id: '2', slug: 'teszt-2', title: 'Kiemelt platform cikk 2', type: 'TEST' as const, status: 'published' as const, content: [], excerpt: 'Másik cikk erre a platformra.', coverImage: '', author: MOCK_AUTHOR, publishedAt: '2024-02-01', readTime: 8, views: 3200, tags: [] },
];

export default async function PlatformPage({ params }: { params: { platform: string } }) {
  const color = PLATFORM_COLORS[params.platform] || 'var(--txt2)';

  return (
    <div style={{ maxWidth: 'var(--max-content)', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <span style={{ color, fontWeight: 800, fontSize: '0.75rem', letterSpacing: '0.1em' }}>◉</span>
        <h1 style={{ color: 'var(--txt)', fontFamily: 'var(--font-barlow-condensed, sans-serif)', fontWeight: 800, fontSize: '2.5rem', letterSpacing: '0.05em', display: 'inline', marginLeft: '0.5rem' }}>
          {params.platform.toUpperCase()}
        </h1>
        <p style={{ color: 'var(--txt2)', fontSize: '0.9rem', marginTop: '0.5rem' }}>Cikkek {params.platform} platformhoz</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem' }}>
        {MOCK_ARTICLES.map(article => (
          <Link key={article.id} href={`/hirek/${article.slug}`} style={{ textDecoration: 'none' }}>
            <article style={{ background: 'var(--s2)', border: '1px solid var(--brd)', borderRadius: '10px', overflow: 'hidden', padding: '1.25rem', transition: 'border-color 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = color)}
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
