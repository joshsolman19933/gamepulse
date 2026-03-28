import { Article } from '@/lib/types';

interface TypeBadgeProps {
  type: Article['type'];
}

const TYPE_COLORS: Record<Article['type'], string> = {
  HÍR: 'var(--orange)',
  TEST: 'var(--green)',
  GUIDE: 'var(--yellow)',
  KRITIKA: 'var(--cyan)',
  FEATURE: 'var(--purple)',
  PREVIEW: 'var(--indigo)',
};

export default function TypeBadge({ type }: TypeBadgeProps) {
  const color = TYPE_COLORS[type] || 'var(--txt2)';
  return (
    <span style={{
      display: 'inline-block',
      padding: '0.15rem 0.5rem',
      borderRadius: '3px',
      border: `1px solid ${color}`,
      color,
      fontSize: '0.65rem',
      fontWeight: 700,
      letterSpacing: '0.1em',
      fontFamily: 'var(--font-jetbrains-mono, monospace)',
      lineHeight: 1.5,
    }}>
      {type}
    </span>
  );
}
