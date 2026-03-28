import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--s1)',
      borderTop: '1px solid var(--brd)',
      marginTop: '4rem',
      padding: '3rem 1.5rem 2rem',
    }}>
      <div style={{
        maxWidth: 'var(--max-content)',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '2rem',
      }}>
        <div>
          <div style={{
            fontFamily: 'var(--font-barlow-condensed, "Barlow Condensed", sans-serif)',
            fontWeight: 800,
            fontSize: '1.4rem',
            color: 'var(--green)',
            marginBottom: '0.5rem',
          }}>
            GAME<span style={{ color: 'var(--txt)' }}>PULSE</span>
          </div>
          <p style={{ color: 'var(--txt2)', fontSize: '0.85rem', lineHeight: 1.6 }}>
            Magyar gaming magazin. Tesztek, hírek, guidok és közösség.
          </p>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            {['Twitter', 'Discord', 'YouTube'].map(s => (
              <a key={s} href="#" style={{ color: 'var(--txt2)', fontSize: '0.8rem', textDecoration: 'none' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--green)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--txt2)')}
              >{s}</a>
            ))}
          </div>
        </div>

        <div>
          <h4 style={{ color: 'var(--txt)', fontWeight: 600, marginBottom: '1rem', fontSize: '0.85rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Tartalom</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {[['Tesztek', '/tesztek'], ['Hírek', '/hirek'], ['Guidok', '/guidok'], ['Kritikák', '/kritikak']].map(([label, href]) => (
              <Link key={href} href={href} style={{ color: 'var(--txt2)', fontSize: '0.85rem', textDecoration: 'none' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--txt)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--txt2)')}
              >{label}</Link>
            ))}
          </div>
        </div>

        <div>
          <h4 style={{ color: 'var(--txt)', fontWeight: 600, marginBottom: '1rem', fontSize: '0.85rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Közösség</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {[['Toplista', '/toplista'], ['Keresés', '/kereses']].map(([label, href]) => (
              <Link key={href} href={href} style={{ color: 'var(--txt2)', fontSize: '0.85rem', textDecoration: 'none' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--txt)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--txt2)')}
              >{label}</Link>
            ))}
          </div>
        </div>

        <div>
          <h4 style={{ color: 'var(--txt)', fontWeight: 600, marginBottom: '1rem', fontSize: '0.85rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Rólunk</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {[['Kapcsolat', '#'], ['Hirdetés', '#'], ['GYIK', '#']].map(([label, href]) => (
              <a key={label} href={href} style={{ color: 'var(--txt2)', fontSize: '0.85rem', textDecoration: 'none' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--txt)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--txt2)')}
              >{label}</a>
            ))}
          </div>
        </div>
      </div>

      <div style={{
        maxWidth: 'var(--max-content)',
        margin: '2rem auto 0',
        paddingTop: '1.5rem',
        borderTop: '1px solid var(--brd)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem',
      }}>
        <p style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>
          © {new Date().getFullYear()} GamePulse. Minden jog fenntartva.
        </p>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          {['Adatvédelem', 'Süti szabályzat', 'ÁSZF'].map(label => (
            <a key={label} href="#" style={{ color: 'var(--muted)', fontSize: '0.8rem', textDecoration: 'none' }}>{label}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
