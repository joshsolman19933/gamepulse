import { useState, useEffect, useRef } from "react";

/* ── Google Fonts betöltése ── */
const FontLoader = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,400;0,600;0,700;0,800;0,900;1,700&family=IBM+Plex+Serif:ital,wght@0,400;0,500;1,400&family=JetBrains+Mono:wght@400;700&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg:        #090910;
      --surface:   #111119;
      --surface2:  #18181f;
      --border:    #22222e;
      --green:     #00ff88;
      --orange:    #ff6b35;
      --purple:    #a855f7;
      --red:       #ff3366;
      --cyan:      #06d6f5;
      --text:      #e2e2ef;
      --muted:     #7a7a8c;
      --dimmed:    #44445a;
    }

    body { background: var(--bg); color: var(--text); }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(22px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes slideIn {
      from { opacity: 0; transform: translateX(-18px); }
      to   { opacity: 1; transform: translateX(0); }
    }
    @keyframes ticker {
      from { transform: translateX(0); }
      to   { transform: translateX(-50%); }
    }
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50%       { opacity: .45; }
    }
    @keyframes scanline {
      from { background-position: 0 0; }
      to   { background-position: 0 100px; }
    }

    .fade-up { animation: fadeUp .55s ease both; }
    .fade-up-1 { animation: fadeUp .55s .08s ease both; }
    .fade-up-2 { animation: fadeUp .55s .18s ease both; }
    .fade-up-3 { animation: fadeUp .55s .28s ease both; }
    .fade-up-4 { animation: fadeUp .55s .38s ease both; }

    .card-hover {
      transition: transform .2s ease, box-shadow .2s ease;
    }
    .card-hover:hover {
      transform: translateY(-3px);
      box-shadow: 0 12px 40px rgba(0,0,0,.6);
    }

    .nav-link {
      color: var(--muted);
      text-decoration: none;
      font-family: 'Barlow Condensed', sans-serif;
      font-size: 15px;
      font-weight: 700;
      letter-spacing: .06em;
      text-transform: uppercase;
      transition: color .15s;
    }
    .nav-link:hover { color: var(--text); }
    .nav-link.active { color: var(--green); }

    .score-ring {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .ticker-wrap {
      overflow: hidden;
      white-space: nowrap;
    }
    .ticker-inner {
      display: inline-flex;
      animation: ticker 28s linear infinite;
    }

    .verdict-must  { background: var(--green);  color: #000; }
    .verdict-rec   { background: var(--cyan);   color: #000; }
    .verdict-maybe { background: var(--orange); color: #000; }
    .verdict-avoid { background: var(--red);    color: #fff; }

    .type-badge {
      font-family: 'JetBrains Mono', monospace;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: .08em;
      text-transform: uppercase;
      padding: 3px 7px;
      border-radius: 3px;
    }
    .type-TEST  { background: rgba(0,255,136,.15); color: var(--green); border: 1px solid rgba(0,255,136,.3); }
    .type-HÍR   { background: rgba(255,107,53,.15); color: var(--orange); border: 1px solid rgba(255,107,53,.3); }
    .type-GUIDE { background: rgba(168,85,247,.15); color: var(--purple); border: 1px solid rgba(168,85,247,.3); }
    .type-KRITIKA { background: rgba(6,214,245,.15); color: var(--cyan); border: 1px solid rgba(6,214,245,.3); }
    .type-FEATURE { background: rgba(255,51,102,.15); color: var(--red); border: 1px solid rgba(255,51,102,.3); }

    .platform-badge {
      font-family: 'JetBrains Mono', monospace;
      font-size: 9px;
      font-weight: 700;
      padding: 2px 6px;
      border-radius: 3px;
      background: var(--surface2);
      border: 1px solid var(--border);
      color: var(--muted);
    }

    .section-label {
      font-family: 'Barlow Condensed', sans-serif;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: .15em;
      text-transform: uppercase;
      color: var(--muted);
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .section-label::after {
      content: '';
      flex: 1;
      height: 1px;
      background: var(--border);
    }

    .score-num {
      font-family: 'Barlow Condensed', sans-serif;
      font-weight: 900;
      letter-spacing: -.02em;
      line-height: 1;
    }

    .hero-title {
      font-family: 'Barlow Condensed', sans-serif;
      font-weight: 900;
      letter-spacing: -.02em;
      line-height: .95;
      text-transform: uppercase;
    }

    .article-title {
      font-family: 'Barlow Condensed', sans-serif;
      font-weight: 800;
      line-height: 1.1;
      letter-spacing: -.01em;
    }

    .body-text {
      font-family: 'IBM Plex Serif', serif;
      line-height: 1.65;
    }

    input:focus { outline: none; }

    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: var(--bg); }
    ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
  `}</style>
);

/* ── Mock adatok ── */
const HERO = {
  type: "TEST",
  title: "Elden Ring: Nightreign",
  subtitle: "A FromSoftware megint mindent felülír — de ezúttal kooperatívan",
  score: 94,
  verdict: "KÖTELEZŐ",
  verdictClass: "verdict-must",
  platforms: ["PC", "PS5", "XSX"],
  author: "Kovács Péter",
  date: "2025. márc. 10.",
  readTime: "18 perc",
  genre: "Action RPG",
  gradient: "linear-gradient(135deg, #1a0a00 0%, #2d1500 40%, #0a0a0f 100%)",
  accentColor: "#ff6b35",
  img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&q=80",
};

const FEATURED = [
  {
    id: 1, type: "TEST", score: 88,
    title: "Hollow Knight: Silksong",
    excerpt: "Tíz év várakozás — és megérte minden pillanat.",
    platforms: ["PC", "Switch"],
    author: "Nagy Anna", date: "márc. 8.", readTime: "14 perc",
    img: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600&q=80",
    accentColor: "#a855f7",
  },
  {
    id: 2, type: "HÍR", score: null,
    title: "GTA VI megjelenési dátuma végre megerősítve",
    excerpt: "A Rockstar Games bejelentette: 2025 október 14-én érkezik a nagy várva várt folytatás.",
    platforms: ["PS5", "XSX"],
    author: "Tóth Balázs", date: "márc. 9.", readTime: "4 perc",
    img: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=600&q=80",
    accentColor: "#ff6b35",
  },
  {
    id: 3, type: "GUIDE", score: null,
    title: "Monster Hunter Wilds – Teljes fegyvertípus útmutató kezdőknek",
    excerpt: "14 fegyver, végtelen lehetőség. Melyik illik hozzád?",
    platforms: ["PC", "PS5", "XSX"],
    author: "Szabó Réka", date: "márc. 7.", readTime: "22 perc",
    img: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=600&q=80",
    accentColor: "#00ff88",
  },
];

const NEWS = [
  { id: 10, type: "HÍR", title: "Xbox Game Pass: márciusi újdonságok bejelentve", date: "márc. 9.", readTime: "2 perc", hot: true },
  { id: 11, type: "HÍR", title: "Nintendo Direct tavaszi esemény megerősítve", date: "márc. 8.", readTime: "3 perc", hot: true },
  { id: 12, type: "FEATURE", title: "Miért tűntek el a közepes költségvetésű játékok?", date: "márc. 7.", readTime: "10 perc", hot: false },
  { id: 13, type: "HÍR", title: "CD Projekt RED: új IP fejlesztés alatt a Witcher 4 mellett", date: "márc. 6.", readTime: "3 perc", hot: false },
  { id: 14, type: "KRITIKA", title: "Fallout sorozat 2. évad – kritika", date: "márc. 5.", readTime: "8 perc", hot: false },
  { id: 15, type: "HÍR", title: "Steam Deck OLED 2 specifikációi kiszivárogtak", date: "márc. 5.", readTime: "4 perc", hot: false },
];

const REVIEWS = [
  { id: 20, title: "Like a Dragon: Pirate Yakuza in Hawaii", score: 85, verdict: "AJÁNLOTT", verdictClass: "verdict-rec", platforms: ["PC", "PS5"], genre: "JRPG", img: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=400&q=80" },
  { id: 21, title: "Avowed", score: 79, verdict: "MEGFONTOLHATÓ", verdictClass: "verdict-maybe", platforms: ["PC", "XSX"], genre: "RPG", img: "https://images.unsplash.com/photo-1614294149010-950b698f72c0?w=400&q=80" },
  { id: 22, title: "Civilization VII", score: 81, verdict: "AJÁNLOTT", verdictClass: "verdict-rec", platforms: ["PC"], genre: "Strategy", img: "https://images.unsplash.com/photo-1487887235947-a955ef187fea?w=400&q=80" },
  { id: 23, title: "Kingdom Come: Deliverance 2", score: 91, verdict: "KÖTELEZŐ", verdictClass: "verdict-must", platforms: ["PC", "PS5", "XSX"], genre: "RPG", img: "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?w=400&q=80" },
];

const TICKER_ITEMS = [
  "🔥 GTA VI megjelenés: 2025 október 14.",
  "🎮 Nintendo Direct: március 27.",
  "⚡ Game Pass: 8 új játék márciusban",
  "🏆 The Game Awards jelöltek hamarosan",
  "💻 RTX 5090 tesztek élőben",
  "🎯 Elden Ring DLC 2 bejelentés várható",
  "🕹️ Xbox Series X ára csökkent Európában",
];

/* ── ScoreRing komponens ── */
function ScoreRing({ score, size = 56, stroke = 5, color = "#00ff88" }) {
  const r = (size - stroke * 2) / 2;
  const circ = 2 * Math.PI * r;
  const dash = (score / 100) * circ;
  const scoreColor = score >= 85 ? "#00ff88" : score >= 70 ? "#06d6f5" : score >= 55 ? "#ff6b35" : "#ff3366";
  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#1e1e2e" strokeWidth={stroke} />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={scoreColor}
          strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={`${dash} ${circ}`}
          style={{ transition: "stroke-dasharray .8s ease" }} />
      </svg>
      <div style={{
        position: "absolute", inset: 0,
        display: "flex", alignItems: "center", justifyContent: "center",
        flexDirection: "column"
      }}>
        <span className="score-num" style={{ fontSize: size * .32, color: scoreColor }}>{score}</span>
      </div>
    </div>
  );
}

/* ── TypeBadge ── */
function TypeBadge({ type }) {
  return <span className={`type-badge type-${type}`}>{type}</span>;
}

/* ── Navbar ── */
function Navbar({ searchOpen, setSearchOpen }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = ["Tesztek", "Hírek", "Guidok", "Kritikák", "Játékok", "Toplisták"];

  return (
    <header style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(9,9,16,.96)" : "transparent",
      backdropFilter: scrolled ? "blur(18px)" : "none",
      borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
      transition: "all .3s ease",
    }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", height: 64, display: "flex", alignItems: "center", gap: 32 }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 8,
            background: "var(--green)", display: "flex", alignItems: "center",
            justifyContent: "center", fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 900, fontSize: 16, color: "#000", letterSpacing: "-.03em"
          }}>GP</div>
          <span style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 900, fontSize: 20, letterSpacing: "-.02em",
            color: "var(--text)"
          }}>GAME<span style={{ color: "var(--green)" }}>PULSE</span></span>
        </div>

        {/* Nav links */}
        <nav style={{ display: "flex", gap: 24, flex: 1 }}>
          {navLinks.map(l => (
            <a key={l} href="#" className={`nav-link${l === "Tesztek" ? " active" : ""}`}>{l}</a>
          ))}
        </nav>

        {/* Right side */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button onClick={() => setSearchOpen(true)} style={{
            background: "var(--surface)", border: "1px solid var(--border)",
            borderRadius: 8, padding: "7px 14px",
            display: "flex", alignItems: "center", gap: 8,
            color: "var(--muted)", cursor: "pointer",
            fontFamily: "'JetBrains Mono', monospace", fontSize: 12,
            transition: "border-color .15s",
          }}
            onMouseEnter={e => e.currentTarget.style.borderColor = "var(--green)"}
            onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}
          >
            <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <circle cx={11} cy={11} r={8}/><path d="m21 21-4.35-4.35"/>
            </svg>
            Keresés...
            <span style={{ color: "var(--dimmed)", marginLeft: 4 }}>⌘K</span>
          </button>
          <button style={{
            background: "var(--green)", color: "#000",
            border: "none", borderRadius: 8,
            padding: "8px 16px", cursor: "pointer",
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 800, fontSize: 14, letterSpacing: ".04em",
          }}>BELÉPÉS</button>
        </div>
      </div>
    </header>
  );
}

/* ── BreakingTicker ── */
function BreakingTicker() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div style={{
      background: "var(--surface)", borderBottom: "1px solid var(--border)",
      height: 36, display: "flex", alignItems: "center", overflow: "hidden",
    }}>
      <div style={{
        background: "var(--orange)", color: "#000", padding: "0 16px",
        height: "100%", display: "flex", alignItems: "center",
        fontFamily: "'Barlow Condensed', sans-serif",
        fontWeight: 800, fontSize: 12, letterSpacing: ".1em",
        flexShrink: 0, gap: 6,
      }}>
        <span style={{ display: "inline-block", width: 7, height: 7, borderRadius: "50%", background: "#000", animation: "pulse 1.2s infinite" }} />
        BREAKING
      </div>
      <div className="ticker-wrap" style={{ flex: 1, paddingLeft: 24 }}>
        <div className="ticker-inner">
          {doubled.map((item, i) => (
            <span key={i} style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 13, fontWeight: 600,
              color: "var(--muted)", paddingRight: 60,
              letterSpacing: ".02em",
            }}>{item}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── HeroSection ── */
function HeroSection() {
  const scoreColor = "#00ff88";
  return (
    <section style={{
      position: "relative",
      minHeight: "88vh",
      display: "flex",
      alignItems: "flex-end",
      overflow: "hidden",
      paddingTop: 64,
    }}>
      {/* Háttérkép */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `url(${HERO.img})`,
        backgroundSize: "cover", backgroundPosition: "center top",
        filter: "brightness(.35) saturate(.7)",
      }} />
      {/* Gradiens overlay */}
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(to right, rgba(9,9,16,.98) 38%, rgba(9,9,16,.4) 70%, rgba(9,9,16,.1) 100%)",
      }} />
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(to top, rgba(9,9,16,1) 0%, transparent 50%)",
      }} />
      {/* Zajszerű textúra overlay */}
      <div style={{
        position: "absolute", inset: 0, opacity: .04,
        backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
        backgroundSize: "200px",
      }} />

      {/* Tartalom */}
      <div style={{ position: "relative", maxWidth: 1280, margin: "0 auto", padding: "0 24px 72px", width: "100%" }}>
        <div style={{ maxWidth: 640 }}>
          <div className="fade-up" style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
            <TypeBadge type={HERO.type} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "var(--muted)" }}>{HERO.genre}</span>
            <span style={{ color: "var(--dimmed)" }}>·</span>
            {HERO.platforms.map(p => <span key={p} className="platform-badge">{p}</span>)}
          </div>

          <h1 className={`hero-title fade-up-1`} style={{ fontSize: "clamp(52px, 7vw, 88px)", color: "var(--text)", marginBottom: 16 }}>
            {HERO.title}
          </h1>
          <p className={`body-text fade-up-2`} style={{ fontSize: 18, color: "var(--muted)", marginBottom: 32, maxWidth: 520, lineHeight: 1.55 }}>
            {HERO.subtitle}
          </p>

          <div className="fade-up-3" style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
            {/* Score */}
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <ScoreRing score={HERO.score} size={72} stroke={6} />
              <div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "var(--muted)", marginBottom: 4 }}>SZERKESZTŐI PONTSZÁM</div>
                <div className={`type-badge ${HERO.verdictClass}`} style={{ fontSize: 12, padding: "4px 10px" }}>{HERO.verdict}</div>
              </div>
            </div>

            <div style={{ width: 1, height: 48, background: "var(--border)" }} />

            {/* Meta */}
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "var(--muted)", lineHeight: 2 }}>
              <div>✍️ {HERO.author}</div>
              <div>📅 {HERO.date} · ⏱ {HERO.readTime}</div>
            </div>

            <button style={{
              marginLeft: "auto",
              background: "var(--green)", color: "#000",
              border: "none", borderRadius: 10,
              padding: "14px 28px", cursor: "pointer",
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 800, fontSize: 16, letterSpacing: ".05em",
              display: "flex", alignItems: "center", gap: 8,
              transition: "transform .15s, box-shadow .15s",
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.04)"; e.currentTarget.style.boxShadow = "0 0 28px rgba(0,255,136,.35)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "none"; }}
            >
              TESZT OLVASÁSA
              <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                <path d="m9 18 6-6-6-6"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Featured Grid ── */
function FeaturedGrid() {
  return (
    <section style={{ maxWidth: 1280, margin: "0 auto", padding: "56px 24px 0" }}>
      <div style={{ marginBottom: 24 }}>
        <p className="section-label">Kiemelt tartalom</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
        {FEATURED.map((art, i) => (
          <article key={art.id} className="card-hover" style={{
            background: "var(--surface)",
            borderRadius: 14,
            border: "1px solid var(--border)",
            overflow: "hidden",
            cursor: "pointer",
            animation: `fadeUp .5s ${i * .1 + .1}s ease both`,
          }}>
            <div style={{ position: "relative", height: 180, overflow: "hidden" }}>
              <img src={art.img} alt={art.title} style={{
                width: "100%", height: "100%", objectFit: "cover",
                transition: "transform .35s ease",
              }}
                onMouseEnter={e => e.target.style.transform = "scale(1.06)"}
                onMouseLeave={e => e.target.style.transform = "scale(1)"}
              />
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(to top, rgba(9,9,16,.9) 0%, transparent 60%)",
              }} />
              <div style={{ position: "absolute", top: 12, left: 12 }}>
                <TypeBadge type={art.type} />
              </div>
              {art.score && (
                <div style={{ position: "absolute", bottom: 12, right: 12 }}>
                  <ScoreRing score={art.score} size={48} stroke={4} />
                </div>
              )}
            </div>
            <div style={{ padding: "18px 18px 20px" }}>
              <div style={{ display: "flex", gap: 6, marginBottom: 10, flexWrap: "wrap" }}>
                {art.platforms.map(p => <span key={p} className="platform-badge">{p}</span>)}
              </div>
              <h3 className="article-title" style={{ fontSize: 20, color: "var(--text)", marginBottom: 8 }}>{art.title}</h3>
              <p className="body-text" style={{ fontSize: 13, color: "var(--muted)", marginBottom: 16, lineHeight: 1.55 }}>{art.excerpt}</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "var(--dimmed)" }}>
                  {art.author} · {art.date}
                </span>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "var(--dimmed)" }}>
                  ⏱ {art.readTime}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ── TwoColumn: Hírek + Tesztek ── */
function TwoColumnSection() {
  return (
    <section style={{ maxWidth: 1280, margin: "0 auto", padding: "56px 24px 0", display: "grid", gridTemplateColumns: "1fr 380px", gap: 32 }}>

      {/* Bal: Legújabb tesztek */}
      <div>
        <p className="section-label" style={{ marginBottom: 24 }}>Legújabb tesztek</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {REVIEWS.map((rev, i) => (
            <article key={rev.id} className="card-hover" style={{
              background: "var(--surface)", borderRadius: 12,
              border: "1px solid var(--border)", overflow: "hidden",
              cursor: "pointer",
              animation: `fadeUp .5s ${i * .08 + .1}s ease both`,
            }}>
              <div style={{ position: "relative", height: 140 }}>
                <img src={rev.img} alt={rev.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(9,9,16,.95) 0%, transparent 55%)" }} />
                <div style={{ position: "absolute", bottom: 10, left: 10, right: 10, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                  <div>
                    <div className={`type-badge ${rev.verdictClass}`} style={{ fontSize: 9, padding: "2px 6px" }}>{rev.verdict}</div>
                  </div>
                  <ScoreRing score={rev.score} size={44} stroke={4} />
                </div>
              </div>
              <div style={{ padding: "14px 14px 16px" }}>
                <div style={{ marginBottom: 6 }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "var(--muted)", textTransform: "uppercase", letterSpacing: ".08em" }}>{rev.genre}</span>
                </div>
                <h4 className="article-title" style={{ fontSize: 16, color: "var(--text)", marginBottom: 8 }}>{rev.title}</h4>
                <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                  {rev.platforms.map(p => <span key={p} className="platform-badge">{p}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
        <button style={{
          marginTop: 20, width: "100%", background: "transparent",
          border: "1px solid var(--border)", borderRadius: 10,
          padding: "13px", color: "var(--muted)", cursor: "pointer",
          fontFamily: "'Barlow Condensed', sans-serif",
          fontWeight: 700, fontSize: 14, letterSpacing: ".06em",
          transition: "border-color .15s, color .15s",
        }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--green)"; e.currentTarget.style.color = "var(--green)"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--muted)"; }}
        >
          ÖSSZES TESZT →
        </button>
      </div>

      {/* Jobb: Hírek feed */}
      <div>
        <p className="section-label" style={{ marginBottom: 24 }}>Friss hírek</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {NEWS.map((item, i) => (
            <article key={item.id} style={{
              padding: "14px 16px",
              borderRadius: 10,
              cursor: "pointer",
              display: "flex", alignItems: "flex-start", gap: 12,
              transition: "background .15s",
              animation: `slideIn .45s ${i * .07}s ease both`,
            }}
              onMouseEnter={e => e.currentTarget.style.background = "var(--surface)"}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}
            >
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, paddingTop: 2 }}>
                <TypeBadge type={item.type} />
                {item.hot && (
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "var(--orange)", fontWeight: 700 }}>🔥 HOT</span>
                )}
              </div>
              <div style={{ flex: 1 }}>
                <h4 className="article-title" style={{ fontSize: 15, color: "var(--text)", marginBottom: 6, lineHeight: 1.2 }}>{item.title}</h4>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "var(--dimmed)" }}>
                  {item.date} · {item.readTime}
                </span>
              </div>
              <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="var(--dimmed)" strokeWidth={2} style={{ flexShrink: 0, marginTop: 4 }}>
                <path d="m9 18 6-6-6-6"/>
              </svg>
            </article>
          ))}
        </div>
        <button style={{
          marginTop: 12, width: "100%", background: "transparent",
          border: "1px solid var(--border)", borderRadius: 10,
          padding: "13px", color: "var(--muted)", cursor: "pointer",
          fontFamily: "'Barlow Condensed', sans-serif",
          fontWeight: 700, fontSize: 14, letterSpacing: ".06em",
          transition: "border-color .15s, color .15s",
        }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--orange)"; e.currentTarget.style.color = "var(--orange)"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--muted)"; }}
        >
          ÖSSZES HÍR →
        </button>

        {/* Newsletter widget */}
        <div style={{
          marginTop: 24, background: "var(--surface)",
          border: "1px solid var(--border)", borderRadius: 12,
          padding: "20px",
        }}>
          <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 18, marginBottom: 6 }}>
            📬 GamePulse <span style={{ color: "var(--green)" }}>Heti</span>
          </div>
          <p className="body-text" style={{ fontSize: 13, color: "var(--muted)", marginBottom: 14 }}>
            A legjobb játéktesztek és hírek minden héten egyenesen a postaládádba.
          </p>
          <div style={{ display: "flex", gap: 8 }}>
            <input type="email" placeholder="email@cimed.hu" style={{
              flex: 1, background: "var(--bg)", border: "1px solid var(--border)",
              borderRadius: 8, padding: "9px 12px",
              color: "var(--text)", fontFamily: "'JetBrains Mono', monospace", fontSize: 12,
              transition: "border-color .15s",
            }}
              onFocus={e => e.target.style.borderColor = "var(--green)"}
              onBlur={e => e.target.style.borderColor = "var(--border)"}
            />
            <button style={{
              background: "var(--green)", color: "#000",
              border: "none", borderRadius: 8,
              padding: "9px 16px", cursor: "pointer",
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 800, fontSize: 13,
            }}>FELIRATKOZÁS</button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Platform Shortcuts ── */
function PlatformSection() {
  const platforms = [
    { name: "PC", icon: "🖥️", color: "#06d6f5", count: "342 cikk" },
    { name: "PlayStation 5", icon: "🎮", color: "#0070d1", count: "218 cikk" },
    { name: "Xbox Series X", icon: "🟩", color: "#107c10", count: "156 cikk" },
    { name: "Nintendo Switch", icon: "🔴", color: "#e4000f", count: "189 cikk" },
    { name: "Mobile", icon: "📱", color: "#a855f7", count: "87 cikk" },
  ];
  return (
    <section style={{ maxWidth: 1280, margin: "0 auto", padding: "56px 24px 0" }}>
      <p className="section-label" style={{ marginBottom: 24 }}>Platformok szerint</p>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        {platforms.map(p => (
          <button key={p.name} className="card-hover" style={{
            background: "var(--surface)", border: "1px solid var(--border)",
            borderRadius: 12, padding: "18px 24px",
            display: "flex", alignItems: "center", gap: 12,
            cursor: "pointer", flex: "1 1 160px",
            transition: "border-color .15s",
          }}
            onMouseEnter={e => e.currentTarget.style.borderColor = p.color}
            onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}
          >
            <span style={{ fontSize: 26 }}>{p.icon}</span>
            <div style={{ textAlign: "left" }}>
              <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 16, color: "var(--text)" }}>{p.name}</div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "var(--muted)" }}>{p.count}</div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

/* ── Search Overlay ── */
function SearchOverlay({ open, onClose }) {
  const [q, setQ] = useState("");
  const inputRef = useRef(null);
  useEffect(() => { if (open) { setTimeout(() => inputRef.current?.focus(), 80); } }, [open]);
  useEffect(() => {
    const onKey = e => { if (e.key === "Escape") onClose(); if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); onClose(); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const suggestions = ["Elden Ring", "GTA VI", "Monster Hunter Wilds", "Hollow Knight", "Cyberpunk 2077"];

  if (!open) return null;
  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, zIndex: 200,
      background: "rgba(9,9,16,.92)", backdropFilter: "blur(12px)",
      display: "flex", alignItems: "flex-start", justifyContent: "center",
      paddingTop: "15vh",
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        width: "100%", maxWidth: 640,
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: 16, overflow: "hidden",
        boxShadow: "0 32px 80px rgba(0,0,0,.7)",
        animation: "fadeUp .2s ease both",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 20px", borderBottom: "1px solid var(--border)" }}>
          <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth={2}>
            <circle cx={11} cy={11} r={8}/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input ref={inputRef} value={q} onChange={e => setQ(e.target.value)}
            placeholder="Keresés játékokban, cikkekben..."
            style={{
              flex: 1, background: "transparent", border: "none",
              color: "var(--text)", fontFamily: "'IBM Plex Serif', serif",
              fontSize: 17,
            }}
          />
          <kbd onClick={onClose} style={{
            fontFamily: "'JetBrains Mono', monospace", fontSize: 12,
            color: "var(--muted)", background: "var(--bg)",
            border: "1px solid var(--border)", borderRadius: 6,
            padding: "2px 8px", cursor: "pointer",
          }}>ESC</kbd>
        </div>
        <div style={{ padding: "16px 20px" }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "var(--dimmed)", letterSpacing: ".1em", marginBottom: 12 }}>NÉPSZERŰ KERESÉSEK</div>
          {suggestions.map(s => (
            <div key={s} style={{
              padding: "10px 12px", borderRadius: 8, cursor: "pointer",
              display: "flex", alignItems: "center", gap: 10,
              transition: "background .12s",
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 16, fontWeight: 600, color: "var(--muted)",
            }}
              onMouseEnter={e => { e.currentTarget.style.background = "var(--surface2)"; e.currentTarget.style.color = "var(--text)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--muted)"; }}
            >
              <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>
              </svg>
              {s}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Footer ── */
function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid var(--border)",
      marginTop: 80, padding: "48px 24px",
      maxWidth: 1280, marginLeft: "auto", marginRight: "auto",
    }}>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 48 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
            <div style={{ width: 32, height: 32, borderRadius: 7, background: "var(--green)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 14, color: "#000" }}>GP</div>
            <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 18 }}>GAME<span style={{ color: "var(--green)" }}>PULSE</span></span>
          </div>
          <p className="body-text" style={{ fontSize: 13, color: "var(--muted)", maxWidth: 280, lineHeight: 1.65 }}>
            Magyarország legjobb játékmagazinja. Független tesztek, mélyreható kritikák, friss hírek a gaming világ minden szegletéből.
          </p>
        </div>
        {[
          { title: "Tartalom", links: ["Tesztek", "Hírek", "Guidok", "Kritikák", "Toplisták"] },
          { title: "Platform", links: ["PC", "PlayStation", "Xbox", "Nintendo", "Mobile"] },
          { title: "Rólunk", links: ["Csapatunk", "Kapcsolat", "Hirdetés", "Adatkezelés", "GYIK"] },
        ].map(col => (
          <div key={col.title}>
            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 13, letterSpacing: ".08em", color: "var(--muted)", marginBottom: 14 }}>{col.title.toUpperCase()}</div>
            {col.links.map(l => (
              <a key={l} href="#" style={{
                display: "block", fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: 15, fontWeight: 600, color: "var(--dimmed)",
                textDecoration: "none", marginBottom: 8, transition: "color .12s",
              }}
                onMouseEnter={e => e.target.style.color = "var(--text)"}
                onMouseLeave={e => e.target.style.color = "var(--dimmed)"}
              >{l}</a>
            ))}
          </div>
        ))}
      </div>
      <div style={{ borderTop: "1px solid var(--border)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "var(--dimmed)" }}>
          © 2025 GamePulse. Minden jog fenntartva.
        </span>
        <div style={{ display: "flex", gap: 16 }}>
          {["Twitter/X", "Discord", "YouTube", "RSS"].map(s => (
            <a key={s} href="#" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "var(--dimmed)", textDecoration: "none", transition: "color .12s" }}
              onMouseEnter={e => e.target.style.color = "var(--green)"}
              onMouseLeave={e => e.target.style.color = "var(--dimmed)"}
            >{s}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}

/* ── App ── */
export default function App() {
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handler = e => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <>
      <FontLoader />
      <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
        <Navbar searchOpen={searchOpen} setSearchOpen={setSearchOpen} />
        <div style={{ paddingTop: 64 }}>
          <BreakingTicker />
        </div>
        <HeroSection />
        <FeaturedGrid />
        <TwoColumnSection />
        <PlatformSection />
        <Footer />
      </div>
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
