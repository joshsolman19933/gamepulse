'use client';

import { useEffect, useState } from 'react';

interface ScoreBarProps {
  label: string;
  score: number;
  color?: string;
}

function scoreColor(score: number): string {
  if (score >= 80) return 'var(--green)';
  if (score >= 60) return 'var(--cyan)';
  if (score >= 40) return 'var(--orange)';
  return 'var(--red)';
}

export default function ScoreBar({ label, score, color }: ScoreBarProps) {
  const [width, setWidth] = useState(0);
  const barColor = color || scoreColor(score);

  useEffect(() => {
    const t = setTimeout(() => setWidth(score), 150);
    return () => clearTimeout(t);
  }, [score]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ color: 'var(--txt2)', fontSize: '0.8rem' }}>{label}</span>
        <span style={{ color: barColor, fontWeight: 700, fontSize: '0.875rem' }}>{score}</span>
      </div>
      <div style={{ height: '6px', background: 'var(--s3)', borderRadius: '3px', overflow: 'hidden' }}>
        <div style={{
          height: '100%',
          width: `${width}%`,
          background: barColor,
          borderRadius: '3px',
          transition: 'width 0.8s ease',
        }} />
      </div>
    </div>
  );
}
