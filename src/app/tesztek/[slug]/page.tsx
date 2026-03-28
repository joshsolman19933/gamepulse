import { notFound } from 'next/navigation';
import TypeBadge from '@/components/ui/TypeBadge';
import ScoreRing from '@/components/score/ScoreRing';
import ScoreBar from '@/components/score/ScoreBar';
import VerdictBanner from '@/components/score/VerdictBanner';
import Link from 'next/link';

export async function generateStaticParams() {
  return [];
}

const MOCK_AUTHOR = { id: '1', username: 'szerkesztoseg', email: 'szerk@gamepulse.hu', role: 'editor' as const, createdAt: '2024-01-01' };

const MOCK_ARTICLE = {
  id: '1',
  slug: 'sample',
  title: 'Minta játék teszt',
  type: 'TEST' as const,
  status: 'published' as const,
  content: [],
  excerpt: 'Átfogó teszt egy minta játékról a GamePulse standardjai szerint.',
  coverImage: '',
  author: MOCK_AUTHOR,
  score: { graphics: 92, audio: 88, gameplay: 95, story: 87, value: 82, total: 90, verdict: 'KÖTELEZŐ' as const },
  publishedAt: '2024-01-15',
  readTime: 12,
  views: 25000,
  tags: [{ id: '1', name: 'RPG', slug: 'rpg' }, { id: '2', name: 'Action', slug: 'action' }],
};

export default async function TesztCikkPage({ params }: { params: { slug: string } }) {
  const article = params.slug ? { ...MOCK_ARTICLE, slug: params.slug } : null;
  if (!article) notFound();

  const score = article.score;

  return (
    <div>
      {/* Hero */}
      <div style={{ height: '400px', background: 'linear-gradient(135deg, var(--s3), var(--s1))', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(9,9,16,1) 0%, transparent 60%)' }} />
        <div style={{ color: 'var(--muted)', fontSize: '5rem' }}>◈</div>
        <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 'var(--max-article)', padding: '0 1.5rem' }}>
          <TypeBadge type={article.type} />
          <h1 style={{ color: 'var(--txt)', fontWeight: 800, fontSize: '2.2rem', lineHeight: 1.2, margin: '0.5rem 0', maxWidth: '640px' }}>{article.title}</h1>
        </div>
      </div>

      <div style={{ maxWidth: 'var(--max-content)', margin: '0 auto', padding: '2rem 1.5rem', display: 'grid', gridTemplateColumns: '1fr 320px', gap: '2.5rem', alignItems: 'start' }}>
        {/* Main content */}
        <div>
          <div style={{ display: 'flex', gap: '1rem', color: 'var(--txt2)', fontSize: '0.8rem', marginBottom: '2rem', flexWrap: 'wrap', borderBottom: '1px solid var(--brd)', paddingBottom: '1rem' }}>
            <span>Szerző: <strong style={{ color: 'var(--txt)' }}>{article.author.username}</strong></span>
            <span>·</span>
            <span>{article.publishedAt}</span>
            <span>·</span>
            <span>{article.readTime} perc olvasás</span>
            <span>·</span>
            <span>{article.views.toLocaleString()} megtekintés</span>
          </div>

          <p style={{ color: 'var(--txt)', fontSize: '1.1rem', lineHeight: 1.8, marginBottom: '2rem', fontStyle: 'italic', borderLeft: '3px solid var(--green)', paddingLeft: '1.25rem', fontFamily: 'var(--font-lora, serif)' }}>
            {article.excerpt}
          </p>

          <div style={{ color: 'var(--txt)', lineHeight: 1.8 }}>
            {[1, 2, 3].map(i => (
              <div key={i}>
                <h2 style={{ color: 'var(--txt)', fontWeight: 700, fontSize: '1.3rem', margin: '2rem 0 1rem' }}>
                  {i === 1 ? 'Bevezetés és összefoglaló' : i === 2 ? 'Játékmenet és mechanikák' : 'Grafika és hangvilág'}
                </h2>
                <p style={{ color: 'var(--txt2)', marginBottom: '1rem' }}>
                  Ez egy minta bekezdés a teszt tartalmához. A teljes tartalom az éles rendszerből töltődik be, ahol a szerkesztők a tényleges játékmenetről, grafikáról és hanghatásokról számolnak be.
                </p>
              </div>
            ))}
          </div>

          {score && (
            <div style={{ marginTop: '3rem' }}>
              <VerdictBanner verdict={score.verdict} />
            </div>
          )}

          <div style={{ marginTop: '2rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {article.tags.map(tag => (
              <span key={tag.id} style={{ padding: '0.2rem 0.65rem', border: '1px solid var(--brd)', borderRadius: '20px', color: 'var(--txt2)', fontSize: '0.75rem' }}>#{tag.name}</span>
            ))}
          </div>
        </div>

        {/* Score sidebar */}
        {score && (
          <div style={{ position: 'sticky', top: '80px' }}>
            <div style={{ background: 'var(--s2)', border: '1px solid var(--brd)', borderRadius: '12px', padding: '1.5rem' }}>
              <h3 style={{ color: 'var(--txt2)', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>ÉRTÉKELÉS</h3>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
                <ScoreRing score={score.total} size={120} label="Összpontszám" />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <ScoreBar label="Grafika" score={score.graphics} />
                <ScoreBar label="Audio" score={score.audio} />
                <ScoreBar label="Gameplay" score={score.gameplay} />
                <ScoreBar label="Történet" score={score.story} />
                <ScoreBar label="Ár/érték" score={score.value} />
              </div>
              <div style={{ marginTop: '1.5rem', padding: '0.75rem', background: 'rgba(0,255,136,0.07)', border: '1px solid var(--green)', borderRadius: '8px', textAlign: 'center' }}>
                <span style={{ color: 'var(--green)', fontWeight: 800, fontSize: '0.9rem', letterSpacing: '0.05em' }}>{score.verdict}</span>
              </div>
            </div>
            <Link href="/tesztek" style={{ display: 'block', marginTop: '1rem', textAlign: 'center', color: 'var(--txt2)', fontSize: '0.85rem', textDecoration: 'none' }}>
              ← Vissza a tesztekhez
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
