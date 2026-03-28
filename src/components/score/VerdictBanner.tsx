import { Score } from '@/lib/types';

interface VerdictBannerProps {
  verdict: Score['verdict'];
  text?: string;
}

const VERDICT_CONFIG: Record<Score['verdict'], { color: string; icon: string; description: string }> = {
  KÖTELEZŐ: {
    color: 'var(--green)',
    icon: '★',
    description: 'Kihagyhatatlan élmény, kötelező darab minden gyűjteménybe.',
  },
  AJÁNLOTT: {
    color: 'var(--cyan)',
    icon: '◆',
    description: 'Kiváló alkotás, melegen ajánljuk minden rajongónak.',
  },
  MEGFONTOLHATÓ: {
    color: 'var(--orange)',
    icon: '◈',
    description: 'Vannak erényei, de érdemes várni az akciókra.',
  },
  KERÜLD: {
    color: 'var(--red)',
    icon: '✕',
    description: 'Sajnos nem tudjuk ajánlani ezt a terméket.',
  },
};

export default function VerdictBanner({ verdict, text }: VerdictBannerProps) {
  const config = VERDICT_CONFIG[verdict];
  return (
    <div style={{
      border: `2px solid ${config.color}`,
      borderRadius: '12px',
      padding: '1.5rem',
      background: `${config.color}11`,
      display: 'flex',
      gap: '1rem',
      alignItems: 'center',
    }}>
      <span style={{ fontSize: '2.5rem', color: config.color, lineHeight: 1 }}>{config.icon}</span>
      <div>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'baseline', marginBottom: '0.25rem' }}>
          <span style={{ color: 'var(--txt2)', fontSize: '0.75rem', letterSpacing: '0.1em' }}>VERDIKT:</span>
          <span style={{ color: config.color, fontWeight: 800, fontSize: '1.25rem', letterSpacing: '0.05em' }}>{verdict}</span>
        </div>
        <p style={{ color: 'var(--txt2)', fontSize: '0.875rem', margin: 0, lineHeight: 1.5 }}>
          {text || config.description}
        </p>
      </div>
    </div>
  );
}
