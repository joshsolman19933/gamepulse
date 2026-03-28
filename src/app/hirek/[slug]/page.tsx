import { notFound } from 'next/navigation';
import TypeBadge from '@/components/ui/TypeBadge';
import Link from 'next/link';

export async function generateStaticParams() {
  return [];
}

const MOCK_AUTHOR = { id: '1', username: 'szerkesztoseg', email: 'szerk@gamepulse.hu', role: 'editor' as const, createdAt: '2024-01-01' };

const MOCK_ARTICLE = {
  id: '1',
  slug: 'sample',
  title: 'Minta hír cím',
  type: 'HÍR' as const,
  status: 'published' as const,
  content: [],
  excerpt: 'Ez egy minta hír részlet a GamePulse oldalán.',
  coverImage: '',
  author: MOCK_AUTHOR,
  publishedAt: '2024-01-01',
  readTime: 3,
  views: 1500,
  tags: [{ id: '1', name: 'Gaming', slug: 'gaming' }],
};

export default async function HirCikkPage({ params }: { params: { slug: string } }) {
  // In production this would fetch from API
  const article = params.slug ? { ...MOCK_ARTICLE, slug: params.slug } : null;
  if (!article) notFound();

  return (
    <div style={{ maxWidth: 'var(--max-article)', margin: '0 auto', padding: '2rem 1.5rem' }}>
      {/* Breadcrumb */}
      <nav style={{ display: 'flex', gap: '0.5rem', color: 'var(--txt2)', fontSize: '0.8rem', marginBottom: '1.5rem', alignItems: 'center' }}>
        <Link href="/" style={{ color: 'var(--txt2)', textDecoration: 'none' }}>Főoldal</Link>
        <span>/</span>
        <Link href="/hirek" style={{ color: 'var(--txt2)', textDecoration: 'none' }}>Hírek</Link>
        <span>/</span>
        <span style={{ color: 'var(--txt)' }}>{article.slug}</span>
      </nav>

      <div style={{ marginBottom: '1rem' }}>
        <TypeBadge type={article.type} />
      </div>

      <h1 style={{
        color: 'var(--txt)',
        fontWeight: 800,
        fontSize: '2rem',
        lineHeight: 1.3,
        marginBottom: '1rem',
      }}>{article.title}</h1>

      <div style={{ display: 'flex', gap: '1rem', color: 'var(--txt2)', fontSize: '0.8rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        <span>Szerző: <strong style={{ color: 'var(--txt)' }}>{article.author.username}</strong></span>
        <span>·</span>
        <span>{article.publishedAt}</span>
        <span>·</span>
        <span>{article.readTime} perc olvasás</span>
        <span>·</span>
        <span>{article.views.toLocaleString()} megtekintés</span>
      </div>

      {/* Cover image placeholder */}
      <div style={{
        height: '300px',
        background: 'linear-gradient(135deg, var(--s3), var(--s1))',
        borderRadius: '12px',
        marginBottom: '2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--muted)',
        fontSize: '3rem',
        border: '1px solid var(--brd)',
      }}>◉</div>

      {/* Content */}
      <div style={{ color: 'var(--txt)', lineHeight: 1.8, fontSize: '1rem' }}>
        <p style={{ marginBottom: '1.5rem' }}>{article.excerpt}</p>
        <p style={{ color: 'var(--txt2)', fontSize: '0.9rem' }}>
          A teljes tartalom csak a publikált verzióban érhető el. Ez egy statikus demó oldal a GamePulse projekthez.
        </p>
      </div>

      {/* Tags */}
      {article.tags.length > 0 && (
        <div style={{ marginTop: '2rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {article.tags.map(tag => (
            <span key={tag.id} style={{
              padding: '0.2rem 0.65rem',
              border: '1px solid var(--brd)',
              borderRadius: '20px',
              color: 'var(--txt2)',
              fontSize: '0.75rem',
            }}>#{tag.name}</span>
          ))}
        </div>
      )}
    </div>
  );
}
