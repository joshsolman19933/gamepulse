import { useState, useEffect, useRef } from "react";

const G = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,400;0,600;0,700;0,800;0,900;1,800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&family=JetBrains+Mono:wght@400;500;700&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --bg:    #06060c;
      --s1:    #0b0b14;
      --s2:    #10101c;
      --s3:    #161624;
      --s4:    #1c1c2e;
      --brd:   #1a1a2c;
      --brd2:  #252538;
      --acc:   #6366f1;
      --acc2:  #818cf8;
      --grn:   #22c55e;
      --org:   #f97316;
      --red:   #ef4444;
      --cyn:   #06b6d4;
      --ylw:   #eab308;
      --pink:  #ec4899;
      --txt:   #e2e2f0;
      --txt2:  #8888aa;
      --muted: #44445a;
      --fh:    'Barlow Condensed', sans-serif;
      --fb:    'DM Sans', sans-serif;
      --fm:    'JetBrains Mono', monospace;
    }
    html { scroll-behavior: smooth; }
    body { background: var(--bg); color: var(--txt); font-family: var(--fb); }
    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: var(--brd2); border-radius: 3px; }

    @keyframes fadeUp   { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
    @keyframes fadeIn   { from{opacity:0} to{opacity:1} }
    @keyframes scaleIn  { from{opacity:0;transform:scale(.92)} to{opacity:1;transform:scale(1)} }
    @keyframes pulse    { 0%,100%{opacity:1} 50%{opacity:.3} }
    @keyframes barGrow  { from{width:0} to{width:var(--w)} }
    @keyframes starPop  { 0%{transform:scale(1)} 40%{transform:scale(1.4)} 100%{transform:scale(1)} }
    @keyframes slideUp  { from{opacity:0;transform:translateY(100%)} to{opacity:1;transform:translateY(0)} }
    @keyframes glow     { 0%,100%{box-shadow:0 0 20px rgba(99,102,241,.2)} 50%{box-shadow:0 0 40px rgba(99,102,241,.45)} }

    .fu  { animation: fadeUp .45s ease both; }
    .fu1 { animation: fadeUp .45s .08s ease both; }
    .fu2 { animation: fadeUp .45s .16s ease both; }
    .fu3 { animation: fadeUp .45s .26s ease both; }
    .fu4 { animation: fadeUp .45s .36s ease both; }
    .fi  { animation: fadeIn .35s ease both; }
    .si  { animation: scaleIn .35s ease both; }

    /* Nav */
    .nav-a { font-family:var(--fh); font-weight:700; font-size:14px;
      letter-spacing:.06em; text-transform:uppercase; color:var(--txt2);
      text-decoration:none; transition:color .15s; }
    .nav-a:hover { color:var(--txt); }

    /* Read progress */
    .rprog { position:fixed; top:0; left:0; height:3px; z-index:300;
      background:linear-gradient(90deg,var(--acc),var(--acc2));
      transition:width .1s linear; border-radius:0 2px 2px 0; }

    /* Tabs */
    .tab-btn { padding:11px 20px; border:none; background:transparent;
      font-family:var(--fh); font-weight:700; font-size:15px;
      letter-spacing:.02em; color:var(--txt2); cursor:pointer;
      border-bottom:2px solid transparent; transition:all .15s; white-space:nowrap; }
    .tab-btn:hover { color:var(--txt); }
    .tab-btn.active { color:var(--acc2); border-bottom-color:var(--acc); }

    /* Article cards */
    .art-card { background:var(--s2); border:1px solid var(--brd);
      border-radius:12px; overflow:hidden; cursor:pointer;
      transition:transform .2s, border-color .2s; }
    .art-card:hover { transform:translateY(-3px); border-color:var(--brd2); }

    /* Score bars */
    .sbar-bg { height:5px; background:var(--s4); border-radius:3px; overflow:hidden; flex:1; }
    .sbar-fill { height:100%; border-radius:3px; transition:width 1s cubic-bezier(.2,.8,.3,1); }

    /* Star rating */
    .star { font-size:22px; cursor:pointer; transition:transform .15s; color:var(--muted); }
    .star.lit { color:var(--ylw); }
    .star:hover { transform:scale(1.25); }
    .star.anim { animation:starPop .25s ease; }

    /* Tag pill */
    .tag-p { font-family:var(--fm); font-size:10px; font-weight:700;
      padding:4px 10px; border-radius:20px; border:1px solid var(--brd2);
      color:var(--txt2); background:var(--s3); cursor:pointer;
      transition:all .15s; display:inline-block; }
    .tag-p:hover { border-color:var(--acc); color:var(--acc2); }

    /* Platform badge */
    .plat { font-family:var(--fm); font-size:9px; font-weight:700;
      padding:3px 8px; border-radius:4px; border:1px solid var(--brd2);
      color:var(--txt2); background:var(--s3); }

    /* Status badge */
    .status-released  { background:rgba(34,197,94,.12); color:var(--grn); border:1px solid rgba(34,197,94,.25); }
    .status-upcoming  { background:rgba(99,102,241,.12); color:var(--acc2); border:1px solid rgba(99,102,241,.25); }
    .status-earlyaccess { background:rgba(234,179,8,.12); color:var(--ylw); border:1px solid rgba(234,179,8,.25); }

    /* Type badge */
    .type-TEST    { background:rgba(34,197,94,.12); color:var(--grn); border:1px solid rgba(34,197,94,.22); }
    .type-HÍR     { background:rgba(249,115,22,.12); color:var(--org); border:1px solid rgba(249,115,22,.22); }
    .type-GUIDE   { background:rgba(234,179,8,.12); color:var(--ylw); border:1px solid rgba(234,179,8,.22); }
    .type-KRITIKA { background:rgba(6,182,212,.12); color:var(--cyn); border:1px solid rgba(6,182,212,.22); }
    .type-FEATURE { background:rgba(236,72,153,.12); color:var(--pink); border:1px solid rgba(236,72,153,.22); }
    .type-badge { font-family:var(--fm); font-size:10px; font-weight:700;
      letter-spacing:.07em; padding:3px 8px; border-radius:4px; }

    /* Review card */
    .rev-card { background:var(--s2); border:1px solid var(--brd);
      border-radius:12px; padding:18px 20px;
      transition:border-color .2s; cursor:pointer; }
    .rev-card:hover { border-color:var(--brd2); }

    /* Media grid */
    .media-item { border-radius:10px; overflow:hidden; cursor:pointer;
      position:relative; border:1px solid var(--brd);
      transition:transform .18s, border-color .18s; }
    .media-item:hover { transform:scale(1.025); border-color:var(--brd2); }

    /* Tooltip */
    .tooltip-wrap { position:relative; }
    .tooltip { position:absolute; bottom:calc(100% + 8px); left:50%;
      transform:translateX(-50%); background:var(--s4);
      border:1px solid var(--brd2); border-radius:7px;
      padding:6px 10px; font-family:var(--fm); font-size:11px;
      color:var(--txt); white-space:nowrap; pointer-events:none;
      opacity:0; transition:opacity .15s; z-index:50; }
    .tooltip-wrap:hover .tooltip { opacity:1; }

    /* Add to list modal */
    .modal-overlay { position:fixed; inset:0; z-index:400;
      background:rgba(0,0,0,.8); backdrop-filter:blur(12px);
      display:flex; align-items:center; justify-content:center;
      animation:fadeIn .2s ease; }
    .modal-box { background:var(--s1); border:1px solid var(--brd2);
      border-radius:18px; padding:28px; width:100%; max-width:400px;
      box-shadow:0 24px 64px rgba(0,0,0,.7);
      animation:scaleIn .25s ease; }

    /* Sticky header that appears on scroll */
    .sticky-header { position:fixed; top:0; left:0; right:0; z-index:150;
      background:rgba(6,6,12,.96); backdrop-filter:blur(18px);
      border-bottom:1px solid var(--brd); transform:translateY(-100%);
      transition:transform .25s ease; }
    .sticky-header.visible { transform:translateY(0); }

    /* Score circle glow */
    .score-glow { animation:glow 3s ease infinite; }

    /* Similar game card */
    .sim-card { background:var(--s2); border:1px solid var(--brd);
      border-radius:12px; overflow:hidden; cursor:pointer;
      transition:transform .2s, border-color .2s; display:flex; flex-direction:column; }
    .sim-card:hover { transform:translateY(-3px); border-color:var(--brd2); }

    input:focus, textarea:focus, select:focus { outline:none; }
    select option { background:var(--s2); }
    button { cursor:pointer; }
  `}</style>
);

/* ── Mock adatok ── */
const GAME = {
  id: "elden-ring-nightreign",
  title: "Elden Ring: Nightreign",
  developer: "FromSoftware",
  publisher: "Bandai Namco Entertainment",
  releaseDate: "2025. február 21.",
  genres: ["Action RPG", "Souls-like", "Open World"],
  platforms: ["PC", "PS5", "XSX", "PS4"],
  tags: ["souls-like", "kooperatív", "open-world", "fantasy", "nehéz", "fromsoft", "action", "rpg"],
  status: "released",
  statusLabel: "Megjelent",
  coverImg: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1400&q=85",
  coverPortrait: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&q=85",
  description: "Az Elden Ring: Nightreign egy önálló bővítmény, amely teljesen új területet, főellenségeket és kooperatív mechanikákat vezet be a Lands Between világába. A FromSoftware legmerészebb kísérlete egy kooperatív souls-like tapasztalat megteremtésére.",
  editorialScore: 94,
  editorialVerdict: "KÖTELEZŐ",
  userScore: 8.7,
  userRatings: 4821,
  metacritic: 91,
  opencritic: 93,
  scores: { graphics: 91, audio: 88, gameplay: 97, story: 82, value: 94 },
  playTime: "40–120 óra",
  modes: ["Egyjátékos", "Online kooperatív (2-3 fő)"],
  languages: ["Magyar feliratos", "Angol szinkron"],
  ageRating: "18+",
  fileSize: "60 GB",
  achievements: 42,
  articles: [
    { id: 1, type: "TEST", title: "Elden Ring: Nightreign – Teljes Teszt", excerpt: "A FromSoftware megint mindent felülír — de ezúttal kooperatívan.", score: 94, author: "Kovács Péter", date: "2025. márc. 10.", readTime: "18 perc", img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&q=70" },
    { id: 2, type: "GUIDE", title: "Nightreign: Kezdő útmutató — Az első 5 óra", excerpt: "Minden, amit tudnod kell az induláshoz.", score: null, author: "Szabó Réka", date: "2025. márc. 12.", readTime: "12 perc", img: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=600&q=70" },
    { id: 3, type: "GUIDE", title: "Nightreign: Resonance mechanika mesterfokon", excerpt: "A kooperatív harc szívének teljes feltérképezése.", score: null, author: "Szabó Réka", date: "2025. márc. 14.", readTime: "16 perc", img: "https://images.unsplash.com/photo-1614294149010-950b698f72c0?w=600&q=70" },
    { id: 4, type: "HÍR", title: "Nightreign 1.1-es patch: crossplay közeleg", excerpt: "A fejlesztők megerősítették a crossplay funkcióját.", score: null, author: "Tóth Balázs", date: "2025. márc. 15.", readTime: "3 perc", img: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=600&q=70" },
    { id: 5, type: "FEATURE", title: "Miért változtatja meg a Nightreign a souls-like műfajt?", excerpt: "Hosszú elemzés a FromSoftware legmerészebb döntéséről.", score: null, author: "Nagy Anna", date: "2025. márc. 11.", readTime: "14 perc", img: "https://images.unsplash.com/photo-1487887235947-a955ef187fea?w=600&q=70" },
  ],
  media: [
    { type: "img", src: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=75", label: "Borítókép" },
    { type: "img", src: "https://images.unsplash.com/photo-1614294149010-950b698f72c0?w=800&q=75", label: "Gameplay 1" },
    { type: "img", src: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=800&q=75", label: "Gameplay 2" },
    { type: "img", src: "https://images.unsplash.com/photo-1487887235947-a955ef187fea?w=800&q=75", label: "Gameplay 3" },
    { type: "video", src: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=800&q=75", label: "Launch Trailer" },
    { type: "img", src: "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?w=800&q=75", label: "Artwork" },
  ],
  userReviews: [
    { id: 1, user: "NightFalcon88", avatar: "NF", score: 9, date: "2025. márc. 12.", text: "Tíz éve játszom FromSoftware játékokat és ez az eddigi legjobb kooperatív élmény. A Resonance rendszer zseniális.", likes: 47, platform: "PC" },
    { id: 2, user: "VoidWalker_HU", avatar: "VW", score: 8, date: "2025. márc. 11.", text: "Elképesztő játék, de a crossplay hiánya konzolos szemszögből fájdalmas. Remélem hamar patchelik.", likes: 31, platform: "PS5" },
    { id: 3, user: "SteelDragonZR", avatar: "SD", score: 10, date: "2025. márc. 10.", text: "Az utolsó boss az egyik legjobb amit valaha láttam a műfajban. Nem spoilerezek, de aki odaér, érteni fogja.", likes: 89, platform: "PC" },
    { id: 4, user: "Kisss_Dora", avatar: "KD", score: 9, date: "2025. márc. 9.", text: "Nagyon szép világ, lenyűgöző hangzásvilág. A sztori kicsit lineárisabb mint az alapjáték, de az egész csomag kiváló.", likes: 22, platform: "PS5" },
  ],
  similar: [
    { title: "Elden Ring", score: 97, img: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=400&q=70", genres: ["Action RPG"] },
    { title: "Lies of P", score: 82, img: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&q=70", genres: ["Souls-like"] },
    { title: "Black Myth: Wukong", score: 88, img: "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?w=400&q=70", genres: ["Action RPG"] },
    { title: "Lords of the Fallen", score: 74, img: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=400&q=70", genres: ["Souls-like"] },
  ],
  ratingDistribution: [
    { score: 10, count: 1240 },
    { score: 9,  count: 1580 },
    { score: 8,  count: 920  },
    { score: 7,  count: 480  },
    { score: 6,  count: 220  },
    { score: 5,  count: 130  },
    { score: 4,  count: 90   },
    { score: 3,  count: 60   },
    { score: 2,  count: 55   },
    { score: 1,  count: 46   },
  ],
  systemReqs: {
    min:  { os: "Windows 10 64-bit", cpu: "Intel Core i7-8700K", ram: "12 GB", gpu: "NVIDIA GTX 1070 8GB", storage: "60 GB SSD" },
    rec:  { os: "Windows 11 64-bit", cpu: "Intel Core i7-10700K", ram: "16 GB", gpu: "NVIDIA RTX 2080 8GB", storage: "60 GB NVMe SSD" },
  },
};

const TABS = ["Áttekintés", "Cikkek", "Média", "Értékelések", "Rendszerkövetelmények"];

/* ── Helpers ── */
const scoreColor = s => s >= 85 ? "var(--grn)" : s >= 70 ? "var(--cyn)" : s >= 55 ? "var(--org)" : "var(--red)";
const verdictColor = v => ({ "KÖTELEZŐ": "var(--grn)", "AJÁNLOTT": "var(--cyn)", "MEGFONTOLHATÓ": "var(--org)", "KERÜLD": "var(--red)" }[v] || "var(--grn)");

function Avatar({ initials, size = 34, color = "var(--acc)" }) {
  return (
    <div style={{ width: size, height: size, borderRadius: size / 3, background: color + "22", border: `1px solid ${color}44`, color, fontFamily: "var(--fm)", fontWeight: 700, fontSize: size * .34, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{initials}</div>
  );
}

function TypeBadge({ type }) {
  return <span className={`type-badge type-${type}`}>{type}</span>;
}

/* ── Navbar ── */
function Navbar({ progress }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <>
      <div className="rprog" style={{ width: `${progress}%` }} />
      <header style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 200, height: 60, background: scrolled ? "rgba(6,6,12,.95)" : "transparent", backdropFilter: scrolled ? "blur(18px)" : "none", borderBottom: scrolled ? "1px solid var(--brd)" : "1px solid transparent", transition: "all .3s", display: "flex", alignItems: "center", padding: "0 28px", gap: 28 }}>
        <a href="#" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 30, height: 30, borderRadius: 7, background: "var(--acc)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--fh)", fontWeight: 900, fontSize: 13, color: "#fff" }}>GP</div>
          <span style={{ fontFamily: "var(--fh)", fontWeight: 900, fontSize: 17, letterSpacing: "-.01em" }}>GAME<span style={{ color: "var(--acc2)" }}>PULSE</span></span>
        </a>
        <nav style={{ display: "flex", gap: 22, flex: 1 }}>
          {["Tesztek", "Hírek", "Guidok", "Kritikák", "Játékok"].map(l => (
            <a key={l} href="#" className="nav-a" style={{ color: l === "Játékok" ? "var(--acc2)" : undefined }}>{l}</a>
          ))}
        </nav>
        <button style={{ background: "var(--acc)", color: "#fff", border: "none", borderRadius: 7, padding: "7px 16px", fontFamily: "var(--fh)", fontWeight: 800, fontSize: 13 }}>BELÉPÉS</button>
      </header>
    </>
  );
}

/* ── Hero / Cover section ── */
function GameHero({ game, onAddToList, listStatus }) {
  const listBtnLabel = { none: "+ Lista", playing: "🎮 Játszom", completed: "✓ Befejeztem", wishlist: "🔖 Wishlist", dropped: "✗ Abbahagytam" };
  const listBtnColor = { none: "var(--acc)", playing: "var(--grn)", completed: "var(--cyn)", wishlist: "var(--ylw)", dropped: "var(--red)" };

  return (
    <section style={{ position: "relative", minHeight: "70vh", display: "flex", alignItems: "flex-end", overflow: "hidden", paddingTop: 60 }}>
      {/* BG */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${game.coverImg})`, backgroundSize: "cover", backgroundPosition: "center 25%", filter: "brightness(.2) saturate(.5) blur(2px)" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(105deg, rgba(6,6,12,.99) 32%, rgba(6,6,12,.75) 60%, rgba(6,6,12,.25) 100%)" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(6,6,12,1) 0%, transparent 55%)" }} />
      {/* Subtle grid overlay */}
      <div style={{ position: "absolute", inset: 0, opacity: .025, backgroundImage: "linear-gradient(var(--brd) 1px, transparent 1px), linear-gradient(90deg, var(--brd) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

      <div style={{ position: "relative", maxWidth: 1280, margin: "0 auto", padding: "0 28px 56px", width: "100%", display: "flex", gap: 40, alignItems: "flex-end" }}>
        {/* Cover portrait */}
        <div className="si" style={{ flexShrink: 0, width: 180 }}>
          <div style={{ borderRadius: 14, overflow: "hidden", border: "2px solid var(--brd2)", boxShadow: "0 20px 60px rgba(0,0,0,.8)", aspectRatio: "3/4" }}>
            <img src={game.coverPortrait} alt={game.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </div>
        </div>

        {/* Info */}
        <div style={{ flex: 1 }}>
          {/* Breadcrumb */}
          <div className="fu" style={{ fontFamily: "var(--fm)", fontSize: 11, color: "var(--muted)", marginBottom: 14, display: "flex", gap: 8, alignItems: "center" }}>
            <a href="#" style={{ color: "var(--muted)", textDecoration: "none" }}>Főoldal</a>
            <span>›</span>
            <a href="#" style={{ color: "var(--muted)", textDecoration: "none" }}>Játékok</a>
            <span>›</span>
            <span style={{ color: "var(--txt2)" }}>{game.title}</span>
          </div>

          {/* Status + genre */}
          <div className="fu" style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap", alignItems: "center" }}>
            <span className={`type-badge status-${game.status}`} style={{ fontFamily: "var(--fm)", fontSize: 10, fontWeight: 700, padding: "3px 9px", borderRadius: 5 }}>● {game.statusLabel}</span>
            {game.genres.map(g => <span key={g} className="tag-p" style={{ cursor: "default" }}>{g}</span>)}
          </div>

          <h1 className="fu1" style={{ fontFamily: "var(--fh)", fontWeight: 900, fontSize: "clamp(42px, 6vw, 80px)", lineHeight: .95, letterSpacing: "-.02em", textTransform: "uppercase", color: "var(--txt)", marginBottom: 12 }}>{game.title}</h1>

          <div className="fu2" style={{ fontFamily: "var(--fb)", fontSize: 13, color: "var(--muted)", marginBottom: 16, display: "flex", gap: 16, flexWrap: "wrap" }}>
            <span>🏢 {game.developer}</span>
            <span>📦 {game.publisher}</span>
            <span>📅 {game.releaseDate}</span>
          </div>

          {/* Platform badges */}
          <div className="fu2" style={{ display: "flex", gap: 7, marginBottom: 24, flexWrap: "wrap" }}>
            {game.platforms.map(p => <span key={p} className="plat">{p}</span>)}
          </div>

          {/* Score trio */}
          <div className="fu3" style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 28, flexWrap: "wrap" }}>
            {/* Editorial */}
            <div className="score-glow" style={{ background: "var(--s2)", border: "1px solid var(--brd2)", borderRadius: 14, padding: "14px 20px", textAlign: "center", minWidth: 100 }}>
              <div style={{ fontFamily: "var(--fm)", fontSize: 9, fontWeight: 700, letterSpacing: ".1em", color: "var(--muted)", marginBottom: 6 }}>GAMEPULSE</div>
              <div style={{ fontFamily: "var(--fh)", fontWeight: 900, fontSize: 44, lineHeight: 1, color: scoreColor(game.editorialScore) }}>{game.editorialScore}</div>
              <div style={{ fontFamily: "var(--fh)", fontWeight: 800, fontSize: 13, color: verdictColor(game.editorialVerdict), marginTop: 4 }}>{game.editorialVerdict}</div>
            </div>
            {/* User */}
            <div style={{ background: "var(--s2)", border: "1px solid var(--brd2)", borderRadius: 14, padding: "14px 20px", textAlign: "center", minWidth: 100 }}>
              <div style={{ fontFamily: "var(--fm)", fontSize: 9, fontWeight: 700, letterSpacing: ".1em", color: "var(--muted)", marginBottom: 6 }}>FELHASZNÁLÓK</div>
              <div style={{ fontFamily: "var(--fh)", fontWeight: 900, fontSize: 44, lineHeight: 1, color: scoreColor(game.userScore * 10) }}>{game.userScore}</div>
              <div style={{ fontFamily: "var(--fm)", fontSize: 10, color: "var(--muted)", marginTop: 4 }}>{game.userRatings.toLocaleString()} értékelés</div>
            </div>
            {/* Metacritic */}
            <div style={{ background: "var(--s2)", border: "1px solid var(--brd2)", borderRadius: 14, padding: "14px 20px", textAlign: "center", minWidth: 100 }}>
              <div style={{ fontFamily: "var(--fm)", fontSize: 9, fontWeight: 700, letterSpacing: ".1em", color: "var(--muted)", marginBottom: 6 }}>METACRITIC</div>
              <div style={{ fontFamily: "var(--fh)", fontWeight: 900, fontSize: 44, lineHeight: 1, color: scoreColor(game.metacritic) }}>{game.metacritic}</div>
              <div style={{ fontFamily: "var(--fm)", fontSize: 10, color: "var(--muted)", marginTop: 4 }}>OpenCritic: {game.opencritic}</div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="fu4" style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button onClick={onAddToList} style={{ background: listBtnColor[listStatus] || "var(--acc)", color: listStatus === "none" ? "#fff" : "#000", border: "none", borderRadius: 10, padding: "12px 22px", fontFamily: "var(--fh)", fontWeight: 800, fontSize: 16, display: "flex", alignItems: "center", gap: 8, transition: "all .2s" }}
              onMouseEnter={e => e.currentTarget.style.opacity = ".88"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >{listBtnLabel[listStatus] || "+ Lista"}</button>
            {[
              { icon: "🔖", label: "Mentés" },
              { icon: "📤", label: "Megosztás" },
              { icon: "🔔", label: "Értesítés" },
            ].map(b => (
              <button key={b.label} style={{ background: "var(--s2)", border: "1px solid var(--brd2)", borderRadius: 10, padding: "12px 16px", color: "var(--txt2)", fontFamily: "var(--fb)", fontSize: 13, display: "flex", alignItems: "center", gap: 7, transition: "all .15s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--acc)"; e.currentTarget.style.color = "var(--txt)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--brd2)"; e.currentTarget.style.color = "var(--txt2)"; }}
              >{b.icon} {b.label}</button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Tab bar ── */
function TabBar({ active, setActive }) {
  return (
    <div style={{ background: "var(--s1)", borderBottom: "1px solid var(--brd)", position: "sticky", top: 60, zIndex: 100 }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 28px", display: "flex", overflowX: "auto", gap: 0 }}>
        {TABS.map(t => (
          <button key={t} className={`tab-btn${active === t ? " active" : ""}`} onClick={() => setActive(t)}>{t}</button>
        ))}
      </div>
    </div>
  );
}

/* ── OVERVIEW tab ── */
function OverviewTab({ game }) {
  const [animated, setAnimated] = useState(false);
  const scoreRef = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true); }, { threshold: .3 });
    if (scoreRef.current) obs.observe(scoreRef.current);
    return () => obs.disconnect();
  }, []);

  const scoreLabels = { graphics: "Grafika", audio: "Hang", gameplay: "Játékmenet", story: "Sztori", value: "Ár/Érték" };

  return (
    <div className="fi" style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 28 }}>
      {/* Left */}
      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        {/* Description */}
        <div style={{ background: "var(--s1)", border: "1px solid var(--brd)", borderRadius: 14, padding: "24px" }}>
          <div style={{ fontFamily: "var(--fh)", fontWeight: 800, fontSize: 18, marginBottom: 12, letterSpacing: "-.005em" }}>A játékról</div>
          <p style={{ fontFamily: "var(--fb)", fontSize: 15, color: "var(--txt2)", lineHeight: 1.75 }}>{game.description}</p>
          <div style={{ marginTop: 16, display: "flex", gap: 6, flexWrap: "wrap" }}>
            {game.tags.map(t => <span key={t} className="tag-p">#{t}</span>)}
          </div>
        </div>

        {/* Score breakdown */}
        <div ref={scoreRef} style={{ background: "var(--s1)", border: "1px solid var(--brd)", borderRadius: 14, padding: "24px" }}>
          <div style={{ fontFamily: "var(--fh)", fontWeight: 800, fontSize: 18, marginBottom: 18, letterSpacing: "-.005em" }}>Szerkesztői értékelés részletei</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
            {Object.entries(scoreLabels).map(([key, label]) => {
              const val = game.scores[key];
              return (
                <div key={key} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ fontFamily: "var(--fm)", fontSize: 11, color: "var(--txt2)", width: 110, flexShrink: 0 }}>{label}</span>
                  <div className="sbar-bg">
                    <div className="sbar-fill" style={{ width: animated ? `${val}%` : "0%", background: `linear-gradient(90deg, ${scoreColor(val)}, ${scoreColor(val)}99)` }} />
                  </div>
                  <span style={{ fontFamily: "var(--fm)", fontWeight: 700, fontSize: 14, color: scoreColor(val), width: 28, textAlign: "right" }}>{val}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* User score distribution */}
        <div style={{ background: "var(--s1)", border: "1px solid var(--brd)", borderRadius: 14, padding: "24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 18 }}>
            <div>
              <div style={{ fontFamily: "var(--fh)", fontWeight: 800, fontSize: 18, letterSpacing: "-.005em" }}>Felhasználói értékelések</div>
              <div style={{ fontFamily: "var(--fm)", fontSize: 11, color: "var(--muted)", marginTop: 3 }}>{game.userRatings.toLocaleString()} értékelés alapján</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontFamily: "var(--fh)", fontWeight: 900, fontSize: 42, lineHeight: 1, color: scoreColor(game.userScore * 10) }}>{game.userScore}</div>
              <div style={{ fontFamily: "var(--fm)", fontSize: 10, color: "var(--muted)" }}>/ 10</div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
            {[...game.ratingDistribution].reverse().map(({ score, count }) => {
              const max = Math.max(...game.ratingDistribution.map(r => r.count));
              const pct = (count / max) * 100;
              return (
                <div key={score} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontFamily: "var(--fm)", fontSize: 10, fontWeight: 700, color: scoreColor(score * 10), width: 16, textAlign: "right" }}>{score}</span>
                  <div style={{ flex: 1, height: 6, background: "var(--s4)", borderRadius: 3, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${pct}%`, background: scoreColor(score * 10), borderRadius: 3, transition: "width .8s ease", opacity: .8 }} />
                  </div>
                  <span style={{ fontFamily: "var(--fm)", fontSize: 10, color: "var(--muted)", width: 36, textAlign: "right" }}>{count}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Latest articles preview */}
        <div style={{ background: "var(--s1)", border: "1px solid var(--brd)", borderRadius: 14, padding: "24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div style={{ fontFamily: "var(--fh)", fontWeight: 800, fontSize: 18 }}>Legújabb cikkek</div>
            <button style={{ background: "transparent", border: "none", fontFamily: "var(--fm)", fontSize: 11, color: "var(--acc2)", cursor: "pointer" }}>Összes →</button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {game.articles.slice(0, 3).map((a, i) => (
              <div key={a.id} style={{ display: "flex", gap: 12, padding: "10px", borderRadius: 10, cursor: "pointer", transition: "background .15s", animation: `fadeIn .3s ${i * .07}s ease both` }}
                onMouseEnter={e => e.currentTarget.style.background = "var(--s2)"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <img src={a.img} alt={a.title} style={{ width: 72, height: 52, objectFit: "cover", borderRadius: 7, flexShrink: 0, border: "1px solid var(--brd)" }} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", gap: 7, marginBottom: 5 }}><TypeBadge type={a.type} /></div>
                  <div style={{ fontFamily: "var(--fh)", fontWeight: 700, fontSize: 14, lineHeight: 1.2, marginBottom: 4 }}>{a.title}</div>
                  <div style={{ fontFamily: "var(--fm)", fontSize: 10, color: "var(--muted)" }}>{a.author} · {a.date}</div>
                </div>
                {a.score && <div style={{ fontFamily: "var(--fh)", fontWeight: 900, fontSize: 22, color: scoreColor(a.score), flexShrink: 0, alignSelf: "center" }}>{a.score}</div>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right info panel */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {/* Key facts */}
        <div style={{ background: "var(--s1)", border: "1px solid var(--brd2)", borderRadius: 14, padding: "20px" }}>
          <div style={{ fontFamily: "var(--fh)", fontWeight: 800, fontSize: 16, marginBottom: 14 }}>Részletek</div>
          {[
            { label: "Fejlesztő", val: game.developer },
            { label: "Kiadó", val: game.publisher },
            { label: "Megjelenés", val: game.releaseDate },
            { label: "Játékidő", val: game.playTime },
            { label: "Játékmód", val: game.modes.join(", ") },
            { label: "Korhatár", val: game.ageRating },
            { label: "Méret", val: game.fileSize },
            { label: "Trófeák/Achievement", val: game.achievements },
            { label: "Nyelv", val: game.languages.join(", ") },
          ].map(r => (
            <div key={r.label} style={{ display: "flex", flexDirection: "column", padding: "8px 0", borderBottom: "1px solid var(--brd)" }}>
              <span style={{ fontFamily: "var(--fm)", fontSize: 9, fontWeight: 700, letterSpacing: ".08em", color: "var(--muted)", marginBottom: 2 }}>{r.label.toUpperCase()}</span>
              <span style={{ fontFamily: "var(--fb)", fontSize: 13, color: "var(--txt2)" }}>{r.val}</span>
            </div>
          ))}
        </div>

        {/* Platforms */}
        <div style={{ background: "var(--s1)", border: "1px solid var(--brd)", borderRadius: 14, padding: "20px" }}>
          <div style={{ fontFamily: "var(--fh)", fontWeight: 800, fontSize: 16, marginBottom: 12 }}>Platformok</div>
          {game.platforms.map(p => (
            <div key={p} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: "1px solid var(--brd)" }}>
              <span style={{ fontSize: 16 }}>{p === "PC" ? "🖥️" : p === "PS5" || p === "PS4" ? "🎮" : "🟩"}</span>
              <span style={{ fontFamily: "var(--fb)", fontSize: 13, color: "var(--txt2)", flex: 1 }}>{p === "PC" ? "PC (Steam)" : p === "PS5" ? "PlayStation 5" : p === "PS4" ? "PlayStation 4" : "Xbox Series X|S"}</span>
              <span style={{ fontFamily: "var(--fm)", fontSize: 10, color: "var(--grn)" }}>✓</span>
            </div>
          ))}
        </div>

        {/* Similar games */}
        <div style={{ background: "var(--s1)", border: "1px solid var(--brd)", borderRadius: 14, padding: "20px" }}>
          <div style={{ fontFamily: "var(--fh)", fontWeight: 800, fontSize: 16, marginBottom: 14 }}>Hasonló játékok</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {game.similar.map((s, i) => (
              <div key={i} style={{ display: "flex", gap: 10, alignItems: "center", padding: "6px", borderRadius: 8, cursor: "pointer", transition: "background .15s" }}
                onMouseEnter={e => e.currentTarget.style.background = "var(--s2)"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <img src={s.img} alt={s.title} style={{ width: 48, height: 36, objectFit: "cover", borderRadius: 6, flexShrink: 0, border: "1px solid var(--brd)" }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: "var(--fh)", fontWeight: 700, fontSize: 14 }}>{s.title}</div>
                  <div style={{ fontFamily: "var(--fm)", fontSize: 10, color: "var(--muted)" }}>{s.genres.join(", ")}</div>
                </div>
                <div style={{ fontFamily: "var(--fh)", fontWeight: 900, fontSize: 18, color: scoreColor(s.score) }}>{s.score}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── ARTICLES tab ── */
function ArticlesTab({ game }) {
  const [filter, setFilter] = useState("all");
  const types = ["all", "TEST", "HÍR", "GUIDE", "FEATURE"];
  const filtered = game.articles.filter(a => filter === "all" || a.type === filter);
  return (
    <div className="fi">
      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {types.map(t => (
          <button key={t} onClick={() => setFilter(t)} style={{ padding: "7px 14px", borderRadius: 8, border: "1px solid", fontFamily: "var(--fm)", fontSize: 11, fontWeight: 700, cursor: "pointer", borderColor: filter === t ? "var(--acc)" : "var(--brd2)", background: filter === t ? "rgba(99,102,241,.1)" : "var(--s2)", color: filter === t ? "var(--acc2)" : "var(--txt2)" }}>
            {t === "all" ? "Összes" : t}
          </button>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px,1fr))", gap: 16 }}>
        {filtered.map((a, i) => (
          <div key={a.id} className="art-card" style={{ animation: `fadeUp .35s ${i * .07}s ease both` }}>
            <div style={{ position: "relative", height: 160 }}>
              <img src={a.img} alt={a.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(6,6,12,.92) 0%, transparent 55%)" }} />
              <div style={{ position: "absolute", top: 10, left: 10 }}><TypeBadge type={a.type} /></div>
              {a.score && <div style={{ position: "absolute", bottom: 10, right: 12, fontFamily: "var(--fh)", fontWeight: 900, fontSize: 26, color: scoreColor(a.score) }}>{a.score}</div>}
            </div>
            <div style={{ padding: "16px" }}>
              <div style={{ fontFamily: "var(--fh)", fontWeight: 800, fontSize: 17, lineHeight: 1.15, marginBottom: 7 }}>{a.title}</div>
              <p style={{ fontFamily: "var(--fb)", fontSize: 13, color: "var(--txt2)", marginBottom: 12, lineHeight: 1.55 }}>{a.excerpt}</p>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--fm)", fontSize: 10, color: "var(--muted)" }}>
                <span>{a.author}</span>
                <span>{a.date} · {a.readTime}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── MEDIA tab ── */
function MediaTab({ game }) {
  const [lightbox, setLightbox] = useState(null);
  const [filter, setFilter] = useState("all");
  const items = filter === "all" ? game.media : game.media.filter(m => m.type === filter);

  return (
    <div className="fi">
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {["all", "img", "video"].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{ padding: "7px 14px", borderRadius: 8, border: "1px solid", fontFamily: "var(--fm)", fontSize: 11, fontWeight: 700, cursor: "pointer", borderColor: filter === f ? "var(--acc)" : "var(--brd2)", background: filter === f ? "rgba(99,102,241,.1)" : "var(--s2)", color: filter === f ? "var(--acc2)" : "var(--txt2)" }}>
            {f === "all" ? "Összes" : f === "img" ? "🖼️ Képek" : "▶️ Videók"}
          </button>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
        {items.map((m, i) => (
          <div key={i} className="media-item" onClick={() => setLightbox(m)} style={{ animation: `fadeIn .3s ${i * .06}s ease both` }}>
            <div style={{ aspectRatio: "16/9", position: "relative" }}>
              <img src={m.src} alt={m.label} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              {m.type === "video" && (
                <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,.4)" }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: "rgba(255,255,255,.15)", backdropFilter: "blur(4px)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>▶️</div>
                </div>
              )}
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "6px 10px", background: "linear-gradient(to top, rgba(6,6,12,.85) 0%, transparent 100%)", fontFamily: "var(--fm)", fontSize: 10, color: "var(--txt2)" }}>{m.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="modal-overlay" onClick={() => setLightbox(null)}>
          <div style={{ maxWidth: 900, width: "95%", animation: "scaleIn .2s ease" }} onClick={e => e.stopPropagation()}>
            <img src={lightbox.src} alt={lightbox.label} style={{ width: "100%", borderRadius: 12, display: "block", border: "1px solid var(--brd2)" }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
              <span style={{ fontFamily: "var(--fm)", fontSize: 12, color: "var(--txt2)" }}>{lightbox.label}</span>
              <button onClick={() => setLightbox(null)} style={{ background: "var(--s2)", border: "1px solid var(--brd2)", borderRadius: 7, padding: "6px 14px", color: "var(--txt2)", fontFamily: "var(--fm)", fontSize: 12 }}>✕ Bezárás</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── REVIEWS tab ── */
function ReviewsTab({ game }) {
  const [userRating, setUserRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [reviewText, setReviewText] = useState("");
  const [likedIds, setLikedIds] = useState([]);
  const [sortBy, setSortBy] = useState("likes");

  const sorted = [...game.userReviews].sort((a, b) => sortBy === "likes" ? b.likes - a.likes : sortBy === "score_desc" ? b.score - a.score : a.score - b.score);

  return (
    <div className="fi" style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 28 }}>
      <div>
        {/* Sort */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <div style={{ fontFamily: "var(--fh)", fontWeight: 800, fontSize: 20 }}>Olvasói kritikák</div>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ background: "var(--s2)", border: "1px solid var(--brd2)", borderRadius: 8, padding: "7px 12px", color: "var(--txt2)", fontFamily: "var(--fm)", fontSize: 12 }}>
            <option value="likes">Legtöbb like</option>
            <option value="score_desc">Legmagasabb pont</option>
            <option value="score_asc">Legalacsonyabb pont</option>
          </select>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {sorted.map((r, i) => (
            <div key={r.id} className="rev-card" style={{ animation: `fadeIn .3s ${i * .08}s ease both` }}>
              <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <Avatar initials={r.avatar} size={38} color={["var(--acc)", "var(--grn)", "var(--cyn)", "var(--org)"][i % 4]} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                    <div>
                      <span style={{ fontFamily: "var(--fh)", fontWeight: 800, fontSize: 16 }}>{r.user}</span>
                      <span style={{ fontFamily: "var(--fm)", fontSize: 10, color: "var(--muted)", marginLeft: 10 }}>{r.date} · {r.platform}</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <div style={{ fontFamily: "var(--fh)", fontWeight: 900, fontSize: 26, lineHeight: 1, color: scoreColor(r.score * 10) }}>{r.score}</div>
                      <div style={{ fontFamily: "var(--fm)", fontSize: 10, color: "var(--muted)" }}>/10</div>
                    </div>
                  </div>
                  <p style={{ fontFamily: "var(--fb)", fontSize: 14, color: "var(--txt2)", lineHeight: 1.65, marginBottom: 12 }}>{r.text}</p>
                  <button onClick={() => setLikedIds(p => p.includes(r.id) ? p.filter(x => x !== r.id) : [...p, r.id])} style={{ background: "transparent", border: "none", color: likedIds.includes(r.id) ? "var(--red)" : "var(--muted)", fontFamily: "var(--fm)", fontSize: 11, display: "flex", alignItems: "center", gap: 5 }}>
                    {likedIds.includes(r.id) ? "❤️" : "🤍"} {r.likes + (likedIds.includes(r.id) ? 1 : 0)} hasznos
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Write review sidebar */}
      <div>
        <div style={{ position: "sticky", top: 120, background: "var(--s1)", border: "1px solid var(--brd2)", borderRadius: 14, padding: "22px" }}>
          <div style={{ fontFamily: "var(--fh)", fontWeight: 800, fontSize: 18, marginBottom: 6 }}>Írd meg véleményed</div>
          <p style={{ fontFamily: "var(--fb)", fontSize: 13, color: "var(--txt2)", marginBottom: 18 }}>Segíts másoknak a döntésben!</p>

          {!submitted ? (
            <>
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontFamily: "var(--fm)", fontSize: 10, fontWeight: 700, color: "var(--muted)", letterSpacing: ".1em", marginBottom: 8 }}>PONTSZÁM</div>
                <div style={{ display: "flex", gap: 4 }}>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
                    <button key={n} onClick={() => setUserRating(n)} onMouseEnter={() => setHoverRating(n)} onMouseLeave={() => setHoverRating(0)}
                      style={{ width: 24, height: 24, border: "1px solid", borderRadius: 5, fontFamily: "var(--fm)", fontSize: 10, fontWeight: 700, cursor: "pointer", transition: "all .12s", borderColor: n <= (hoverRating || userRating) ? "var(--acc)" : "var(--brd2)", background: n <= (hoverRating || userRating) ? "rgba(99,102,241,.15)" : "var(--s2)", color: n <= (hoverRating || userRating) ? "var(--acc2)" : "var(--muted)" }}>
                      {n}
                    </button>
                  ))}
                </div>
                {userRating > 0 && <div style={{ fontFamily: "var(--fm)", fontSize: 11, color: "var(--acc2)", marginTop: 6 }}>Kiválasztott: {userRating}/10</div>}
              </div>
              <textarea value={reviewText} onChange={e => setReviewText(e.target.value)} placeholder="Mit gondolsz a játékról?" rows={5} style={{ width: "100%", background: "var(--bg)", border: "1px solid var(--brd2)", borderRadius: 8, padding: "10px 13px", color: "var(--txt)", fontFamily: "var(--fb)", fontSize: 13, lineHeight: 1.6, resize: "vertical", transition: "border-color .15s" }}
                onFocus={e => e.target.style.borderColor = "var(--acc)"}
                onBlur={e => e.target.style.borderColor = "var(--brd2)"}
              />
              <button onClick={() => { if (userRating && reviewText.trim()) setSubmitted(true); }} style={{ width: "100%", marginTop: 12, background: userRating && reviewText.trim() ? "var(--acc)" : "var(--s3)", color: userRating && reviewText.trim() ? "#fff" : "var(--muted)", border: "none", borderRadius: 9, padding: "11px", fontFamily: "var(--fh)", fontWeight: 800, fontSize: 15, cursor: userRating && reviewText.trim() ? "pointer" : "not-allowed", transition: "all .2s" }}>
                Küldés
              </button>
            </>
          ) : (
            <div style={{ textAlign: "center", padding: "16px 0" }}>
              <div style={{ fontSize: 36, marginBottom: 10 }}>🎉</div>
              <div style={{ fontFamily: "var(--fh)", fontWeight: 900, fontSize: 22, color: "var(--grn)", marginBottom: 6 }}>Köszönjük!</div>
              <p style={{ fontFamily: "var(--fb)", fontSize: 13, color: "var(--txt2)" }}>Értékelésed megjelenik az oldalon.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── SYSTEM REQUIREMENTS tab ── */
function SysReqTab({ game }) {
  const [view, setView] = useState("both");
  const { min, rec } = game.systemReqs;
  const fields = [
    { label: "Operációs rendszer", key: "os", icon: "🖥️" },
    { label: "Processzor", key: "cpu", icon: "⚡" },
    { label: "Memória", key: "ram", icon: "💾" },
    { label: "Grafikus kártya", key: "gpu", icon: "🎨" },
    { label: "Tárhely", key: "storage", icon: "📦" },
  ];
  return (
    <div className="fi">
      <div style={{ display: "flex", gap: 8, marginBottom: 22 }}>
        {[["both", "Mindkét"], ["min", "Minimum"], ["rec", "Ajánlott"]].map(([v, l]) => (
          <button key={v} onClick={() => setView(v)} style={{ padding: "7px 16px", borderRadius: 8, border: "1px solid", fontFamily: "var(--fm)", fontSize: 11, fontWeight: 700, cursor: "pointer", borderColor: view === v ? "var(--acc)" : "var(--brd2)", background: view === v ? "rgba(99,102,241,.1)" : "var(--s2)", color: view === v ? "var(--acc2)" : "var(--txt2)" }}>{l}</button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: view === "both" ? "1fr 1fr" : "1fr", gap: 20, maxWidth: view === "both" ? "100%" : 500 }}>
        {(view === "both" || view === "min") && (
          <div style={{ background: "var(--s1)", border: "1px solid var(--brd)", borderRadius: 14, overflow: "hidden" }}>
            <div style={{ padding: "16px 20px", background: "var(--s2)", borderBottom: "1px solid var(--brd)", display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--org)" }} />
              <span style={{ fontFamily: "var(--fh)", fontWeight: 800, fontSize: 18 }}>Minimum</span>
            </div>
            {fields.map(f => (
              <div key={f.key} style={{ padding: "14px 20px", borderBottom: "1px solid var(--brd)", display: "flex", gap: 12, alignItems: "flex-start" }}>
                <span style={{ fontSize: 16, flexShrink: 0, marginTop: 1 }}>{f.icon}</span>
                <div>
                  <div style={{ fontFamily: "var(--fm)", fontSize: 10, fontWeight: 700, color: "var(--muted)", letterSpacing: ".08em", marginBottom: 3 }}>{f.label.toUpperCase()}</div>
                  <div style={{ fontFamily: "var(--fb)", fontSize: 13, color: "var(--txt2)" }}>{min[f.key]}</div>
                </div>
              </div>
            ))}
          </div>
        )}
        {(view === "both" || view === "rec") && (
          <div style={{ background: "var(--s1)", border: "1px solid var(--brd2)", borderRadius: 14, overflow: "hidden" }}>
            <div style={{ padding: "16px 20px", background: "rgba(99,102,241,.08)", borderBottom: "1px solid var(--brd2)", display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--grn)", animation: "pulse 2s infinite" }} />
              <span style={{ fontFamily: "var(--fh)", fontWeight: 800, fontSize: 18, color: "var(--acc2)" }}>Ajánlott</span>
            </div>
            {fields.map(f => (
              <div key={f.key} style={{ padding: "14px 20px", borderBottom: "1px solid var(--brd)", display: "flex", gap: 12, alignItems: "flex-start" }}>
                <span style={{ fontSize: 16, flexShrink: 0, marginTop: 1 }}>{f.icon}</span>
                <div>
                  <div style={{ fontFamily: "var(--fm)", fontSize: 10, fontWeight: 700, color: "var(--muted)", letterSpacing: ".08em", marginBottom: 3 }}>{f.label.toUpperCase()}</div>
                  <div style={{ fontFamily: "var(--fb)", fontSize: 13, color: "var(--txt)" }}>{rec[f.key]}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Note */}
      <div style={{ marginTop: 20, background: "rgba(6,182,212,.07)", border: "1px solid rgba(6,182,212,.2)", borderRadius: 10, padding: "14px 18px", display: "flex", gap: 10 }}>
        <span style={{ fontSize: 16 }}>ℹ️</span>
        <p style={{ fontFamily: "var(--fb)", fontSize: 13, color: "var(--cyn)", lineHeight: 1.6 }}>Az SSD erősen ajánlott a gyorsabb betöltési idők érdekében. DirectX 12 és Shader Model 6.0 támogatás szükséges.</p>
      </div>
    </div>
  );
}

/* ── Add to list modal ── */
function AddToListModal({ onClose, current, onSelect }) {
  const options = [
    { val: "playing",   icon: "🎮", label: "Játszom most",    desc: "Jelenleg aktívan játszol" },
    { val: "completed", icon: "✓",  label: "Befejeztem",      desc: "Teljesítetted a játékot" },
    { val: "wishlist",  icon: "🔖", label: "Kívánságlista",   desc: "Meg szeretnéd venni" },
    { val: "dropped",   icon: "✗",  label: "Abbahagytam",     desc: "Leraktad a játékot" },
  ];
  const colors = { playing: "var(--grn)", completed: "var(--cyn)", wishlist: "var(--ylw)", dropped: "var(--red)" };
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div style={{ fontFamily: "var(--fh)", fontWeight: 900, fontSize: 22 }}>Lista hozzáadása</div>
          <button onClick={onClose} style={{ background: "transparent", border: "none", color: "var(--muted)", fontSize: 18 }}>✕</button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {options.map(o => (
            <button key={o.val} onClick={() => { onSelect(o.val); onClose(); }} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", borderRadius: 10, border: "1px solid", borderColor: current === o.val ? colors[o.val] : "var(--brd2)", background: current === o.val ? colors[o.val] + "18" : "var(--s2)", cursor: "pointer", transition: "all .15s", textAlign: "left" }}
              onMouseEnter={e => e.currentTarget.style.borderColor = colors[o.val]}
              onMouseLeave={e => { if (current !== o.val) e.currentTarget.style.borderColor = "var(--brd2)"; }}
            >
              <span style={{ fontSize: 20, width: 26, textAlign: "center" }}>{o.icon}</span>
              <div>
                <div style={{ fontFamily: "var(--fh)", fontWeight: 800, fontSize: 16, color: current === o.val ? colors[o.val] : "var(--txt)" }}>{o.label}</div>
                <div style={{ fontFamily: "var(--fb)", fontSize: 12, color: "var(--muted)" }}>{o.desc}</div>
              </div>
              {current === o.val && <span style={{ marginLeft: "auto", color: colors[o.val], fontSize: 16 }}>✓</span>}
            </button>
          ))}
        </div>
        {current !== "none" && (
          <button onClick={() => { onSelect("none"); onClose(); }} style={{ width: "100%", marginTop: 12, background: "transparent", border: "1px solid var(--brd2)", borderRadius: 9, padding: "10px", color: "var(--muted)", fontFamily: "var(--fm)", fontSize: 12 }}>Eltávolítás a listából</button>
        )}
      </div>
    </div>
  );
}

/* ── APP ── */
export default function GamePulseGamePage() {
  const [progress, setProgress] = useState(0);
  const [activeTab, setActiveTab] = useState("Áttekintés");
  const [listStatus, setListStatus] = useState("none");
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const fn = () => {
      const el = document.documentElement;
      setProgress(el.scrollHeight > el.clientHeight ? (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100 : 0);
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const renderTab = () => {
    switch (activeTab) {
      case "Áttekintés":            return <OverviewTab game={GAME} />;
      case "Cikkek":                return <ArticlesTab game={GAME} />;
      case "Média":                 return <MediaTab game={GAME} />;
      case "Értékelések":           return <ReviewsTab game={GAME} />;
      case "Rendszerkövetelmények": return <SysReqTab game={GAME} />;
      default:                      return <OverviewTab game={GAME} />;
    }
  };

  return (
    <>
      <G />
      <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
        <Navbar progress={progress} />

        <div style={{ paddingTop: 60 }}>
          <GameHero game={GAME} onAddToList={() => setShowModal(true)} listStatus={listStatus} />
        </div>

        <TabBar active={activeTab} setActive={setActiveTab} />

        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "28px 28px 100px" }}>
          {renderTab()}
        </div>

        {/* Footer */}
        <footer style={{ borderTop: "1px solid var(--brd)", padding: "24px 28px", display: "flex", justifyContent: "space-between", alignItems: "center", maxWidth: 1280, margin: "0 auto" }}>
          <span style={{ fontFamily: "var(--fm)", fontSize: 11, color: "var(--muted)" }}>© 2025 GamePulse</span>
          <div style={{ display: "flex", gap: 20 }}>
            {["Twitter/X", "Discord", "YouTube", "RSS"].map(s => (
              <a key={s} href="#" style={{ fontFamily: "var(--fm)", fontSize: 11, color: "var(--muted)", textDecoration: "none", transition: "color .15s" }}
                onMouseEnter={e => e.target.style.color = "var(--acc2)"}
                onMouseLeave={e => e.target.style.color = "var(--muted)"}>{s}</a>
            ))}
          </div>
        </footer>
      </div>

      {showModal && <AddToListModal current={listStatus} onSelect={setListStatus} onClose={() => setShowModal(false)} />}
    </>
  );
}
