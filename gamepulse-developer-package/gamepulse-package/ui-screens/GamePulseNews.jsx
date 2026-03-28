import { useState, useEffect, useRef } from "react";

const G = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,400;0,600;0,700;0,800;0,900;1,800&family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400;1,6..72,500&family=JetBrains+Mono:wght@400;500;700&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --bg:    #07080f;
      --s1:    #0b0c16;
      --s2:    #10111e;
      --s3:    #161728;
      --s4:    #1c1d30;
      --brd:   #1c1d2e;
      --brd2:  #272840;
      --hot:   #ff3b5c;
      --hot2:  #ff6b81;
      --org:   #f97316;
      --grn:   #10b981;
      --pur:   #8b5cf6;
      --cyn:   #06b6d4;
      --ylw:   #f59e0b;
      --txt:   #e2e3f2;
      --txt2:  #8e8faa;
      --muted: #4a4b64;
      --fh:    'Barlow Condensed', sans-serif;
      --fb:    'Newsreader', serif;
      --fm:    'JetBrains Mono', monospace;
    }
    html { scroll-behavior: smooth; }
    body { background: var(--bg); color: var(--txt); font-family: var(--fb); }
    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: var(--brd2); border-radius: 3px; }

    @keyframes fadeUp   { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
    @keyframes fadeIn   { from{opacity:0} to{opacity:1} }
    @keyframes ticker   { from{transform:translateX(0)} to{transform:translateX(-50%)} }
    @keyframes pulse    { 0%,100%{opacity:1} 50%{opacity:.3} }
    @keyframes hotGlow  { 0%,100%{box-shadow:0 0 10px rgba(255,59,92,.2)} 50%{box-shadow:0 0 22px rgba(255,59,92,.45)} }

    .fu  { animation: fadeUp .4s ease both; }
    .fu1 { animation: fadeUp .4s .07s ease both; }
    .fu2 { animation: fadeUp .4s .14s ease both; }
    .fu3 { animation: fadeUp .4s .21s ease both; }

    .nav-a { font-family:var(--fh); font-weight:700; font-size:14px;
      letter-spacing:.06em; text-transform:uppercase; color:var(--txt2);
      text-decoration:none; transition:color .15s; }
    .nav-a:hover { color:var(--txt); }

    .ticker-outer { overflow:hidden; white-space:nowrap; flex:1; }
    .ticker-inner { display:inline-flex; animation:ticker 32s linear infinite; }
    .ticker-inner:hover { animation-play-state:paused; }

    .cat-pill { font-family:var(--fm); font-size:11px; font-weight:700;
      padding:6px 14px; border-radius:20px; border:1px solid var(--brd2);
      background:var(--s2); color:var(--txt2); cursor:pointer;
      transition:all .15s; white-space:nowrap; }
    .cat-pill:hover { background:var(--s3); color:var(--txt); }
    .cat-pill.active { border-color:var(--hot); background:rgba(255,59,92,.1); color:var(--hot2); }

    .card-base { background:var(--s1); border:1px solid var(--brd);
      border-radius:14px; overflow:hidden; cursor:pointer;
      transition:transform .2s ease, border-color .2s ease; }
    .card-base:hover { transform:translateY(-3px); border-color:var(--brd2); }

    .breaking-badge { background:var(--hot); color:#fff;
      font-family:var(--fm); font-size:9px; font-weight:700;
      letter-spacing:.12em; padding:3px 8px; border-radius:3px;
      animation:hotGlow 2s ease infinite; }
    .hot-badge { background:rgba(249,115,22,.15); color:var(--org);
      font-family:var(--fm); font-size:9px; font-weight:700;
      letter-spacing:.1em; padding:3px 8px; border-radius:3px;
      border:1px solid rgba(249,115,22,.3); }

    .t-HÍR     { background:rgba(255,59,92,.12);  color:var(--hot2); border:1px solid rgba(255,59,92,.22); }
    .t-TESZT   { background:rgba(16,185,129,.12);  color:var(--grn);  border:1px solid rgba(16,185,129,.22); }
    .t-GUIDE   { background:rgba(245,158,11,.12);  color:var(--ylw);  border:1px solid rgba(245,158,11,.22); }
    .t-FEATURE { background:rgba(139,92,246,.12);  color:var(--pur);  border:1px solid rgba(139,92,246,.22); }
    .t-PREVIEW { background:rgba(6,182,212,.12);   color:var(--cyn);  border:1px solid rgba(6,182,212,.22); }
    .t-badge { font-family:var(--fm); font-size:10px; font-weight:700;
      letter-spacing:.07em; padding:3px 8px; border-radius:4px; }

    .tag-p { font-family:var(--fm); font-size:10px; font-weight:700;
      padding:3px 9px; border-radius:20px; border:1px solid var(--brd2);
      color:var(--txt2); background:var(--s3); cursor:pointer; transition:all .15s; }
    .tag-p:hover { border-color:var(--hot); color:var(--hot2); }

    .trend-num { font-family:var(--fh); font-weight:900; font-size:34px;
      line-height:1; color:var(--s4); letter-spacing:-.02em; min-width:34px; }

    .search-overlay { position:fixed; inset:0; z-index:300;
      background:rgba(7,8,15,.94); backdrop-filter:blur(16px);
      display:flex; align-items:flex-start; justify-content:center;
      padding-top:14vh; animation:fadeIn .2s ease; }

    .page-btn { width:36px; height:36px; border-radius:8px; border:1px solid var(--brd2);
      background:var(--s2); color:var(--txt2); font-family:var(--fm); font-size:13px;
      cursor:pointer; transition:all .15s; display:flex; align-items:center; justify-content:center; }
    .page-btn:hover { border-color:var(--hot); color:var(--hot2); }
    .page-btn.active { border-color:var(--hot); background:rgba(255,59,92,.1); color:var(--hot2); }

    .nl-input { background:var(--s2); border:1px solid var(--brd2);
      border-radius:8px; padding:10px 14px; color:var(--txt);
      font-family:var(--fm); font-size:12px; width:100%;
      transition:border-color .15s; }
    .nl-input:focus { outline:none; border-color:var(--hot); }
    .nl-input::placeholder { color:var(--muted); }

    .live-dot { display:inline-block; width:7px; height:7px; border-radius:50%;
      background:var(--hot); animation:pulse 1.1s infinite; }

    .rprog { position:fixed; top:0; left:0; height:3px; z-index:400;
      background:linear-gradient(90deg,var(--hot),var(--hot2));
      transition:width .1s linear; border-radius:0 2px 2px 0; }

    .time-ago { font-family:var(--fm); font-size:10px; color:var(--muted); }

    input:focus, textarea:focus { outline:none; }
    button { cursor:pointer; }
    a { text-decoration:none; }
  `}</style>
);

/* ─── Mock adatok ─── */
const BREAKING = [
  "🔴 GTA VI megjelenés megerősítve: 2025. október 14.",
  "⚡ Xbox Game Pass áremelés bejelentve — részletek belül",
  "🎮 Nintendo Direct holnap 18:00-kor",
  "🏆 The Game Awards 2025 jelöltjei holnap érkeznek",
  "💻 RTX 5090 Ti specs kiszivárogtak",
  "🔥 Elden Ring Nightreign 1.1 patch ma éjjel",
];

const CATEGORIES = ["Összes", "Ipar", "Megjelenések", "Patch & Update", "Hardver", "Esport", "Film & Sorozat", "Indie"];

const NEWS_ITEMS = [
  {
    id: 1, type: "HÍR", category: "Megjelenések", isBreaking: true, isHot: true,
    title: "GTA VI megjelenési dátuma végre megerősítve – október 14.",
    excerpt: "A Rockstar Games hivatalosan bejelentette a hosszan várt Grand Theft Auto VI megjelenési dátumát. A játék PS5-re és Xbox Series X|S-re érkezik először, PC-re 2026 elején.",
    author: "Tóth Balázs", avatar: "TB", date: "2025-03-09", timeAgo: "2 órája",
    readTime: "5 perc", views: 84200, comments: 412,
    img: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=900&q=80",
    tags: ["gta-vi", "rockstar", "ps5", "xbox"],
  },
  {
    id: 2, type: "HÍR", category: "Hardver", isBreaking: false, isHot: true,
    title: "NVIDIA RTX 5090 Ti specifikációk kiszivárogtak – monstruózus teljesítmény várható",
    excerpt: "Megbízható forrásokból szivárogtak ki az RTX 5090 Ti várható specifikációi. A kártya 32 GB GDDR7 memóriával és egy teljesen új Blackwell architektúrával érkezhet.",
    author: "Kovács Péter", avatar: "KP", date: "2025-03-09", timeAgo: "4 órája",
    readTime: "6 perc", views: 41300, comments: 187,
    img: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=900&q=80",
    tags: ["nvidia", "rtx", "gpu", "hardver"],
  },
  {
    id: 3, type: "HÍR", category: "Patch & Update", isBreaking: false, isHot: false,
    title: "Elden Ring: Nightreign 1.1-es patch – crossplay és teljesítményjavítások",
    excerpt: "A FromSoftware kiadta a Nightreign első nagyobb frissítését, amely hozzáadja a régóta várt crossplay funkciót PC és konzol között.",
    author: "Nagy Anna", avatar: "NA", date: "2025-03-09", timeAgo: "5 órája",
    readTime: "4 perc", views: 28900, comments: 143,
    img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=900&q=80",
    tags: ["elden-ring", "patch", "fromsoft", "crossplay"],
  },
  {
    id: 4, type: "HÍR", category: "Ipar", isBreaking: false, isHot: false,
    title: "Xbox Game Pass áremelés: Ultimate tier 5 euróval drágul márciustól",
    excerpt: "A Microsoft bejelentette, hogy az Xbox Game Pass Ultimate előfizetés ára 19,99 euróra emelkedik március 31-étől.",
    author: "Tóth Balázs", avatar: "TB", date: "2025-03-08", timeAgo: "1 napja",
    readTime: "4 perc", views: 36100, comments: 298,
    img: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=900&q=80",
    tags: ["xbox", "game-pass", "microsoft", "ár"],
  },
  {
    id: 5, type: "PREVIEW", category: "Megjelenések", isBreaking: false, isHot: false,
    title: "Death Stranding 2 demó benyomások – Kojima megint megosztó alkotást készít",
    excerpt: "Játszottunk a Death Stranding 2 első két órájával a tokiói bemutatón. Még látványosabb, még filozofikusabb.",
    author: "Kiss Dávid", avatar: "KD", date: "2025-03-08", timeAgo: "1 napja",
    readTime: "10 perc", views: 19800, comments: 76,
    img: "https://images.unsplash.com/photo-1614294149010-950b698f72c0?w=900&q=80",
    tags: ["death-stranding", "kojima", "preview", "ps5"],
  },
  {
    id: 6, type: "HÍR", category: "Esport", isBreaking: false, isHot: false,
    title: "Worlds 2025 helyszíne Seoul – rekordnéző számot vár a Riot Games",
    excerpt: "A League of Legends 2025-ös Worlds döntőjét Szöulban rendezik, a koreai fővárosi stadionban. 8 millió egyidejű néző várható.",
    author: "Szabó Réka", avatar: "SR", date: "2025-03-08", timeAgo: "1 napja",
    readTime: "3 perc", views: 14500, comments: 62,
    img: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=900&q=80",
    tags: ["lol", "worlds", "esport", "riot"],
  },
  {
    id: 7, type: "FEATURE", category: "Ipar", isBreaking: false, isHot: false,
    title: "Miért tűntek el a közepes AAA játékok – és ki nyerte ezzel a legtöbbet?",
    excerpt: "A gaming ipar egyre inkább a gigantikus blockbuster és a kis indie játékok felé tolódik. Hosszú elemzés a piaci erők mögött.",
    author: "Nagy Anna", avatar: "NA", date: "2025-03-07", timeAgo: "2 napja",
    readTime: "14 perc", views: 22100, comments: 134,
    img: "https://images.unsplash.com/photo-1487887235947-a955ef187fea?w=900&q=80",
    tags: ["ipar", "aaa", "indie", "elemzés"],
  },
  {
    id: 8, type: "HÍR", category: "Film & Sorozat", isBreaking: false, isHot: false,
    title: "Fallout sorozat 2. évad – Amazon Prime megerősítette a produkciót",
    excerpt: "Az Amazon Prime Video megerősítette a Fallout sorozat 2. évadát. Az első évad a platform legnézettebb sorozatává vált.",
    author: "Kiss Dávid", avatar: "KD", date: "2025-03-07", timeAgo: "2 napja",
    readTime: "3 perc", views: 18700, comments: 95,
    img: "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?w=900&q=80",
    tags: ["fallout", "sorozat", "amazon"],
  },
  {
    id: 9, type: "HÍR", category: "Indie", isBreaking: false, isHot: false,
    title: "Hades III Early Access dátum bejelentve – Supergiant Games meglepetése",
    excerpt: "A Supergiant Games bejelentette a Hades III korai hozzáférésének indulási dátumát. Ez a fejlesztők legnagyobb projektje valaha.",
    author: "Kovács Péter", avatar: "KP", date: "2025-03-06", timeAgo: "3 napja",
    readTime: "4 perc", views: 31200, comments: 221,
    img: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=900&q=80",
    tags: ["hades", "supergiant", "indie", "early-access"],
  },
];

const TRENDING = [
  { rank: 1, title: "GTA VI dátum megerősítve", views: "84K", id: 1 },
  { rank: 2, title: "Hades III Early Access", views: "31K", id: 9 },
  { rank: 3, title: "Xbox Game Pass áremelés", views: "36K", id: 4 },
  { rank: 4, title: "RTX 5090 Ti szivárgás", views: "41K", id: 2 },
  { rank: 5, title: "Death Stranding 2 demó", views: "19K", id: 5 },
];

const EDITORS_PICK = [
  { title: "Miért tűntek el a közepes AAA játékok?", type: "FEATURE", author: "Nagy Anna", readTime: "14 perc", id: 7 },
  { title: "Death Stranding 2 demó benyomások", type: "PREVIEW", author: "Kiss Dávid", readTime: "10 perc", id: 5 },
  { title: "Worlds 2025 helyszíne Seoul", type: "HÍR", author: "Szabó Réka", readTime: "3 perc", id: 6 },
];

/* ── Helpers ── */
const fmtNum = n => n >= 1000 ? (n / 1000).toFixed(0) + "K" : String(n);

function Avatar({ initials, size = 30, color = "var(--hot)" }) {
  return (
    <div style={{ width: size, height: size, borderRadius: size / 3, background: color + "22", border: `1px solid ${color}44`, color, fontFamily: "var(--fm)", fontWeight: 700, fontSize: size * .34, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{initials}</div>
  );
}

function TypeBadge({ type }) {
  return <span className={`t-badge t-${type}`}>{type}</span>;
}

/* ── Navbar ── */
function Navbar({ progress, onSearch }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <>
      <div className="rprog" style={{ width: `${progress}%` }} />
      <header style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 200, height: 60, background: scrolled ? "rgba(7,8,15,.95)" : "transparent", backdropFilter: scrolled ? "blur(18px)" : "none", borderBottom: scrolled ? "1px solid var(--brd)" : "1px solid transparent", transition: "all .3s", display: "flex", alignItems: "center", padding: "0 28px", gap: 28 }}>
        <a href="#" style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 30, height: 30, borderRadius: 7, background: "var(--hot)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--fh)", fontWeight: 900, fontSize: 13, color: "#fff" }}>GP</div>
          <span style={{ fontFamily: "var(--fh)", fontWeight: 900, fontSize: 17, letterSpacing: "-.01em" }}>GAME<span style={{ color: "var(--hot2)" }}>PULSE</span></span>
        </a>
        <nav style={{ display: "flex", gap: 22, flex: 1 }}>
          {["Tesztek", "Hírek", "Guidok", "Kritikák", "Játékok"].map(l => (
            <a key={l} href="#" className="nav-a" style={{ color: l === "Hírek" ? "var(--hot2)" : undefined }}>{l}</a>
          ))}
        </nav>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <button onClick={onSearch} style={{ background: "var(--s2)", border: "1px solid var(--brd2)", borderRadius: 8, padding: "7px 14px", display: "flex", alignItems: "center", gap: 8, color: "var(--txt2)", fontFamily: "var(--fm)", fontSize: 12, transition: "border-color .15s" }}
            onMouseEnter={e => e.currentTarget.style.borderColor = "var(--hot)"}
            onMouseLeave={e => e.currentTarget.style.borderColor = "var(--brd2)"}
          >
            <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><circle cx={11} cy={11} r={8} /><path d="m21 21-4.35-4.35" /></svg>
            Keresés<span style={{ color: "var(--muted)", marginLeft: 2 }}>⌘K</span>
          </button>
          <button style={{ background: "var(--hot)", color: "#fff", border: "none", borderRadius: 8, padding: "7px 16px", fontFamily: "var(--fh)", fontWeight: 800, fontSize: 13 }}>BELÉPÉS</button>
        </div>
      </header>
    </>
  );
}

/* ── Breaking ticker ── */
function BreakingTicker() {
  const doubled = [...BREAKING, ...BREAKING];
  return (
    <div style={{ background: "var(--s1)", borderBottom: "1px solid var(--brd)", height: 38, display: "flex", alignItems: "center", overflow: "hidden" }}>
      <div style={{ background: "var(--hot)", color: "#fff", padding: "0 16px", height: "100%", display: "flex", alignItems: "center", gap: 8, fontFamily: "var(--fm)", fontWeight: 700, fontSize: 11, letterSpacing: ".1em", flexShrink: 0 }}>
        <span className="live-dot" />ÉLŐK
      </div>
      <div className="ticker-outer">
        <div className="ticker-inner">
          {doubled.map((item, i) => (
            <span key={i} style={{ fontFamily: "var(--fh)", fontWeight: 600, fontSize: 14, color: "var(--txt2)", paddingRight: 56 }}>{item}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Page Hero ── */
function NewsHero() {
  return (
    <div style={{ background: "var(--s1)", borderBottom: "1px solid var(--brd)", padding: "40px 28px 32px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div className="fu" style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
          <span className="live-dot" />
          <span style={{ fontFamily: "var(--fm)", fontSize: 10, fontWeight: 700, letterSpacing: ".12em", color: "var(--muted)" }}>HÍREK & AKTUALITÁSOK</span>
        </div>
        <h1 className="fu1" style={{ fontFamily: "var(--fh)", fontWeight: 900, fontSize: "clamp(42px, 6vw, 72px)", lineHeight: .95, letterSpacing: "-.02em", textTransform: "uppercase", marginBottom: 12 }}>
          Gaming <span style={{ color: "var(--hot)" }}>Hírek</span>
        </h1>
        <p className="fu2" style={{ fontFamily: "var(--fb)", fontSize: 17, color: "var(--txt2)", maxWidth: 520, lineHeight: 1.6 }}>
          A világ legjobb játékaiból érkező legfrissebb hírek, bejelentések és pletykák — naponta frissítve.
        </p>
        <div className="fu3" style={{ display: "flex", gap: 24, marginTop: 18, fontFamily: "var(--fm)", fontSize: 12, color: "var(--muted)" }}>
          <span>📰 {NEWS_ITEMS.length} mai cikk</span>
          <span>🔄 14 perce frissítve</span>
          <span>👁 {fmtNum(NEWS_ITEMS.reduce((a, n) => a + n.views, 0))} mai megtekintés</span>
        </div>
      </div>
    </div>
  );
}

/* ── Hero card ── */
function HeroCard({ item }) {
  return (
    <div className="card-base" style={{ marginBottom: 20 }}>
      <div style={{ position: "relative", height: 340, overflow: "hidden" }}>
        <img src={item.img} alt={item.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform .4s ease" }}
          onMouseEnter={e => e.target.style.transform = "scale(1.04)"}
          onMouseLeave={e => e.target.style.transform = "scale(1)"}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(7,8,15,.97) 0%, rgba(7,8,15,.45) 55%, transparent 100%)" }} />
        <div style={{ position: "absolute", inset: 0, opacity: .035, backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")", backgroundSize: "160px" }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "28px 28px 24px" }}>
          <div style={{ display: "flex", gap: 8, marginBottom: 12, alignItems: "center" }}>
            {item.isBreaking && <span className="breaking-badge">BREAKING</span>}
            {item.isHot && !item.isBreaking && <span className="hot-badge">🔥 HOT</span>}
            <TypeBadge type={item.type} />
            <span style={{ fontFamily: "var(--fm)", fontSize: 10, color: "var(--muted)" }}>{item.category}</span>
          </div>
          <h2 style={{ fontFamily: "var(--fh)", fontWeight: 900, fontSize: "clamp(24px, 3vw, 38px)", lineHeight: 1.05, letterSpacing: "-.01em", color: "var(--txt)", marginBottom: 10 }}>{item.title}</h2>
          <p style={{ fontFamily: "var(--fb)", fontSize: 15, color: "var(--txt2)", lineHeight: 1.6, marginBottom: 16, maxWidth: 560 }}>{item.excerpt}</p>
          <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Avatar initials={item.avatar} size={28} color="var(--hot)" />
              <span style={{ fontFamily: "var(--fm)", fontSize: 11, color: "var(--txt2)" }}>{item.author}</span>
            </div>
            <span className="time-ago">{item.timeAgo}</span>
            <span style={{ fontFamily: "var(--fm)", fontSize: 10, color: "var(--muted)" }}>⏱ {item.readTime}</span>
            <div style={{ display: "flex", gap: 12, marginLeft: "auto", fontFamily: "var(--fm)", fontSize: 10, color: "var(--muted)" }}>
              <span>👁 {fmtNum(item.views)}</span>
              <span>💬 {item.comments}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Standard news card ── */
function NewsCard({ item }) {
  return (
    <div className="card-base" style={{ display: "flex", flexDirection: "column" }}>
      <div style={{ position: "relative", height: 190, overflow: "hidden" }}>
        <img src={item.img} alt={item.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform .35s ease" }}
          onMouseEnter={e => e.target.style.transform = "scale(1.05)"}
          onMouseLeave={e => e.target.style.transform = "scale(1)"}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(7,8,15,.88) 0%, transparent 55%)" }} />
        <div style={{ position: "absolute", top: 10, left: 12, display: "flex", gap: 6 }}>
          {item.isBreaking && <span className="breaking-badge">BREAKING</span>}
          {item.isHot && !item.isBreaking && <span className="hot-badge">🔥</span>}
          <TypeBadge type={item.type} />
        </div>
      </div>
      <div style={{ padding: "16px 18px 18px", flex: 1, display: "flex", flexDirection: "column" }}>
        <div style={{ fontFamily: "var(--fm)", fontSize: 10, color: "var(--muted)", marginBottom: 7 }}>{item.category}</div>
        <h3 style={{ fontFamily: "var(--fh)", fontWeight: 800, fontSize: 18, lineHeight: 1.15, letterSpacing: "-.005em", marginBottom: 8, flex: 1 }}>{item.title}</h3>
        <p style={{ fontFamily: "var(--fb)", fontSize: 13, color: "var(--txt2)", lineHeight: 1.6, marginBottom: 14 }}>{item.excerpt}</p>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Avatar initials={item.avatar} size={24} color={["var(--hot)", "var(--grn)", "var(--pur)", "var(--cyn)"][item.id % 4]} />
            <span style={{ fontFamily: "var(--fm)", fontSize: 10, color: "var(--txt2)" }}>{item.author}</span>
          </div>
          <div style={{ display: "flex", gap: 10, fontFamily: "var(--fm)", fontSize: 10, color: "var(--muted)" }}>
            <span>{item.timeAgo}</span>
            <span>👁 {fmtNum(item.views)}</span>
            <span>💬 {item.comments}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Timeline view ── */
function TimelineView({ items }) {
  const groups = {};
  items.forEach(item => {
    const key = item.timeAgo.includes("óra") ? "Ma" : item.timeAgo === "1 napja" ? "Tegnap" : "Korábbi";
    if (!groups[key]) groups[key] = [];
    groups[key].push(item);
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
      {Object.entries(groups).map(([group, groupItems]) => (
        <div key={group}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
            <span style={{ fontFamily: "var(--fm)", fontSize: 10, fontWeight: 700, letterSpacing: ".12em", color: "var(--muted)" }}>{group.toUpperCase()}</span>
            <div style={{ flex: 1, height: 1, background: "var(--brd)" }} />
            <span style={{ fontFamily: "var(--fm)", fontSize: 10, color: "var(--muted)" }}>{groupItems.length} cikk</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {groupItems.map((item, i) => (
              <div key={item.id} style={{ display: "flex", gap: 14, padding: "12px 14px", borderRadius: 10, cursor: "pointer", transition: "background .15s, border-left-color .15s", borderLeft: "2px solid transparent", animation: `fadeIn .3s ${i * .06}s ease both` }}
                onMouseEnter={e => { e.currentTarget.style.background = "var(--s2)"; e.currentTarget.style.borderLeftColor = "var(--hot)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderLeftColor = "transparent"; }}
              >
                <img src={item.img} alt={item.title} style={{ width: 80, height: 58, objectFit: "cover", borderRadius: 8, flexShrink: 0, border: "1px solid var(--brd)" }} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", gap: 7, marginBottom: 6, alignItems: "center", flexWrap: "wrap" }}>
                    <TypeBadge type={item.type} />
                    {item.isBreaking && <span className="breaking-badge">BREAKING</span>}
                    {item.isHot && !item.isBreaking && <span className="hot-badge">🔥 HOT</span>}
                    <span style={{ fontFamily: "var(--fm)", fontSize: 10, color: "var(--muted)" }}>{item.category}</span>
                  </div>
                  <div style={{ fontFamily: "var(--fh)", fontWeight: 800, fontSize: 17, lineHeight: 1.15, marginBottom: 5 }}>{item.title}</div>
                  <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <Avatar initials={item.avatar} size={20} color="var(--hot)" />
                      <span style={{ fontFamily: "var(--fm)", fontSize: 10, color: "var(--txt2)" }}>{item.author}</span>
                    </div>
                    <span className="time-ago">{item.timeAgo}</span>
                    <span style={{ fontFamily: "var(--fm)", fontSize: 10, color: "var(--muted)" }}>⏱ {item.readTime}</span>
                    <div style={{ marginLeft: "auto", display: "flex", gap: 10, fontFamily: "var(--fm)", fontSize: 10, color: "var(--muted)" }}>
                      <span>👁 {fmtNum(item.views)}</span>
                      <span>💬 {item.comments}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── Sidebar ── */
function NewsSidebar({ allNews }) {
  const [email, setEmail] = useState("");
  const [nlDone, setNlDone] = useState(false);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* Trending */}
      <div style={{ background: "var(--s1)", border: "1px solid var(--brd)", borderRadius: 14, padding: "20px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 18 }}>
          <span style={{ fontFamily: "var(--fh)", fontWeight: 900, fontSize: 18 }}>Trending</span>
          <span className="live-dot" />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {TRENDING.map((t, i) => {
            const news = allNews.find(n => n.id === t.id);
            return (
              <div key={t.rank} style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "10px 8px", borderRadius: 8, cursor: "pointer", transition: "background .15s", animation: `fadeIn .3s ${i * .07}s ease both` }}
                onMouseEnter={e => e.currentTarget.style.background = "var(--s2)"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <span className="trend-num">{String(t.rank).padStart(2, "0")}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: "var(--fh)", fontWeight: 700, fontSize: 14, lineHeight: 1.2, marginBottom: 4 }}>{t.title}</div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    {news && <TypeBadge type={news.type} />}
                    <span style={{ fontFamily: "var(--fm)", fontSize: 10, color: "var(--muted)" }}>👁 {t.views}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Editor picks */}
      <div style={{ background: "var(--s1)", border: "1px solid var(--brd)", borderRadius: 14, padding: "20px" }}>
        <div style={{ fontFamily: "var(--fh)", fontWeight: 900, fontSize: 18, marginBottom: 16 }}>Szerkesztői <span style={{ color: "var(--hot)" }}>ajánló</span></div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {EDITORS_PICK.map((p, i) => (
            <div key={p.id} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "8px", borderRadius: 8, cursor: "pointer", transition: "background .15s" }}
              onMouseEnter={e => e.currentTarget.style.background = "var(--s2)"}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}
            >
              <span style={{ fontFamily: "var(--fm)", fontSize: 20, color: i === 0 ? "var(--ylw)" : "var(--muted)" }}>{i === 0 ? "★" : "☆"}</span>
              <div>
                <TypeBadge type={p.type} />
                <div style={{ fontFamily: "var(--fh)", fontWeight: 700, fontSize: 14, lineHeight: 1.2, margin: "5px 0 3px" }}>{p.title}</div>
                <div style={{ fontFamily: "var(--fm)", fontSize: 10, color: "var(--muted)" }}>{p.author} · {p.readTime}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter */}
      <div style={{ background: "linear-gradient(135deg, rgba(255,59,92,.12), rgba(255,107,129,.05))", border: "1px solid rgba(255,59,92,.2)", borderRadius: 14, padding: "20px" }}>
        <div style={{ fontFamily: "var(--fh)", fontWeight: 900, fontSize: 18, marginBottom: 4 }}>📬 Hírlevél</div>
        <p style={{ fontFamily: "var(--fb)", fontSize: 13, color: "var(--txt2)", marginBottom: 14, lineHeight: 1.55 }}>A nap legjobb hírei egyenesen a postaládádba.</p>
        {!nlDone ? (
          <>
            <input className="nl-input" type="email" placeholder="email@cimed.hu" value={email} onChange={e => setEmail(e.target.value)} style={{ marginBottom: 8 }} />
            <button onClick={() => { if (email.includes("@")) setNlDone(true); }} style={{ width: "100%", background: "var(--hot)", color: "#fff", border: "none", borderRadius: 7, padding: "9px", fontFamily: "var(--fh)", fontWeight: 800, fontSize: 15, transition: "opacity .15s" }}
              onMouseEnter={e => e.currentTarget.style.opacity = ".88"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >FELIRATKOZÁS</button>
          </>
        ) : (
          <div style={{ textAlign: "center", padding: "8px 0" }}>
            <div style={{ fontSize: 28, marginBottom: 6 }}>✅</div>
            <div style={{ fontFamily: "var(--fh)", fontWeight: 800, fontSize: 17, color: "var(--grn)" }}>Feliratkoztál!</div>
          </div>
        )}
      </div>

      {/* Popular tags */}
      <div style={{ background: "var(--s1)", border: "1px solid var(--brd)", borderRadius: 14, padding: "20px" }}>
        <div style={{ fontFamily: "var(--fh)", fontWeight: 900, fontSize: 18, marginBottom: 14 }}>Népszerű témák</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {["gta-vi", "elden-ring", "nvidia", "xbox", "ps5", "indie", "patch", "esport", "fromsoft", "early-access", "hardver", "előzetes"].map(t => (
            <span key={t} className="tag-p">#{t}</span>
          ))}
        </div>
      </div>

      {/* Social links */}
      <div style={{ background: "var(--s1)", border: "1px solid var(--brd)", borderRadius: 14, padding: "20px" }}>
        <div style={{ fontFamily: "var(--fh)", fontWeight: 900, fontSize: 18, marginBottom: 14 }}>Kövess minket</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {[
            { icon: "𝕏", name: "Twitter/X", count: "12.4K", color: "var(--txt2)" },
            { icon: "💬", name: "Discord", count: "8.1K", color: "var(--pur)" },
            { icon: "▶️", name: "YouTube", count: "24K", color: "var(--hot)" },
            { icon: "📡", name: "RSS Feed", count: "3.2K", color: "var(--org)" },
          ].map(s => (
            <div key={s.name} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", borderRadius: 8, cursor: "pointer", transition: "background .15s" }}
              onMouseEnter={e => e.currentTarget.style.background = "var(--s2)"}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}
            >
              <span style={{ fontSize: 16 }}>{s.icon}</span>
              <span style={{ fontFamily: "var(--fb)", fontSize: 13, flex: 1, color: "var(--txt2)" }}>{s.name}</span>
              <span style={{ fontFamily: "var(--fm)", fontSize: 11, color: s.color, fontWeight: 700 }}>{s.count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Category filter bar ── */
function CategoryBar({ active, setActive }) {
  return (
    <div style={{ background: "var(--s1)", borderBottom: "1px solid var(--brd)", position: "sticky", top: 60, zIndex: 100 }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "12px 28px", display: "flex", gap: 8, overflowX: "auto" }}>
        {CATEGORIES.map(c => (
          <button key={c} className={`cat-pill${active === c ? " active" : ""}`} onClick={() => setActive(c)}>{c}</button>
        ))}
      </div>
    </div>
  );
}

/* ── Search overlay ── */
function SearchOverlay({ open, onClose }) {
  const [q, setQ] = useState("");
  const inputRef = useRef(null);
  useEffect(() => { if (open) setTimeout(() => inputRef.current?.focus(), 60); }, [open]);
  useEffect(() => {
    const fn = e => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [onClose]);

  const results = q.length > 1 ? NEWS_ITEMS.filter(n =>
    n.title.toLowerCase().includes(q.toLowerCase()) ||
    n.tags.some(t => t.includes(q.toLowerCase()))
  ) : [];

  if (!open) return null;
  return (
    <div className="search-overlay" onClick={onClose}>
      <div style={{ width: "100%", maxWidth: 640, animation: "fadeUp .2s ease both" }} onClick={e => e.stopPropagation()}>
        <div style={{ background: "var(--s1)", border: "1px solid var(--brd2)", borderRadius: 14, overflow: "hidden", boxShadow: "0 32px 80px rgba(0,0,0,.7)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 20px", borderBottom: "1px solid var(--brd)" }}>
            <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="var(--txt2)" strokeWidth={2}><circle cx={11} cy={11} r={8} /><path d="m21 21-4.35-4.35" /></svg>
            <input ref={inputRef} value={q} onChange={e => setQ(e.target.value)} placeholder="Keress hírek, játékok között..." style={{ flex: 1, background: "transparent", border: "none", color: "var(--txt)", fontFamily: "var(--fb)", fontSize: 17 }} />
            <kbd onClick={onClose} style={{ fontFamily: "var(--fm)", fontSize: 11, color: "var(--muted)", background: "var(--s3)", border: "1px solid var(--brd2)", borderRadius: 5, padding: "2px 7px", cursor: "pointer" }}>ESC</kbd>
          </div>
          {results.length > 0 ? (
            <div style={{ maxHeight: 380, overflowY: "auto" }}>
              {results.map(r => (
                <div key={r.id} onClick={onClose} style={{ display: "flex", gap: 12, padding: "12px 20px", cursor: "pointer", borderBottom: "1px solid var(--brd)", transition: "background .12s" }}
                  onMouseEnter={e => e.currentTarget.style.background = "var(--s2)"}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                >
                  <img src={r.img} alt={r.title} style={{ width: 60, height: 44, objectFit: "cover", borderRadius: 6, flexShrink: 0 }} />
                  <div>
                    <div style={{ display: "flex", gap: 6, marginBottom: 5 }}><TypeBadge type={r.type} /></div>
                    <div style={{ fontFamily: "var(--fh)", fontWeight: 700, fontSize: 15, lineHeight: 1.2 }}>{r.title}</div>
                    <div style={{ fontFamily: "var(--fm)", fontSize: 10, color: "var(--muted)", marginTop: 3 }}>{r.author} · {r.timeAgo}</div>
                  </div>
                </div>
              ))}
            </div>
          ) : q.length > 1 ? (
            <div style={{ padding: "32px", textAlign: "center", color: "var(--muted)", fontFamily: "var(--fm)", fontSize: 13 }}>Nincs találat: „{q}"</div>
          ) : (
            <div style={{ padding: "16px 20px" }}>
              <div style={{ fontFamily: "var(--fm)", fontSize: 10, fontWeight: 700, letterSpacing: ".1em", color: "var(--muted)", marginBottom: 10 }}>TRENDING KERESÉSEK</div>
              {["GTA VI", "Elden Ring Nightreign", "RTX 5090", "Xbox Game Pass", "Hades III"].map(s => (
                <div key={s} onClick={() => setQ(s)} style={{ padding: "9px 10px", borderRadius: 7, cursor: "pointer", fontFamily: "var(--fh)", fontSize: 16, fontWeight: 600, color: "var(--txt2)", transition: "all .12s", display: "flex", alignItems: "center", gap: 8 }}
                  onMouseEnter={e => { e.currentTarget.style.background = "var(--s2)"; e.currentTarget.style.color = "var(--txt)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--txt2)"; }}
                >🔥 {s}</div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Pagination ── */
function Pagination({ current, total, onChange }) {
  return (
    <div style={{ display: "flex", gap: 6, alignItems: "center", justifyContent: "center", marginTop: 36 }}>
      <button onClick={() => onChange(Math.max(1, current - 1))} className="page-btn" style={{ width: "auto", padding: "0 12px" }}>← Előző</button>
      {Array.from({ length: total }, (_, i) => i + 1).map(p => (
        <button key={p} onClick={() => onChange(p)} className={`page-btn${current === p ? " active" : ""}`}>{p}</button>
      ))}
      <button onClick={() => onChange(Math.min(total, current + 1))} className="page-btn" style={{ width: "auto", padding: "0 12px" }}>Következő →</button>
    </div>
  );
}

/* ── APP ── */
export default function GamePulseNews() {
  const [progress, setProgress] = useState(0);
  const [category, setCategory] = useState("Összes");
  const [layout, setLayout] = useState("grid");
  const [searchOpen, setSearchOpen] = useState(false);
  const [page, setPage] = useState(1);
  const ITEMS_PER_PAGE = 6;

  useEffect(() => {
    const fn = () => {
      const el = document.documentElement;
      setProgress(el.scrollHeight > el.clientHeight ? (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100 : 0);
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const fn = e => { if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); setSearchOpen(s => !s); } };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, []);

  const filtered = NEWS_ITEMS.filter(n => category === "Összes" || n.category === category);
  const heroItem = filtered[0];
  const restItems = filtered.slice(1);
  const paged = restItems.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);
  const totalPages = Math.ceil(restItems.length / ITEMS_PER_PAGE);

  return (
    <>
      <G />
      <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
        <Navbar progress={progress} onSearch={() => setSearchOpen(true)} />

        <div style={{ paddingTop: 60 }}>
          <BreakingTicker />
          <NewsHero />
        </div>

        <CategoryBar active={category} setActive={v => { setCategory(v); setPage(1); }} />

        {/* Main 2-col layout */}
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "28px 28px 80px", display: "grid", gridTemplateColumns: "1fr 300px", gap: 28 }}>
          <main>
            {/* Layout toggle */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div style={{ fontFamily: "var(--fm)", fontSize: 12, color: "var(--muted)" }}>
                <strong style={{ color: "var(--txt2)" }}>{filtered.length}</strong> cikk
                {category !== "Összes" && <span style={{ color: "var(--hot2)", marginLeft: 8 }}>· {category}</span>}
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                {[["grid", "⊞ Rács"], ["timeline", "☰ Idővonal"]].map(([v, l]) => (
                  <button key={v} onClick={() => setLayout(v)} style={{ padding: "6px 13px", borderRadius: 7, border: "1px solid", fontFamily: "var(--fm)", fontSize: 11, fontWeight: 700, borderColor: layout === v ? "var(--hot)" : "var(--brd2)", background: layout === v ? "rgba(255,59,92,.1)" : "var(--s2)", color: layout === v ? "var(--hot2)" : "var(--txt2)" }}>{l}</button>
                ))}
              </div>
            </div>

            {filtered.length === 0 ? (
              <div style={{ textAlign: "center", padding: "60px", color: "var(--muted)", fontFamily: "var(--fm)", fontSize: 13 }}>Nincs cikk ebben a kategóriában.</div>
            ) : layout === "grid" ? (
              <>
                {heroItem && <HeroCard item={heroItem} />}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
                  {paged.map((item, i) => (
                    <div key={item.id} style={{ animation: `fadeUp .4s ${i * .07}s ease both` }}>
                      <NewsCard item={item} />
                    </div>
                  ))}
                </div>
                {totalPages > 1 && (
                  <Pagination current={page} total={totalPages} onChange={p => { setPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); }} />
                )}
              </>
            ) : (
              <TimelineView items={filtered} />
            )}
          </main>

          {/* Sticky sidebar */}
          <aside style={{ position: "relative" }}>
            <div style={{ position: "sticky", top: 112 }}>
              <NewsSidebar allNews={NEWS_ITEMS} />
            </div>
          </aside>
        </div>

        {/* Footer */}
        <footer style={{ borderTop: "1px solid var(--brd)", padding: "24px 28px", display: "flex", justifyContent: "space-between", alignItems: "center", maxWidth: 1280, margin: "0 auto" }}>
          <span style={{ fontFamily: "var(--fm)", fontSize: 11, color: "var(--muted)" }}>© 2025 GamePulse · Minden jog fenntartva</span>
          <div style={{ display: "flex", gap: 20 }}>
            {["Twitter/X", "Discord", "YouTube", "RSS"].map(s => (
              <a key={s} href="#" style={{ fontFamily: "var(--fm)", fontSize: 11, color: "var(--muted)", textDecoration: "none", transition: "color .15s" }}
                onMouseEnter={e => e.target.style.color = "var(--hot2)"}
                onMouseLeave={e => e.target.style.color = "var(--muted)"}
              >{s}</a>
            ))}
          </div>
        </footer>
      </div>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
