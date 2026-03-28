import { Tag } from '@/lib/types';

interface TagPillProps {
  tag: Tag;
  onClick?: (tag: Tag) => void;
}

export default function TagPill({ tag, onClick }: TagPillProps) {
  const color = tag.color || 'var(--txt2)';
  return (
    <span
      onClick={() => onClick?.(tag)}
      style={{
        display: 'inline-block',
        padding: '0.2rem 0.65rem',
        borderRadius: '20px',
        border: `1px solid ${color}44`,
        color: color,
        fontSize: '0.75rem',
        fontWeight: 500,
        cursor: onClick ? 'pointer' : 'default',
        background: `${color}11`,
        transition: 'background 0.15s',
      }}
      onMouseEnter={e => onClick && (e.currentTarget.style.background = `${color}22`)}
      onMouseLeave={e => onClick && (e.currentTarget.style.background = `${color}11`)}
    >
      #{tag.name}
    </span>
  );
}
