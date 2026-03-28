import Link from 'next/link';
import { Article } from '@/lib/types';
import TypeBadge from '@/components/ui/TypeBadge';

interface ArticleCardProps {
  article: Article;
  variant?: 'default' | 'compact' | 'featured';
}

export default function ArticleCard({ article, variant = 'default' }: ArticleCardProps) {
  const isFeatured = variant === 'featured';
  const isCompact = variant === 'compact';

  return (
    <Link href={`/${article.type === 'TEST' ? 'tesztek' : article.type === 'HÍR' ? 'hirek' : article.type === 'GUIDE' ? 'guidok' : 'kritikak'}/${article.slug}`}
      style={{ textDecoration: 'none' }}
    >
      <article style={{
        background: 'var(--s2)',
        border: '1px solid var(--brd)',
        borderRadius: '10px',
        overflow: 'hidden',
        transition: 'transform 0.2s, border-color 0.2s',
        cursor: 'pointer',
        height: '100%',
        display: 'flex',
        flexDirection: isCompact ? 'row' : 'column',
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)';
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--brd2)';
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--brd)';
      }}
      >
        {!isCompact && (
          <div style={{
            height: isFeatured ? '240px' : '180px',
            background: 'var(--s3)',
            position: 'relative',
            overflow: 'hidden',
            flexShrink: 0,
          }}>
            {article.coverImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={article.coverImage}
                alt={article.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              <div style={{
                width: '100%',
                height: '100%',
                background: `linear-gradient(135deg, var(--s3), var(--s1))`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--muted)',
                fontSize: '2rem',
              }}>◈</div>
            )}
            <div style={{ position: 'absolute', top: '0.75rem', left: '0.75rem' }}>
              <TypeBadge type={article.type} />
            </div>
            {article.score && (
              <div style={{
                position: 'absolute',
                bottom: '0.75rem',
                right: '0.75rem',
                background: 'var(--green)',
                color: '#000',
                fontWeight: 800,
                fontSize: '1rem',
                borderRadius: '6px',
                padding: '0.25rem 0.6rem',
              }}>
                {article.score.total}
              </div>
            )}
          </div>
        )}

        <div style={{ padding: isCompact ? '0.75rem' : '1rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {isCompact && <TypeBadge type={article.type} />}
          <h3 style={{
            color: 'var(--txt)',
            fontWeight: 700,
            fontSize: isFeatured ? '1.15rem' : isCompact ? '0.875rem' : '1rem',
            lineHeight: 1.4,
            margin: 0,
          }}>
            {article.title}
          </h3>
          {!isCompact && (
            <p style={{ color: 'var(--txt2)', fontSize: '0.85rem', lineHeight: 1.6, margin: 0, flex: 1 }}>
              {article.excerpt}
            </p>
          )}
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginTop: 'auto' }}>
            <span style={{ color: 'var(--muted)', fontSize: '0.75rem' }}>
              {article.author.username}
            </span>
            <span style={{ color: 'var(--muted)', fontSize: '0.75rem' }}>·</span>
            <span style={{ color: 'var(--muted)', fontSize: '0.75rem' }}>
              {article.readTime} perc
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
