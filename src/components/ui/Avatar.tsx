interface AvatarProps {
  initials?: string;
  imageUrl?: string;
  size?: number;
  color?: string;
}

export default function Avatar({ initials = '?', imageUrl, size = 36, color = 'var(--green)' }: AvatarProps) {
  return (
    <div style={{
      width: size,
      height: size,
      borderRadius: '50%',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: imageUrl ? 'transparent' : `${color}22`,
      border: `1px solid ${color}44`,
      flexShrink: 0,
      fontSize: size * 0.38,
      fontWeight: 700,
      color,
    }}>
      {imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={imageUrl} alt={initials} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      ) : (
        initials.substring(0, 2).toUpperCase()
      )}
    </div>
  );
}
