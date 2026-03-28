import { useState, useEffect, useRef, useCallback } from "react";

const G = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,400;0,600;0,700;0,800;0,900;1,800&family=Source+Serif+4:ital,opsz,wght@0,8..60,300;0,8..60,400;0,8..60,600;1,8..60,400;1,8..60,600&family=JetBrains+Mono:wght@400;500;700&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --bg:      #07070e;
      --s1:      #0c0c18;
      --s2:      #121220;
      --s3:      #181828;
      --s4:      #1f1f32;
      --brd:     #1e1e30;
      --brd2:    #282840;
      --acc:     #f59e0b;
      --acc2:    #d97706;
      --grn:     #10b981;
      --pur:     #8b5cf6;
      --cyn:     #06b6d4;
      --red:     #f43f5e;
      --txt:     #e4e4f4;
      --txt2:    #9090b0;
      --muted:   #505068;
      --fh:      'Barlow Condensed', sans-serif;
      --fb:      'Source Serif 4', serif;
      --fm:      'JetBrains Mono', monospace;
    }
    html { scroll-behavior: smooth; }
    body { background: var(--bg); color: var(--txt); font-family: var(--fb); }
    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: var(--brd2); border-radius: 3px; }

    @keyframes fadeUp  { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
    @keyframes fadeIn  { from{opacity:0} to{opacity:1} }
    @keyframes pulse   { 0%,100%{opacity:1} 50%{opacity:.35} }
    @keyframes shimmer { from{background-position:-200% 0} to{background-position:200% 0} }
    @keyframes checkPop { 0%{transform:scale(0)} 70%{transform:scale(1.2)} 100%{transform:scale(1)} }

    .fu  { animation: fadeUp .45s ease both; }
    .fu1 { animation: fadeUp .45s .08s ease both; }
    .fu2 { animation: fadeUp .45s .16s ease both; }
    .fu3 { animation: fadeUp .45s .24s ease both; }

    /* ── Nav ── */
    .nav-a { font-family:var(--fh); font-weight:700; font-size:14px;
      letter-spacing:.06em; text-transform:uppercase; color:var(--txt2);
      text-decoration:none; transition:color .15s; }
    .nav-a:hover { color:var(--txt); }

    /* ── Progress bar ── */
    .read-prog { position:fixed; top:0; left:0; height:3px; z-index:300;
      background:linear-gradient(90deg, var(--acc), var(--acc2));
      transition:width .1s linear; border-radius:0 2px 2px 0; }

    /* ── TOC ── */
    .toc-item { display:flex; align-items:center; gap:8px;
      padding:6px 10px; border-radius:6px; cursor:pointer;
      transition:background .15s; text-decoration:none; }
    .toc-item:hover { background:var(--s3); }
    .toc-item.active { background:rgba(245,158,11,.1); }
    .toc-label { font-family:var(--fm); font-size:11px; color:var(--txt2);
      line-height:1.35; transition:color .15s; }
    .toc-item.active .toc-label { color:var(--acc); }
    .toc-num { font-family:var(--fm); font-size:9px; font-weight:700;
      width:18px; height:18px; border-radius:4px; display:flex;
      align-items:center; justify-content:center; flex-shrink:0;
      background:var(--s4); border:1px solid var(--brd2); color:var(--muted);
      transition:all .15s; }
    .toc-item.active .toc-num { background:var(--acc); color:#000; border-color:var(--acc); }

    /* ── Prose ── */
    .prose { max-width:100%; }
    .prose h2 { font-family:var(--fh); font-weight:900; font-size:30px;
      letter-spacing:-.01em; color:var(--txt); margin:2.6em 0 .7em;
      line-height:1.05; scroll-margin-top:88px;
      padding-bottom:10px; border-bottom:1px solid var(--brd); }
    .prose h3 { font-family:var(--fh); font-weight:800; font-size:21px;
      color:var(--txt); margin:1.8em 0 .5em; scroll-margin-top:88px; }
    .prose p  { font-size:17px; line-height:1.85; color:var(--txt2);
      margin-bottom:1.3em; }
    .prose p strong { color:var(--txt); font-weight:600; }
    .prose p em     { color:var(--txt); font-style:italic; }
    .prose a  { color:var(--acc); text-decoration:underline; text-decoration-style:dotted; text-underline-offset:3px; }
    .prose code { font-family:var(--fm); font-size:13px; background:var(--s3);
      border:1px solid var(--brd2); border-radius:4px; padding:2px 6px;
      color:var(--cyn); }
    .prose pre  { background:var(--s2); border:1px solid var(--brd2);
      border-radius:10px; padding:18px 20px; margin:1.6em 0;
      overflow-x:auto; }
    .prose pre code { background:none; border:none; padding:0;
      font-size:13px; color:var(--txt2); line-height:1.7; }
    .prose ul, .prose ol { margin:1em 0 1.6em 1.4em; display:flex;
      flex-direction:column; gap:7px; }
    .prose ul li, .prose ol li { font-size:16px; line-height:1.72; color:var(--txt2); }
    .prose ul li::marker { color:var(--acc); }
    .prose ol li::marker { color:var(--acc); font-family:var(--fm); font-weight:700; }
    .prose blockquote { border-left:3px solid var(--acc); margin:2em 0;
      padding:.9em 1.3em; background:rgba(245,158,11,.05);
      border-radius:0 8px 8px 0; }
    .prose blockquote p { font-style:italic; color:var(--txt); margin:0; font-size:17px; }
    .prose table { width:100%; border-collapse:collapse; margin:1.6em 0;
      font-family:var(--fm); font-size:13px; }
    .prose th { background:var(--s3); border:1px solid var(--brd2);
      padding:9px 14px; color:var(--txt); font-weight:700; text-align:left; }
    .prose td { border:1px solid var(--brd); padding:8px 14px; color:var(--txt2); }
    .prose tr:nth-child(even) td { background:var(--s2); }

    /* ── Step card ── */
    .step-card { background:var(--s1); border:1px solid var(--brd);
      border-radius:14px; overflow:hidden; margin:2em 0;
      transition:border-color .2s; }
    .step-card:hover { border-color:var(--brd2); }
    .step-header { display:flex; align-items:center; gap:14px;
      padding:18px 22px; cursor:pointer;
      border-bottom:1px solid transparent; transition:border-color .15s; }
    .step-header.open { border-bottom-color:var(--brd); }
    .step-num { width:36px; height:36px; border-radius:10px;
      background:rgba(245,158,11,.15); border:1px solid rgba(245,158,11,.3);
      color:var(--acc); font-family:var(--fm); font-weight:700; font-size:14px;
      display:flex; align-items:center; justify-content:center; flex-shrink:0; }
    .step-num.done { background:var(--grn); border-color:var(--grn); color:#000; }
    .step-body { padding:20px 22px; }

    /* ── Callout boxes ── */
    .callout { border-radius:10px; padding:14px 18px; margin:1.6em 0;
      display:flex; gap:12px; align-items:flex-start; }
    .callout-tip    { background:rgba(16,185,129,.08);  border:1px solid rgba(16,185,129,.2); }
    .callout-warn   { background:rgba(245,158,11,.08);  border:1px solid rgba(245,158,11,.2); }
    .callout-danger { background:rgba(244,63,94,.08);   border:1px solid rgba(244,63,94,.2); }
    .callout-info   { background:rgba(6,182,212,.08);   border:1px solid rgba(6,182,212,.2); }
    .callout-icon   { font-size:18px; flex-shrink:0; margin-top:1px; }
    .callout p      { margin:0; font-size:14px; line-height:1.65; }
    .callout-tip    p { color:#6ee7b7; }
    .callout-warn   p { color:#fcd34d; }
    .callout-danger p { color:#fda4af; }
    .callout-info   p { color:#67e8f9; }

    /* ── Checklist ── */
    .checklist-item { display:flex; align-items:flex-start; gap:12px;
      padding:10px 14px; border-radius:8px; cursor:pointer;
      transition:background .15s; border:1px solid transparent; }
    .checklist-item:hover { background:var(--s3); }
    .checklist-item.checked { background:rgba(16,185,129,.06);
      border-color:rgba(16,185,129,.15); }
    .check-box { width:20px; height:20px; border-radius:5px;
      border:2px solid var(--brd2); background:transparent;
      display:flex; align-items:center; justify-content:center;
      flex-shrink:0; margin-top:1px; transition:all .15s; }
    .checklist-item.checked .check-box { background:var(--grn);
      border-color:var(--grn); animation:checkPop .25s ease; }
    .check-label { font-family:var(--fb); font-size:15px;
      color:var(--txt2); line-height:1.55; transition:color .15s; }
    .checklist-item.checked .check-label { color:var(--muted);
      text-decoration:line-through; }

    /* ── Image with zoom ── */
    .guide-img { width:100%; border-radius:10px; display:block;
      border:1px solid var(--brd); cursor:zoom-in;
      transition:transform .2s, border-color .2s; }
    .guide-img:hover { border-color:var(--brd2); transform:scale(1.005); }

    /* ── Difficulty badge ── */
    .diff-easy   { background:rgba(16,185,129,.15); color:var(--grn);   border:1px solid rgba(16,185,129,.3); }
    .diff-medium { background:rgba(245,158,11,.15);  color:var(--acc);   border:1px solid rgba(245,158,11,.3); }
    .diff-hard   { background:rgba(244,63,94,.15);   color:var(--red);   border:1px solid rgba(244,63,94,.3); }

    /* ── Related guide card ── */
    .rel-card { background:var(--s1); border:1px solid var(--brd);
      border-radius:12px; overflow:hidden; cursor:pointer;
      transition:transform .2s, border-color .2s; }
    .rel-card:hover { transform:translateY(-3px); border-color:var(--brd2); }

    /* ── Tag pill ── */
    .tag-p { font-family:var(--fm); font-size:10px; font-weight:700;
      padding:4px 10px; border-radius:20px; border:1px solid var(--brd2);
      color:var(--txt2); background:var(--s2); cursor:pointer;
      transition:all .15s; }
    .tag-p:hover { border-color:var(--acc); color:var(--acc); }

    /* ── Floating bar ── */
    .float-bar { position:fixed; bottom:22px; left:50%; transform:translateX(-50%);
      z-index:90; background:rgba(12,12,24,.95); backdrop-filter:blur(20px);
      border:1px solid var(--brd2); border-radius:40px; padding:9px 16px;
      display:flex; align-items:center; gap:10px;
      box-shadow:0 16px 48px rgba(0,0,0,.65);
      animation:fadeIn .4s .5s ease both; }

    /* ── Lightbox ── */
    .lightbox { position:fixed; inset:0; z-index:500;
      background:rgba(0,0,0,.93); backdrop-filter:blur(10px);
      display:flex; align-items:center; justify-content:center;
      animation:fadeIn .2s ease; cursor:zoom-out; }

    /* ── Search highlight ── */
    mark { background:rgba(245,158,11,.3); color:var(--acc);
      border-radius:2px; padding:0 2px; }

    /* ── Version badge ── */
    .ver-badge { font-family:var(--fm); font-size:10px; font-weight:700;
      padding:3px 8px; border-radius:20px;
      background:rgba(139,92,246,.15); color:var(--pur);
      border:1px solid rgba(139,92,246,.25); }
  `}</style>
);

/* ── Mock adatok ── */
const GUIDE = {
  title: "Monster Hunter Wilds",
  subtitle: "Teljes Fegyvertípus Útmutató Kezdőknek",
  description: "14 fegyver, végtelen lehetőség. Ez az útmutató végigvezet minden fegyvertípuson, segít megtalálni a stílusodhoz illőt, és megtanít az alapvető technikákra.",
  type: "GUIDE",
  difficulty: "KEZDŐ",
  diffClass: "diff-easy",
  game: "Monster Hunter Wilds",
  gameImg: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=1400&q=80",
  platforms: ["PC", "PS5", "XSX"],
  author: { name: "Szabó Réka", role: "Szerkesztő", avatar: "SR", articles: 19 },
  date: "2025. március 7.",
  updated: "2025. március 10.",
  version: "v1.2.0",
  readTime: "22 perc",
  views: 31420,
  tags: ["monster-hunter", "wilds", "kezdőknek", "fegyver", "guide", "rpg"],
  chapters: [
    {
      id: "alapok",
      num: 1,
      title: "Az alapok: mit kell tudni fegyverválasztás előtt",
      icon: "📖",
      intro: "Mielőtt belevágnál a 14 fegyvertípus tengerébe, fontos megértened néhány alapelvet, amelyek segítenek a döntésben.",
      content: [
        { type: "p", text: "A Monster Hunter Wilds egyik legnagyobb erőssége és egyben legnagyobb akadálya ugyanaz: a <strong>hatalmas fegyverarzenál</strong>. 14 teljesen különböző fegyvertípus, mindegyik saját mechanikával, stílussal és tanulási görbével." },
        { type: "callout", variant: "info", icon: "💡", text: "Nincs \"legjobb\" fegyver. Minden fegyvernek megvan a maga szerepe — a kulcs az, hogy megtaláld azt, amelyik a te játékstílusodhoz illik." },
        { type: "h3", text: "A három alapkategória" },
        { type: "p", text: "A fegyvereket három fő kategóriába sorolhatjuk <strong>komplexitás és szerepkör</strong> szerint:" },
        { type: "table", headers: ["Kategória", "Fegyverek", "Ajánlott"], rows: [
          ["Könnyű / Kezdő", "Kard+Pajzs, Nagy Kard, Hosszú Kard", "Első játék esetén"],
          ["Közepes", "Kalalapát, Csatabárd, Vadászkürt", "Némi tapasztalattal"],
          ["Komplex / Haladó", "Kettős Penge, Lándzsa, Gunlance, Bowgun", "Tapasztalt játékosoknak"],
        ]},
        { type: "callout", variant: "tip", icon: "✅", text: "Tipp: Próbálj ki legalább 2–3 fegyvert az első 5 óra során — a Játékszoba próbahelyen ingyenesen tesztelheted mindet, bármi feltétel nélkül." },
      ]
    },
    {
      id: "egykezi",
      num: 2,
      title: "Kard & Pajzs — A tökéletes kezdő fegyver",
      icon: "🗡️",
      intro: "A Kard és Pajzs a legsokoldalúbb fegyver a játékban. Gyors, védekezhet, gyógyíthat — és mindent megtehet egyszerre.",
      content: [
        { type: "p", text: "Ha egyetlen fegyvert kellene ajánlanunk az abszolút kezdőknek, az a <strong>Kard és Pajzs (Sword & Shield, rövidítve: SnS)</strong>. Látszólag egyszerű, valójában rendkívül mélységes fegyver, amelyet a veteránok is előszeretettel használnak." },
        { type: "img", src: "https://images.unsplash.com/photo-1614294149010-950b698f72c0?w=800&q=75", caption: "A Kard és Pajzs ideális első fegyver — de ne becsüld alá a mélységét" },
        { type: "h3", text: "Miért ideális kezdőknek?" },
        { type: "ul", items: [
          "Pajzzsal blokkol, miközben gyógyíreket és tárgyakat is használhatsz",
          "Gyors, rugalmas combo-rendszer",
          "Minden sebzéstípus elérhető: vágás, ütés, elem",
          "Kiváló tanulóeszköz a monster-viselkedés megismeréséhez",
        ]},
        { type: "callout", variant: "warn", icon: "⚠️", text: "Hátrány: Viszonylag alacsony sebzés solo játék esetén. Nagy gruppos harcokban viszont rendkívül értékes a sokoldalúsága miatt." },
        { type: "h3", text: "Alapkombo" },
        { type: "code", lang: "text", text: "Könnyű csapás (R1) → Könnyű csapás → Nehéz csapás (R2) → Pajzsos Ütés → Ismétlés\nA Pajzsos Ütés után rögtön használhatsz tárgyakat!" },
      ]
    },
    {
      id: "nagykard",
      num: 3,
      title: "Nagy Kard — Egy csapás, végtelen jutalom",
      icon: "⚔️",
      intro: "A Nagy Kard a legikonikusabb MH fegyver. Lassú, de az egyetlen True Charge Slash élménye felülmúlhatatlan.",
      content: [
        { type: "p", text: "A <strong>Nagy Kard (Great Sword)</strong> az ellentéte a Kard&Pajzsnak: lassú, körülményes, de egyetlen töltött csapása akár háromszoros sebzést is produkálhat. A sikeres találat <em>fizikailag kielégítő</em> élményt nyújt, amit kevés más fegyver képes visszaadni." },
        { type: "callout", variant: "info", icon: "ℹ️", text: "A Nagy Kard nem \"spam\" fegyver — a sikerhez precíz időzítés, monster-olvasás és pozicionálás kell. Türelemjáték a javából." },
        { type: "h3", text: "True Charge Slash — a csúcsütés" },
        { type: "p", text: "A Nagy Kard igazi ereje a <strong>True Charge Slash (TCS)</strong>-ben rejlik. Töltési ideje hosszú, ezért csak akkor érdemes indítani, ha <em>pontosan tudod</em>, hogy a szörny nem fog mozdulni a következő 2 másodpercben." },
        { type: "table", headers: ["Töltési szint", "Neve", "Relatív sebzés"], rows: [
          ["1. szint", "Slash", "~100%"],
          ["2. szint", "Strong Slash", "~140%"],
          ["3. szint (TCS)", "True Charge Slash", "~260%"],
        ]},
        { type: "callout", variant: "tip", icon: "✅", text: "Pro tipp: A Tackle (R2 + előre) sebesülésimmunitást ad — így a TCS közepén is bekapsz egy csapást anélkül, hogy félbeszakad a töltés." },
      ]
    },
    {
      id: "tav",
      num: 4,
      title: "Távolsági fegyverek — Bowgun & Íj",
      icon: "🏹",
      intro: "Ha nem szeretsz közel kerülni a szörnyekhez, a távolsági fegyverek a te arzenálod. Komplex, de rendkívül jutalmazó.",
      content: [
        { type: "p", text: "A távolsági fegyverek — <strong>Könnyű Bowgun (LBG), Nehéz Bowgun (HBG)</strong> és <strong>Íj (Bow)</strong> — teljesen eltérő playstyle-t kínálnak. Lőszergazdálkodás, elemhasználat, pozicionálás: itt minden számít." },
        { type: "img", src: "https://images.unsplash.com/photo-1487887235947-a955ef187fea?w=800&q=75", caption: "A HBG a \"nehéztüzérség\" — lassú, de brutális tűzerejű" },
        { type: "callout", variant: "danger", icon: "🚫", text: "Kezdőknek nem ajánlott: A Bowgun hatékonysága erősen lőszergazdálkodástól függ. Amíg nem ismered a monster slabokat (gyenge pontokat), sokkal kevesebbet hozol ki belőle." },
        { type: "ul", items: [
          "LBG: Gyors, mobilis, ideális állapothatásokhoz (méreg, altatás)",
          "HBG: Lassú, erős, Sticky és Spread lőszerekkel rombol",
          "Íj: A legjobb DPS távolságból, de folyamatos mozgást igényel",
        ]},
      ]
    },
    {
      id: "valasztas",
      num: 5,
      title: "Melyik fegyver illik hozzád? — Döntési útmutató",
      icon: "🧭",
      intro: "Egy gyors kvíz és döntési fa segít megtalálni a számodra legjobb fegyvert.",
      content: [
        { type: "p", text: "Az alábbi kérdéseken végigmenve megtalálhatod az ideális fegyvertípusodat. Ne felejtsd el: a \"legjobb\" az, amelyikkel <strong>te a legtöbb szórakozást kapod</strong>." },
        { type: "h3", text: "Döntési fa" },
        { type: "decision" },
        { type: "h3", text: "Gyors összefoglaló táblázat" },
        { type: "table", headers: ["Fegyver", "Nehézség", "Stílus", "Ajánlott ha..."], rows: [
          ["Kard & Pajzs", "★☆☆", "Sokoldalú", "Első MH játékod"],
          ["Nagy Kard", "★★☆", "Türelmes, nagy ütés", "Szereted az időzítést"],
          ["Hosszú Kard", "★★☆", "Fluid, combo", "Anime-stílusú harcot akarsz"],
          ["Kettős Penge", "★★☆", "Agresszív, gyors", "Non-stop cselekvést akarsz"],
          ["Kalalapát", "★★☆", "Stun-fókusz", "Csapatban akarsz segíteni"],
          ["HBG", "★★★", "Távolsági, nehéz", "Nem szeretsz közelharcolni"],
        ]},
      ]
    },
    {
      id: "checklist",
      num: 6,
      title: "Kezdő ellenőrzőlista — Első 10 óra",
      icon: "✅",
      intro: "Ezeket tedd meg az első 10 órában, mielőtt a komolyabb vadászatokba vágsz.",
      content: [
        { type: "checklist", items: [
          "Próbálj ki legalább 3 fegyvert a Játékszobában",
          "Teljesítsd az összes Low Rank tutorialt",
          "Tanuld meg a Slinger és a Wirebug alap-mechanikáit",
          "Csináld végig az első főszálas küldetéseket (2–3 csillag)",
          "Craft-olj egy teljes Low Rank fegyver+páncél szettet",
          "Nézd meg a monster gyengepontjait a vadásznaplóban",
          "Próbálj ki legalább egy multiplayer vadászatot",
          "Ismerd meg a felszerelésbővítési rendszert (Augmentation)",
          "Fedezd fel a tábort és az összes NPC-t",
          "Csatlakozz egy kláncsomaghoz (Guild Card csere)",
        ]},
      ]
    },
  ],
  related: [
    { title: "MH Wilds: Legjobb kezdő páncélszettek", type: "GUIDE", img: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=400&q=70", difficulty: "KEZDŐ" },
    { title: "Monster Hunter Wilds — Teszt", type: "TEST", img: "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?w=400&q=70", score: 89 },
    { title: "MH Wilds: Talisman farming útmutató", type: "GUIDE", img: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=400&q=70", difficulty: "HALADÓ" },
  ],
};

/* ── Helpers ── */
function Avatar({ initials, size = 34, color = "var(--pur)" }) {
  return (
    <div style={{ width: size, height: size, borderRadius: size / 3, background: color + "22", border: `1px solid ${color}44`, color, fontFamily: "var(--fm)", fontWeight: 700, fontSize: size * .34, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{initials}</div>
  );
}

function TypeBadge({ type }) {
  const map = { GUIDE: "rgba(245,158,11,.14)|var(--acc)", TEST: "rgba(16,185,129,.14)|var(--grn)", FEATURE: "rgba(244,63,94,.14)|var(--red)" };
  const [bg, col] = (map[type] || map.GUIDE).split("|");
  return <span style={{ fontFamily: "var(--fm)", fontSize: 10, fontWeight: 700, letterSpacing: ".08em", padding: "3px 8px", borderRadius: 4, background: bg, color: col, border: `1px solid ${col}44` }}>{type}</span>;
}

/* ── Navbar ── */
function Navbar({ progress }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <>
      <div className="read-prog" style={{ width: `${progress}%` }} />
      <header style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 200, height: 60, background: scrolled ? "rgba(7,7,14,.94)" : "transparent", backdropFilter: scrolled ? "blur(18px)" : "none", borderBottom: scrolled ? "1px solid var(--brd)" : "1px solid transparent", transition: "all .3s", display: "flex", alignItems: "center", padding: "0 28px", gap: 28 }}>
        <a href="#" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 30, height: 30, borderRadius: 7, background: "var(--acc)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--fh)", fontWeight: 900, fontSize: 13, color: "#000" }}>GP</div>
          <span style={{ fontFamily: "var(--fh)", fontWeight: 900, fontSize: 17, letterSpacing: "-.01em" }}>GAME<span style={{ color: "var(--acc)" }}>PULSE</span></span>
        </a>
        <nav style={{ display: "flex", gap: 22, flex: 1 }}>
          {["Tesztek", "Hírek", "Guidok", "Kritikák", "Játékok"].map(l => (
            <a key={l} href="#" className={`nav-a${l === "Guidok" ? "" : ""}`} style={{ color: l === "Guidok" ? "var(--acc)" : undefined }}>{l}</a>
          ))}
        </nav>
        <button style={{ background: "var(--acc)", color: "#000", border: "none", borderRadius: 7, padding: "7px 16px", fontFamily: "var(--fh)", fontWeight: 800, fontSize: 13, cursor: "pointer" }}>BELÉPÉS</button>
      </header>
    </>
  );
}

/* ── Hero ── */
function GuideHero({ guide }) {
  return (
    <section style={{ position: "relative", minHeight: "58vh", display: "flex", alignItems: "flex-end", overflow: "hidden", paddingTop: 60 }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${guide.gameImg})`, backgroundSize: "cover", backgroundPosition: "center 40%", filter: "brightness(.22) saturate(.5)" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(7,7,14,.99) 30%, rgba(7,7,14,.7) 65%, rgba(7,7,14,.3) 100%)" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(7,7,14,1) 0%, transparent 50%)" }} />
      {/* Diagonal accent line */}
      <div style={{ position: "absolute", top: 0, right: "28%", width: 1, height: "100%", background: "linear-gradient(to bottom, transparent, rgba(245,158,11,.12), transparent)", transform: "skewX(-8deg)" }} />

      <div style={{ position: "relative", maxWidth: 1280, margin: "0 auto", padding: "0 28px 60px", width: "100%" }}>
        {/* Breadcrumb */}
        <div className="fu" style={{ fontFamily: "var(--fm)", fontSize: 11, color: "var(--muted)", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
          <a href="#" style={{ color: "var(--muted)", textDecoration: "none" }}>Főoldal</a>
          <span>›</span>
          <a href="#" style={{ color: "var(--muted)", textDecoration: "none" }}>Guidok</a>
          <span>›</span>
          <a href="#" style={{ color: "var(--muted)", textDecoration: "none" }}>{guide.game}</a>
          <span>›</span>
          <span style={{ color: "var(--txt2)" }}>Fegyvertípus útmutató</span>
        </div>

        <div style={{ maxWidth: 760 }}>
          {/* Badges row */}
          <div className="fu" style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 16, flexWrap: "wrap" }}>
            <TypeBadge type={guide.type} />
            <span className={`ver-badge`}>{guide.version}</span>
            <span className={`tag-p ${guide.diffClass}`} style={{ cursor: "default" }}>⚔️ {guide.difficulty}</span>
            <span style={{ color: "var(--muted)" }}>·</span>
            {guide.platforms.map(p => (
              <span key={p} style={{ fontFamily: "var(--fm)", fontSize: 9, fontWeight: 700, padding: "2px 7px", borderRadius: 3, background: "var(--s2)", border: "1px solid var(--brd2)", color: "var(--txt2)" }}>{p}</span>
            ))}
          </div>

          <div className="fu1" style={{ fontFamily: "var(--fm)", fontSize: 11, color: "var(--acc)", letterSpacing: ".1em", fontWeight: 700, marginBottom: 10, textTransform: "uppercase" }}>{guide.game}</div>
          <h1 className="fu1" style={{ fontFamily: "var(--fh)", fontWeight: 900, fontSize: "clamp(38px,5.5vw,72px)", lineHeight: .95, letterSpacing: "-.02em", textTransform: "uppercase", color: "var(--txt)", marginBottom: 14 }}>{guide.subtitle}</h1>
          <p className="fu2" style={{ fontFamily: "var(--fb)", fontSize: 17, color: "var(--txt2)", lineHeight: 1.6, marginBottom: 28, maxWidth: 560 }}>{guide.description}</p>

          {/* Meta strip */}
          <div className="fu3" style={{ display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Avatar initials={guide.author.avatar} size={38} color="var(--acc)" />
              <div>
                <div style={{ fontFamily: "var(--fh)", fontWeight: 800, fontSize: 15 }}>{guide.author.name}</div>
                <div style={{ fontFamily: "var(--fm)", fontSize: 10, color: "var(--muted)" }}>{guide.author.role}</div>
              </div>
            </div>
            <div style={{ width: 1, height: 32, background: "var(--brd)" }} />
            <div style={{ fontFamily: "var(--fm)", fontSize: 11, color: "var(--muted)", lineHeight: 2.1 }}>
              <div>📅 {guide.date}</div>
              <div>🔄 Frissítve: {guide.updated} · ⏱ {guide.readTime}</div>
            </div>
            <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
              {["🔖 Mentés", "📤 Megosztás"].map(l => (
                <button key={l} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", borderRadius: 8, border: "1px solid var(--brd2)", background: "rgba(12,12,24,.8)", color: "var(--txt2)", fontFamily: "var(--fm)", fontSize: 11, cursor: "pointer", transition: "all .15s" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--acc)"; e.currentTarget.style.color = "var(--acc)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--brd2)"; e.currentTarget.style.color = "var(--txt2)"; }}
                >{l}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Chapter progress bar ── */
function ChapterProgress({ total, done }) {
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  return (
    <div style={{ background: "var(--s1)", border: "1px solid var(--brd)", borderRadius: 10, padding: "14px 18px", marginBottom: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
        <span style={{ fontFamily: "var(--fm)", fontSize: 11, color: "var(--txt2)", fontWeight: 600 }}>Haladás</span>
        <span style={{ fontFamily: "var(--fm)", fontSize: 11, color: pct === 100 ? "var(--grn)" : "var(--acc)", fontWeight: 700 }}>{pct}%</span>
      </div>
      <div style={{ height: 5, background: "var(--s4)", borderRadius: 3, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${pct}%`, background: pct === 100 ? "var(--grn)" : "linear-gradient(90deg, var(--acc), var(--acc2))", borderRadius: 3, transition: "width .5s ease" }} />
      </div>
      <div style={{ fontFamily: "var(--fm)", fontSize: 10, color: "var(--muted)", marginTop: 6 }}>{done} / {total} fejezet</div>
    </div>
  );
}

/* ── TOC sidebar ── */
function GuideTOC({ chapters, activeId, doneChapters }) {
  return (
    <nav>
      <div style={{ fontFamily: "var(--fm)", fontSize: 9, fontWeight: 700, letterSpacing: ".12em", color: "var(--muted)", marginBottom: 12, paddingLeft: 10 }}>FEJEZETEK</div>
      {chapters.map(ch => {
        const done = doneChapters.includes(ch.id);
        const active = activeId === ch.id;
        return (
          <a key={ch.id} href={`#ch-${ch.id}`} className={`toc-item${active ? " active" : ""}`}>
            <span className={`toc-num${done ? " done" : ""}`}>
              {done ? "✓" : ch.num}
            </span>
            <span className="toc-label">{ch.title}</span>
          </a>
        );
      })}
    </nav>
  );
}

/* ── Decision tree widget ── */
function DecisionTree() {
  const [path, setPath] = useState([]);
  const [result, setResult] = useState(null);

  const tree = {
    q: "Szeretsz közel kerülni a szörnyekhez?",
    yes: {
      q: "Inkább gyors, folyamatos csapásokat szeretsz?",
      yes: {
        q: "Fontos a védekezési lehetőség?",
        yes: { result: "Kard & Pajzs", desc: "Sokoldalú, biztonságos, tökéletes kezdőknek.", icon: "🗡️" },
        no:  { result: "Kettős Penge", desc: "Non-stop cselekvés, maximális agresszivitás.", icon: "⚡" }
      },
      no: {
        q: "Szívesen vársz a tökéletes pillanatra?",
        yes: { result: "Nagy Kard", desc: "Egy ütés = hatalmas jutalom. Türelemjáték.", icon: "⚔️" },
        no:  { result: "Hosszú Kard", desc: "Fluid, combo-alapú, látványos harci stílus.", icon: "🌊" }
      }
    },
    no: {
      q: "Inkább lőni szeretsz, vagy elemeket használni?",
      yes: { result: "Nehéz Bowgun", desc: "A legtöbb tűzerő távolságból.", icon: "🎯" },
      no:  { result: "Íj", desc: "Mobilis, elem-fókuszos, dinamikus távolsági harc.", icon: "🏹" }
    }
  };

  const getNode = () => {
    let node = tree;
    for (const p of path) { node = node[p]; }
    return node;
  };

  const node = getNode();
  const isResult = !!node.result;

  const answer = (choice) => {
    const newPath = [...path, choice];
    setPath(newPath);
    let n = tree;
    for (const p of newPath) { n = n[p]; }
    if (n.result) setResult(n);
  };

  const reset = () => { setPath([]); setResult(null); };

  return (
    <div style={{ background: "var(--s2)", border: "1px solid var(--brd2)", borderRadius: 14, padding: "22px", margin: "1.4em 0" }}>
      <div style={{ fontFamily: "var(--fm)", fontSize: 10, fontWeight: 700, letterSpacing: ".1em", color: "var(--acc)", marginBottom: 14 }}>⚡ INTERAKTÍV DÖNTÉSI FA</div>

      {!isResult ? (
        <div style={{ animation: "fadeIn .25s ease" }}>
          <p style={{ fontFamily: "var(--fb)", fontSize: 17, color: "var(--txt)", marginBottom: 18, lineHeight: 1.55, fontWeight: 600 }}>{node.q}</p>
          <div style={{ display: "flex", gap: 12 }}>
            {[["yes", "✓ Igen"], ["no", "✗ Nem"]].map(([val, label]) => (
              <button key={val} onClick={() => answer(val)} style={{
                flex: 1, padding: "12px", border: "1px solid", borderRadius: 10,
                borderColor: val === "yes" ? "rgba(16,185,129,.4)" : "rgba(244,63,94,.3)",
                background: val === "yes" ? "rgba(16,185,129,.08)" : "rgba(244,63,94,.06)",
                color: val === "yes" ? "var(--grn)" : "var(--red)",
                fontFamily: "var(--fh)", fontWeight: 800, fontSize: 16, cursor: "pointer",
                transition: "all .15s",
              }}
                onMouseEnter={e => e.currentTarget.style.opacity = ".8"}
                onMouseLeave={e => e.currentTarget.style.opacity = "1"}
              >{label}</button>
            ))}
          </div>
          {path.length > 0 && (
            <button onClick={() => setPath(p => p.slice(0, -1))} style={{ marginTop: 12, background: "transparent", border: "none", color: "var(--muted)", fontFamily: "var(--fm)", fontSize: 11, cursor: "pointer" }}>← Vissza</button>
          )}
        </div>
      ) : (
        <div style={{ animation: "fadeIn .3s ease" }}>
          <div style={{ textAlign: "center", padding: "10px 0 20px" }}>
            <div style={{ fontSize: 48, marginBottom: 10 }}>{result.icon}</div>
            <div style={{ fontFamily: "var(--fh)", fontWeight: 900, fontSize: 32, color: "var(--acc)", marginBottom: 8 }}>{result.result}</div>
            <p style={{ fontFamily: "var(--fb)", fontSize: 15, color: "var(--txt2)", marginBottom: 20 }}>{result.desc}</p>
            <button onClick={reset} style={{ background: "rgba(245,158,11,.1)", border: "1px solid rgba(245,158,11,.25)", borderRadius: 8, padding: "9px 20px", color: "var(--acc)", fontFamily: "var(--fh)", fontWeight: 800, fontSize: 15, cursor: "pointer" }}>↺ Újrakezdés</button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Checklist component ── */
function Checklist({ items }) {
  const [checked, setChecked] = useState([]);
  const toggle = i => setChecked(c => c.includes(i) ? c.filter(x => x !== i) : [...c, i]);
  return (
    <div style={{ background: "var(--s1)", border: "1px solid var(--brd)", borderRadius: 12, padding: "16px", margin: "1.4em 0" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <div style={{ fontFamily: "var(--fm)", fontSize: 10, fontWeight: 700, letterSpacing: ".1em", color: "var(--muted)" }}>ELLENŐRZŐLISTA</div>
        <span style={{ fontFamily: "var(--fm)", fontSize: 11, color: checked.length === items.length ? "var(--grn)" : "var(--acc)", fontWeight: 700 }}>{checked.length}/{items.length}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        {items.map((item, i) => (
          <div key={i} className={`checklist-item${checked.includes(i) ? " checked" : ""}`} onClick={() => toggle(i)}>
            <div className="check-box">
              {checked.includes(i) && <span style={{ fontSize: 11, color: "#000", fontWeight: 900 }}>✓</span>}
            </div>
            <span className="check-label">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Block renderer ── */
function BlockRenderer({ block }) {
  switch (block.type) {
    case "p":   return <p dangerouslySetInnerHTML={{ __html: block.text }} />;
    case "h3":  return <h3>{block.text}</h3>;
    case "ul":  return <ul>{block.items.map((it, i) => <li key={i}>{it}</li>)}</ul>;
    case "ol":  return <ol>{block.items.map((it, i) => <li key={i}>{it}</li>)}</ol>;
    case "blockquote": return <blockquote><p>{block.text}</p></blockquote>;
    case "img": return (
      <figure style={{ margin: "1.8em 0" }}>
        <img src={block.src} alt={block.caption} className="guide-img" />
        <figcaption style={{ fontFamily: "var(--fm)", fontSize: 11, color: "var(--muted)", textAlign: "center", marginTop: 8 }}>{block.caption}</figcaption>
      </figure>
    );
    case "code": return (
      <pre><code>{block.text}</code></pre>
    );
    case "table": return (
      <table>
        <thead><tr>{block.headers.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
        <tbody>{block.rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>)}</tbody>
      </table>
    );
    case "callout": return (
      <div className={`callout callout-${block.variant}`}>
        <span className="callout-icon">{block.icon}</span>
        <p>{block.text}</p>
      </div>
    );
    case "checklist": return <Checklist items={block.items} />;
    case "decision":  return <DecisionTree />;
    default: return null;
  }
}

/* ── Chapter card ── */
function ChapterCard({ chapter, isOpen, onToggle, isDone }) {
  const ref = useRef(null);
  return (
    <article id={`ch-${chapter.id}`} className="step-card" style={{ scrollMarginTop: 88 }}>
      <div className={`step-header${isOpen ? " open" : ""}`} onClick={onToggle}>
        <div className={`step-num${isDone ? " done" : ""}`}>{isDone ? "✓" : chapter.num}</div>
        <span style={{ fontSize: 22 }}>{chapter.icon}</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: "var(--fh)", fontWeight: 800, fontSize: 19, letterSpacing: "-.005em", color: "var(--txt)", lineHeight: 1.1 }}>{chapter.title}</div>
          {!isOpen && <div style={{ fontFamily: "var(--fb)", fontSize: 13, color: "var(--muted)", marginTop: 3, lineHeight: 1.4 }}>{chapter.intro}</div>}
        </div>
        <div style={{ color: "var(--muted)", fontSize: 14, transition: "transform .2s", transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}>▼</div>
      </div>

      {isOpen && (
        <div className="step-body" style={{ animation: "fadeIn .25s ease" }}>
          <p style={{ fontFamily: "var(--fb)", fontSize: 15, color: "var(--txt2)", fontStyle: "italic", marginBottom: 20, paddingBottom: 16, borderBottom: "1px solid var(--brd)", lineHeight: 1.65 }}>{chapter.intro}</p>
          <div className="prose">
            {chapter.content.map((block, i) => <BlockRenderer key={i} block={block} />)}
          </div>
          <div style={{ marginTop: 20, paddingTop: 16, borderTop: "1px solid var(--brd)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <button onClick={onToggle} style={{ background: "transparent", border: "none", color: "var(--muted)", fontFamily: "var(--fm)", fontSize: 11, cursor: "pointer" }}>▲ Bezárás</button>
            {!isDone && (
              <button onClick={(e) => { e.stopPropagation(); onToggle(true); }}
                style={{ background: "rgba(16,185,129,.1)", border: "1px solid rgba(16,185,129,.25)", borderRadius: 8, padding: "8px 16px", color: "var(--grn)", fontFamily: "var(--fh)", fontWeight: 800, fontSize: 14, cursor: "pointer", transition: "all .15s" }}
                onMouseEnter={e => e.currentTarget.style.background = "rgba(16,185,129,.2)"}
                onMouseLeave={e => e.currentTarget.style.background = "rgba(16,185,129,.1)"}
              >✓ Fejezet kész</button>
            )}
          </div>
        </div>
      )}
    </article>
  );
}

/* ── Right sidebar ── */
function RightSidebar({ guide }) {
  return (
    <div style={{ position: "sticky", top: 80, display: "flex", flexDirection: "column", gap: 16 }}>
      {/* Guide info */}
      <div style={{ background: "var(--s1)", border: "1px solid var(--brd2)", borderRadius: 12, padding: "18px" }}>
        <div style={{ fontFamily: "var(--fm)", fontSize: 9, fontWeight: 700, letterSpacing: ".12em", color: "var(--muted)", marginBottom: 12 }}>ÚTMUTATÓ INFO</div>
        {[
          { icon: "🎮", label: "Játék", val: guide.game },
          { icon: "⚔️", label: "Nehézség", val: guide.difficulty },
          { icon: "⏱", label: "Olvasás", val: guide.readTime },
          { icon: "📅", label: "Frissítve", val: guide.updated },
          { icon: "🔖", label: "Verzió", val: guide.version },
          { icon: "👁", label: "Nézetek", val: (guide.views / 1000).toFixed(1) + "K" },
        ].map(r => (
          <div key={r.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 0", borderBottom: "1px solid var(--brd)" }}>
            <span style={{ fontFamily: "var(--fm)", fontSize: 11, color: "var(--muted)" }}>{r.icon} {r.label}</span>
            <span style={{ fontFamily: "var(--fm)", fontSize: 11, color: "var(--txt2)", fontWeight: 600 }}>{r.val}</span>
          </div>
        ))}
      </div>

      {/* Tags */}
      <div style={{ background: "var(--s1)", border: "1px solid var(--brd)", borderRadius: 12, padding: "16px" }}>
        <div style={{ fontFamily: "var(--fm)", fontSize: 9, fontWeight: 700, letterSpacing: ".12em", color: "var(--muted)", marginBottom: 12 }}>TAGEK</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {guide.tags.map(t => <span key={t} className="tag-p">#{t}</span>)}
        </div>
      </div>

      {/* Share */}
      <div style={{ background: "var(--s1)", border: "1px solid var(--brd)", borderRadius: 12, padding: "16px" }}>
        <div style={{ fontFamily: "var(--fm)", fontSize: 9, fontWeight: 700, letterSpacing: ".12em", color: "var(--muted)", marginBottom: 12 }}>MEGOSZTÁS</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          {[["𝕏 Twitter/X", "var(--txt2)"], ["📘 Facebook", "#1877f2"], ["💬 Discord", "var(--pur)"], ["🔗 Link másolása", "var(--acc)"]].map(([l, c]) => (
            <button key={l} style={{ background: "var(--s2)", border: "1px solid var(--brd2)", borderRadius: 7, padding: "8px 12px", color: c, fontFamily: "var(--fm)", fontSize: 11, textAlign: "left", cursor: "pointer", transition: "background .15s" }}
              onMouseEnter={e => e.currentTarget.style.background = "var(--s3)"}
              onMouseLeave={e => e.currentTarget.style.background = "var(--s2)"}
            >{l}</button>
          ))}
        </div>
      </div>

      {/* Author */}
      <div style={{ background: "var(--s1)", border: "1px solid var(--brd)", borderRadius: 12, padding: "16px" }}>
        <div style={{ fontFamily: "var(--fm)", fontSize: 9, fontWeight: 700, letterSpacing: ".12em", color: "var(--muted)", marginBottom: 12 }}>SZERZŐ</div>
        <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 10 }}>
          <Avatar initials={guide.author.avatar} size={36} color="var(--acc)" />
          <div>
            <div style={{ fontFamily: "var(--fh)", fontWeight: 800, fontSize: 15 }}>{guide.author.name}</div>
            <div style={{ fontFamily: "var(--fm)", fontSize: 10, color: "var(--muted)" }}>{guide.author.role} · {guide.author.articles} cikk</div>
          </div>
        </div>
        <button style={{ width: "100%", background: "rgba(245,158,11,.1)", border: "1px solid rgba(245,158,11,.25)", borderRadius: 7, padding: "8px", color: "var(--acc)", fontFamily: "var(--fh)", fontWeight: 800, fontSize: 13, cursor: "pointer", transition: "all .15s" }}
          onMouseEnter={e => e.currentTarget.style.background = "rgba(245,158,11,.18)"}
          onMouseLeave={e => e.currentTarget.style.background = "rgba(245,158,11,.1)"}
        >+ Követés</button>
      </div>
    </div>
  );
}

/* ── Related guides ── */
function RelatedGuides({ items }) {
  return (
    <section style={{ marginTop: 52 }}>
      <div style={{ fontFamily: "var(--fh)", fontWeight: 900, fontSize: 24, letterSpacing: "-.01em", marginBottom: 18 }}>Kapcsolódó útmutatók</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
        {items.map((r, i) => (
          <div key={i} className="rel-card" style={{ animation: `fadeIn .4s ${i * .1}s ease both` }}>
            <div style={{ position: "relative", height: 130 }}>
              <img src={r.img} alt={r.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(7,7,14,.9) 0%, transparent 55%)" }} />
              <div style={{ position: "absolute", top: 10, left: 10 }}><TypeBadge type={r.type} /></div>
              {r.score && <div style={{ position: "absolute", bottom: 10, right: 10, fontFamily: "var(--fh)", fontWeight: 900, fontSize: 24, color: r.score >= 85 ? "var(--grn)" : "var(--acc)" }}>{r.score}</div>}
              {r.difficulty && <span style={{ position: "absolute", bottom: 10, right: 10, fontFamily: "var(--fm)", fontSize: 9, fontWeight: 700, padding: "2px 7px", borderRadius: 3, background: "rgba(7,7,14,.8)", border: "1px solid var(--brd2)", color: "var(--txt2)" }}>{r.difficulty}</span>}
            </div>
            <div style={{ padding: "13px 15px" }}>
              <div style={{ fontFamily: "var(--fh)", fontWeight: 800, fontSize: 15, lineHeight: 1.2 }}>{r.title}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── Floating bar ── */
function FloatingBar({ total, done }) {
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  return (
    <div className="float-bar">
      <div style={{ display: "flex", align: "center", gap: 8, paddingRight: 12, borderRight: "1px solid var(--brd)" }}>
        <div style={{ fontFamily: "var(--fh)", fontWeight: 900, fontSize: 20, color: pct === 100 ? "var(--grn)" : "var(--acc)", lineHeight: 1 }}>{pct}%</div>
        <div style={{ fontFamily: "var(--fm)", fontSize: 9, color: "var(--muted)", lineHeight: 1.5 }}>HALADÁS<br />{done}/{total} fejezet</div>
      </div>
      {[
        { icon: "🔖", label: "Mentés" },
        { icon: "📤", label: "Megosztás" },
        { icon: "💬", label: "Komment" },
        { icon: "🖨️", label: "Nyomtatás" },
      ].map(b => (
        <button key={b.label} style={{ background: "transparent", border: "none", display: "flex", flexDirection: "column", alignItems: "center", gap: 2, color: "var(--txt2)", cursor: "pointer", fontFamily: "var(--fm)", fontSize: 9, padding: "4px 8px", borderRadius: 8, transition: "all .15s" }}
          onMouseEnter={e => { e.currentTarget.style.color = "var(--acc)"; e.currentTarget.style.background = "rgba(245,158,11,.08)"; }}
          onMouseLeave={e => { e.currentTarget.style.color = "var(--txt2)"; e.currentTarget.style.background = "transparent"; }}
        >
          <span style={{ fontSize: 16 }}>{b.icon}</span>
          {b.label}
        </button>
      ))}
    </div>
  );
}

/* ── APP ── */
export default function GamePulseGuide() {
  const [progress, setProgress] = useState(0);
  const [openChapters, setOpenChapters] = useState({ alapok: true });
  const [doneChapters, setDoneChapters] = useState([]);
  const [activeId, setActiveId] = useState("alapok");

  // Reading progress
  useEffect(() => {
    const fn = () => {
      const el = document.documentElement;
      setProgress(el.scrollHeight > el.clientHeight ? (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100 : 0);
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // Active chapter detection
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActiveId(e.target.id.replace("ch-", "")); });
    }, { rootMargin: "-15% 0px -70% 0px" });
    GUIDE.chapters.forEach(ch => {
      const el = document.getElementById(`ch-${ch.id}`);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const toggleChapter = (id, markDone = false) => {
    if (markDone) {
      setDoneChapters(d => d.includes(id) ? d : [...d, id]);
      setOpenChapters(o => ({ ...o, [id]: false }));
      // Auto-open next
      const idx = GUIDE.chapters.findIndex(c => c.id === id);
      if (idx < GUIDE.chapters.length - 1) {
        const nextId = GUIDE.chapters[idx + 1].id;
        setOpenChapters(o => ({ ...o, [nextId]: true }));
        setTimeout(() => document.getElementById(`ch-${nextId}`)?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
      }
      return;
    }
    setOpenChapters(o => ({ ...o, [id]: !o[id] }));
  };

  return (
    <>
      <G />
      <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
        <Navbar progress={progress} />

        <div style={{ paddingTop: 60 }}>
          <GuideHero guide={GUIDE} />
        </div>

        {/* Main 3-col layout */}
        <div style={{ maxWidth: 1260, margin: "0 auto", padding: "36px 24px 110px", display: "grid", gridTemplateColumns: "210px 1fr 210px", gap: 36 }}>

          {/* Left: TOC + progress */}
          <aside style={{ position: "relative" }}>
            <div style={{ position: "sticky", top: 80 }}>
              <ChapterProgress total={GUIDE.chapters.length} done={doneChapters.length} />
              <GuideTOC chapters={GUIDE.chapters} activeId={activeId} doneChapters={doneChapters} />

              {/* Expand all */}
              <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 7 }}>
                <button onClick={() => setOpenChapters(Object.fromEntries(GUIDE.chapters.map(c => [c.id, true])))}
                  style={{ width: "100%", background: "var(--s2)", border: "1px solid var(--brd2)", borderRadius: 7, padding: "8px", color: "var(--txt2)", fontFamily: "var(--fm)", fontSize: 11, cursor: "pointer", transition: "all .15s" }}
                  onMouseEnter={e => e.currentTarget.style.color = "var(--txt)"}
                  onMouseLeave={e => e.currentTarget.style.color = "var(--txt2)"}
                >▼ Összes megnyitása</button>
                <button onClick={() => setOpenChapters({})}
                  style={{ width: "100%", background: "transparent", border: "1px solid var(--brd)", borderRadius: 7, padding: "8px", color: "var(--muted)", fontFamily: "var(--fm)", fontSize: 11, cursor: "pointer", transition: "all .15s" }}
                  onMouseEnter={e => e.currentTarget.style.color = "var(--txt2)"}
                  onMouseLeave={e => e.currentTarget.style.color = "var(--muted)"}
                >▲ Összes bezárása</button>
              </div>
            </div>
          </aside>

          {/* Center: chapters */}
          <main>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {GUIDE.chapters.map((ch, i) => (
                <div key={ch.id} style={{ animation: `fadeUp .4s ${i * .06}s ease both` }}>
                  <ChapterCard
                    chapter={ch}
                    isOpen={!!openChapters[ch.id]}
                    isDone={doneChapters.includes(ch.id)}
                    onToggle={(markDone) => toggleChapter(ch.id, markDone === true)}
                  />
                </div>
              ))}
            </div>

            {/* Completion banner */}
            {doneChapters.length === GUIDE.chapters.length && (
              <div style={{ marginTop: 24, background: "rgba(16,185,129,.1)", border: "1px solid rgba(16,185,129,.3)", borderRadius: 14, padding: "24px 28px", textAlign: "center", animation: "fadeIn .4s ease" }}>
                <div style={{ fontSize: 40, marginBottom: 10 }}>🏆</div>
                <div style={{ fontFamily: "var(--fh)", fontWeight: 900, fontSize: 28, color: "var(--grn)", marginBottom: 6 }}>Útmutató teljesítve!</div>
                <p style={{ fontFamily: "var(--fb)", fontSize: 15, color: "var(--txt2)" }}>Gratulálunk! Végigjártad a teljes útmutatót. Készen állsz a vadászatra.</p>
              </div>
            )}

            {/* Tags */}
            <div style={{ marginTop: 36, paddingTop: 24, borderTop: "1px solid var(--brd)", display: "flex", gap: 8, flexWrap: "wrap" }}>
              {GUIDE.tags.map(t => <span key={t} className="tag-p">#{t}</span>)}
            </div>

            <RelatedGuides items={GUIDE.related} />
          </main>

          {/* Right sidebar */}
          <RightSidebar guide={GUIDE} />
        </div>

        {/* Footer */}
        <footer style={{ borderTop: "1px solid var(--brd)", padding: "24px 28px", display: "flex", justifyContent: "space-between", alignItems: "center", maxWidth: 1260, margin: "0 auto" }}>
          <span style={{ fontFamily: "var(--fm)", fontSize: 11, color: "var(--muted)" }}>© 2025 GamePulse · Minden jog fenntartva</span>
          <div style={{ display: "flex", gap: 20 }}>
            {["Twitter/X", "Discord", "YouTube", "RSS"].map(s => (
              <a key={s} href="#" style={{ fontFamily: "var(--fm)", fontSize: 11, color: "var(--muted)", textDecoration: "none", transition: "color .15s" }}
                onMouseEnter={e => e.target.style.color = "var(--acc)"}
                onMouseLeave={e => e.target.style.color = "var(--muted)"}
              >{s}</a>
            ))}
          </div>
        </footer>
      </div>

      <FloatingBar total={GUIDE.chapters.length} done={doneChapters.length} />
    </>
  );
}
