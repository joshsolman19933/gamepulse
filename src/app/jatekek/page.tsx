export const revalidate = 60;

import Link from 'next/link';
import { Game } from '@/lib/types';

const MOCK_GAMES: Game[] = [
  { id: '1', slug: 'elden-ring', title: 'Elden Ring', developer: 'FromSoftware', publisher: 'Bandai Namco', releaseDate: '2022-02-25', platforms: ['PC', 'PS5', 'XSX'], genres: ['RPG', 'Action'], coverUrl: '', editorialScore: 97, userScore: 9.2, metacritic: 96 },
  { id: '2', slug: 'baldurs-gate-3', title: "Baldur's Gate 3", developer: 'Larian Studios', publisher: 'Larian Studios', releaseDate: '2023-08-03', platforms: ['PC', 'PS5'], genres: ['RPG', 'Strategy'], coverUrl: '', editorialScore: 96, userScore: 9.5, metacritic: 96 },
  { id: '3', slug: 'alan-wake-2', title: 'Alan Wake 2', developer: 'Remedy Entertainment', publisher: 'Epic Games Publishing', releaseDate: '2023-10-27', platforms: ['PC', 'PS5', 'XSX'], genres: ['Horror', 'Action'], coverUrl: '', editorialScore: 89, userScore: 8.7 },
  { id: '4', slug: 'starfield', title: 'Starfield', developer: 'Bethesda Game Studios', publisher: 'Bethesda Softworks', releaseDate: '2023-09-06', platforms: ['PC', 'XSX'], genres: ['RPG', 'SciFi'], coverUrl: '', editorialScore: 73, userScore: 7.1, metacritic: 83 },
  { id: '5', slug: 'spider-man-2', title: "Marvel's Spider-Man 2", developer: 'Insomniac Games', publisher: 'Sony Interactive Entertainment', releaseDate: '2023-10-20', platforms: ['PS5'], genres: ['Action', 'Adventure'], coverUrl: '', editorialScore: 89, userScore: 8.8, metacritic: 90 },
  { id: '6', slug: 'zelda-tears-of-the-kingdom', title: 'The Legend of Zelda: Tears of the Kingdom', developer: 'Nintendo', publisher: 'Nintendo', releaseDate: '2023-05-12', platforms: ['Switch'], genres: ['Adventure', 'Action'], coverUrl: '', editorialScore: 96, userScore: 9.1, metacritic: 96 },
];

const PLATFORMS = ['Mind', 'PC', 'PS5', 'XSX', 'Switch'];
const GENRES = ['Mind', 'RPG', 'Action', 'Horror', 'Strategy', 'Adventure'];

export default async function JatekokPage() {
  return (
    <div style={{ maxWidth: 'var(--max-content)', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'baseline', marginBottom: '0.5rem' }}>
          <span style={{ color: 'var(--indigo)', fontWeight: 800, fontSize: '0.75rem', letterSpacing: '0.1em' }}>◎</span>
          <h1 style={{ color: 'var(--txt)', fontFamily: 'var(--font-barlow-condensed, sans-serif)', fontWeight: 800, fontSize: '2.5rem', letterSpacing: '0.05em', margin: 0 }}>JÁTÉKADATBÁZIS</h1>
        </div>
        <p style={{ color: 'var(--txt2)', fontSize: '0.9rem' }}>Értékelt játékok gyűjteménye platformok és műfajok szerint</p>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Keresés játékban..."
          style={{ flex: 1, minWidth: '200px', padding: '0.6rem 1rem', background: 'var(--s2)', border: '1px solid var(--brd)', borderRadius: '8px', color: 'var(--txt)', fontSize: '0.875rem', outline: 'none' }}
        />
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
        <span style={{ color: 'var(--txt2)', fontSize: '0.75rem', alignSelf: 'center', letterSpacing: '0.05em' }}>PLATFORM:</span>
        {PLATFORMS.map((p, i) => (
          <button key={p} style={{ padding: '0.3rem 0.75rem', border: `1px solid ${i === 0 ? 'var(--indigo)' : 'var(--brd)'}`, borderRadius: '20px', background: i === 0 ? 'rgba(99,102,241,0.15)' : 'transparent', color: i === 0 ? 'var(--indigo)' : 'var(--txt2)', fontSize: '0.75rem', cursor: 'pointer' }}>{p}</button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
        <span style={{ color: 'var(--txt2)', fontSize: '0.75rem', alignSelf: 'center', letterSpacing: '0.05em' }}>MŰFAJ:</span>
        {GENRES.map((g, i) => (
          <button key={g} style={{ padding: '0.3rem 0.75rem', border: `1px solid ${i === 0 ? 'var(--purple)' : 'var(--brd)'}`, borderRadius: '20px', background: i === 0 ? 'rgba(168,85,247,0.15)' : 'transparent', color: i === 0 ? 'var(--purple)' : 'var(--txt2)', fontSize: '0.75rem', cursor: 'pointer' }}>{g}</button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.25rem' }}>
        {MOCK_GAMES.map(game => (
          <Link key={game.id} href={`/jatekek/${game.slug}`} style={{ textDecoration: 'none' }}>
            <div style={{
              background: 'var(--s2)',
              border: '1px solid var(--brd)',
              borderRadius: '12px',
              overflow: 'hidden',
              transition: 'transform 0.2s, border-color 0.2s',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)';
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--indigo)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--brd)';
            }}
            >
              <div style={{ height: '150px', background: 'linear-gradient(135deg, var(--s3), var(--s1))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--indigo)', fontSize: '3rem', position: 'relative' }}>
                ◎
                {game.editorialScore && (
                  <div style={{ position: 'absolute', top: '0.75rem', right: '0.75rem', background: game.editorialScore >= 90 ? 'var(--green)' : game.editorialScore >= 75 ? 'var(--cyan)' : game.editorialScore >= 60 ? 'var(--orange)' : 'var(--red)', color: '#000', fontWeight: 800, borderRadius: '6px', padding: '0.2rem 0.5rem', fontSize: '0.875rem' }}>
                    {game.editorialScore}
                  </div>
                )}
              </div>
              <div style={{ padding: '1rem' }}>
                <h3 style={{ color: 'var(--txt)', fontWeight: 700, fontSize: '0.95rem', margin: '0 0 0.25rem', lineHeight: 1.3 }}>{game.title}</h3>
                <p style={{ color: 'var(--txt2)', fontSize: '0.775rem', margin: '0 0 0.75rem' }}>{game.developer}</p>
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                  {game.platforms.slice(0, 3).map(p => (
                    <span key={p} style={{ padding: '0.1rem 0.4rem', border: '1px solid var(--brd)', borderRadius: '3px', color: 'var(--txt2)', fontSize: '0.65rem' }}>{p}</span>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  {game.userScore && <span style={{ color: 'var(--txt2)', fontSize: '0.75rem' }}>Felhasználói: <strong style={{ color: 'var(--cyan)' }}>{game.userScore}</strong></span>}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
