import { notFound } from 'next/navigation';
import ScoreRing from '@/components/score/ScoreRing';
import Link from 'next/link';

export async function generateStaticParams() {
  return [];
}

const MOCK_GAME = {
  id: '1', slug: 'sample', title: 'Minta Játék', developer: 'Sample Developer',
  publisher: 'Sample Publisher', releaseDate: '2024-01-01',
  platforms: ['PC', 'PS5', 'XSX'], genres: ['RPG', 'Action'],
  coverUrl: '', editorialScore: 90, userScore: 8.9, metacritic: 88,
};

const TABS = ['Áttekintés', 'Cikkek', 'Média', 'Értékelések'];

export default async function JatekDetailPage({ params }: { params: { slug: string } }) {
  const game = params.slug ? { ...MOCK_GAME, slug: params.slug } : null;
  if (!game) notFound();

  return (
    <div>
      {/* Hero */}
      <div style={{ height: '380px', background: 'linear-gradient(135deg, var(--s3), #0a001a)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(9,9,16,1) 0%, transparent 50%)' }} />
        <div style={{ color: 'var(--indigo)', fontSize: '6rem' }}>◎</div>
        <div style={{ position: 'absolute', bottom: '2rem', left: '2rem', right: '2rem', maxWidth: 'var(--max-content)', margin: '0 auto' }}>
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
            {game.platforms.map(p => (
              <span key={p} style={{ padding: '0.15rem 0.5rem', border: '1px solid var(--indigo)', borderRadius: '3px', color: 'var(--indigo)', fontSize: '0.65rem', fontWeight: 600 }}>{p}</span>
            ))}
          </div>
          <h1 style={{ color: 'var(--txt)', fontWeight: 800, fontSize: '2.5rem', margin: '0 0 0.25rem' }}>{game.title}</h1>
          <p style={{ color: 'var(--txt2)', margin: 0 }}>{game.developer} · {game.publisher}</p>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ borderBottom: '1px solid var(--brd)', background: 'var(--s1)' }}>
        <div style={{ maxWidth: 'var(--max-content)', margin: '0 auto', padding: '0 1.5rem', display: 'flex', gap: '0' }}>
          {TABS.map((tab, i) => (
            <button key={tab} style={{
              padding: '1rem 1.5rem',
              background: 'none',
              border: 'none',
              borderBottom: `2px solid ${i === 0 ? 'var(--indigo)' : 'transparent'}`,
              color: i === 0 ? 'var(--indigo)' : 'var(--txt2)',
              fontWeight: i === 0 ? 700 : 400,
              fontSize: '0.875rem',
              cursor: 'pointer',
            }}>{tab}</button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 'var(--max-content)', margin: '0 auto', padding: '2rem 1.5rem', display: 'grid', gridTemplateColumns: '1fr 300px', gap: '2rem' }}>
        <div>
          <h2 style={{ color: 'var(--txt)', fontWeight: 700, fontSize: '1.2rem', marginBottom: '1rem' }}>Áttekintés</h2>
          <p style={{ color: 'var(--txt2)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
            Részletes leírás a játékról. Megjelenési dátum: {game.releaseDate}. Műfajok: {game.genres.join(', ')}.
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
            {game.genres.map(g => (
              <span key={g} style={{ padding: '0.3rem 0.75rem', border: '1px solid var(--brd)', borderRadius: '20px', color: 'var(--txt2)', fontSize: '0.8rem' }}>{g}</span>
            ))}
          </div>
          <h3 style={{ color: 'var(--txt)', fontWeight: 700, fontSize: '1rem', marginBottom: '1rem' }}>Kapcsolódó cikkek</h3>
          <p style={{ color: 'var(--txt2)', fontSize: '0.875rem' }}>Hamarosan érhetők el cikkek ehhez a játékhoz.</p>
        </div>

        <div>
          <div style={{ background: 'var(--s2)', border: '1px solid var(--brd)', borderRadius: '12px', padding: '1.5rem', marginBottom: '1rem' }}>
            <h3 style={{ color: 'var(--txt2)', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>ÉRTÉKELÉSEK</h3>
            <div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: '1.5rem' }}>
              {game.editorialScore && <ScoreRing score={game.editorialScore} size={90} label="Szerkesztői" />}
              {game.userScore && (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem' }}>
                  <div style={{ width: 90, height: 90, borderRadius: '50%', border: '8px solid var(--cyan)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ color: 'var(--cyan)', fontWeight: 800, fontSize: '1.4rem' }}>{game.userScore}</span>
                  </div>
                  <span style={{ color: 'var(--txt2)', fontSize: '0.7rem' }}>Felhasználói</span>
                </div>
              )}
            </div>
            {game.metacritic && (
              <div style={{ padding: '0.75rem', background: 'var(--s3)', borderRadius: '6px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: 'var(--txt2)', fontSize: '0.8rem' }}>Metacritic</span>
                <span style={{ color: 'var(--yellow)', fontWeight: 800 }}>{game.metacritic}</span>
              </div>
            )}
          </div>

          <div style={{ background: 'var(--s2)', border: '1px solid var(--brd)', borderRadius: '12px', padding: '1.25rem' }}>
            <h3 style={{ color: 'var(--txt2)', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem' }}>JÁTÉK ADATOK</h3>
            {[['Fejlesztő', game.developer], ['Kiadó', game.publisher], ['Megjelenés', game.releaseDate], ['Platform', game.platforms.join(', ')]].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid var(--brd)', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--txt2)' }}>{k}</span>
                <span style={{ color: 'var(--txt)', fontWeight: 500 }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
