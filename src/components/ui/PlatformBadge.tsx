interface PlatformBadgeProps {
  platform: string;
}

const PLATFORM_COLORS: Record<string, string> = {
  PC: 'var(--cyan)',
  PS5: 'var(--indigo)',
  PS4: 'var(--indigo)',
  XSX: 'var(--green)',
  XBO: 'var(--green)',
  Switch: 'var(--red)',
  iOS: 'var(--txt2)',
  Android: 'var(--orange)',
};

export default function PlatformBadge({ platform }: PlatformBadgeProps) {
  const color = PLATFORM_COLORS[platform] || 'var(--txt2)';
  return (
    <span style={{
      display: 'inline-block',
      padding: '0.15rem 0.5rem',
      borderRadius: '3px',
      border: `1px solid ${color}`,
      color,
      fontSize: '0.65rem',
      fontWeight: 600,
      letterSpacing: '0.05em',
      fontFamily: 'var(--font-jetbrains-mono, monospace)',
    }}>
      {platform}
    </span>
  );
}
