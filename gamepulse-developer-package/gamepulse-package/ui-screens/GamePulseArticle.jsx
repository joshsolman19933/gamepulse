import { useState, useEffect, useRef } from "react";

/* ─── Google Fonts & Global CSS ─── */
const G = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,400;0,600;0,700;0,800;0,900;1,800&family=Lora:ital,wght@0,400;0,500;0,600;1,400;1,500&family=JetBrains+Mono:wght@400;500;700&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --bg:       #08080f;
      --s1:       #0f0f1a;
      --s2:       #161624;
      --s3:       #1e1e30;
      --brd:      #232338;
      --brd2:     #2e2e48;
      --grn:      #00f084;
      --grn2:     #00c468;
      --org:      #ff6b35;
      --pur:      #9d6cf8;
      --cyn:      #05d0f0;
      --red:      #f43f5e;
      --ylw:      #f59e0b;
      --txt:      #e0e0f2;
      --txt2:     #9494b4;
      --muted:    #525270;
      --fhead:    'Barlow Condensed', sans-serif;
      --fbody:    'Lora', serif;
      --fmono:    'JetBrains Mono', monospace;
    }
    html { scroll-behavior: smooth; }
    body { background: var(--bg); color: var(--txt); font-family: var(--fbody); }
    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: var(--bg); }
    ::-webkit-scrollbar-thumb { background: var(--brd2); border-radius: 4px; }

    @keyframes fadeUp   { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
    @keyframes fadeIn   { from{opacity:0} to{opacity:1} }
    @keyframes scaleIn  { from{opacity:0;transform:scale(.94)} to{opacity:1;transform:scale(1)} }
    @keyframes barFill  { from{width:0} to{width:var(--w)} }
    @keyframes pulse    { 0%,100%{opacity:1} 50%{opacity:.4} }
    @keyframes countUp  { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }

    .fu  { animation: fadeUp  .5s ease both; }
    .fu1 { animation: fadeUp  .5s .1s ease both; }
    .fu2 { animation: fadeUp  .5s .2s ease both; }
    .fu3 { animation: fadeUp  .5s .3s ease both; }
    .fu4 { animation: fadeUp  .5s .4s ease both; }
    .fi  { animation: fadeIn  .4s ease both; }

    .nav-link { font-family:var(--fhead); font-weight:700; font-size:14px;
      letter-spacing:.06em; text-transform:uppercase; color:var(--txt2);
      text-decoration:none; transition:color .15s; }
    .nav-link:hover { color:var(--txt); }

    .toc-link { font-family:var(--fmono); font-size:11px; color:var(--muted);
      text-decoration:none; display:block; padding:5px 10px;
      border-left:2px solid transparent; transition:all .15s; line-height:1.4; }
    .toc-link:hover  { color:var(--txt2); border-left-color:var(--brd2); }
    .toc-link.active { color:var(--grn); border-left-color:var(--grn); background:rgba(0,240,132,.05); }

    .prose h2 { font-family:var(--fhead); font-weight:900; font-size:28px;
      letter-spacing:-.01em; color:var(--txt); margin:2.4em 0 .8em;
      line-height:1.1; scroll-margin-top:90px; }
    .prose h3 { font-family:var(--fhead); font-weight:800; font-size:21px;
      color:var(--txt); margin:1.8em 0 .6em; scroll-margin-top:90px; }
    .prose p  { font-size:17px; line-height:1.82; color:var(--txt2);
      margin-bottom:1.4em; font-weight:400; }
    .prose p strong { color:var(--txt); font-weight:600; }
    .prose blockquote { border-left:3px solid var(--grn); margin:2em 0;
      padding:1em 1.4em; background:rgba(0,240,132,.04);
      border-radius:0 8px 8px 0; }
    .prose blockquote p { font-style:italic; font-size:18px; color:var(--txt);
      margin:0; line-height:1.65; }
    .prose ul { margin:1em 0 1.6em 1.2em; display:flex; flex-direction:column; gap:8px; }
    .prose ul li { font-size:16px; line-height:1.7; color:var(--txt2); }
    .prose ul li::marker { color:var(--grn); }
    .prose .callout { background:var(--s2); border:1px solid var(--brd2);
      border-left:3px solid var(--cyn); border-radius:0 10px 10px 0;
      padding:1.1em 1.4em; margin:1.8em 0; }
    .prose .callout p { color:var(--txt); margin:0; font-size:15px; }
    .prose .img-caption { font-family:var(--fmono); font-size:11px;
      color:var(--muted); text-align:center; margin-top:8px; }

    .score-bar-bg { height:6px; background:var(--s3); border-radius:3px; overflow:hidden; }
    .score-bar-fill { height:100%; border-radius:3px; transition:width 1.2s cubic-bezier(.2,.8,.3,1); }

    .comment-card { background:var(--s1); border:1px solid var(--brd);
      border-radius:12px; padding:18px 20px; transition:border-color .2s; }
    .comment-card:hover { border-color:var(--brd2); }

    .share-btn { display:flex; align-items:center; gap:8px; padding:9px 16px;
      border-radius:8px; border:1px solid var(--brd2); background:var(--s1);
      color:var(--txt2); font-family:var(--fmono); font-size:12px;
      cursor:pointer; transition:all .15s; }
    .share-btn:hover { background:var(--s2); color:var(--txt); }

    .related-card { background:var(--s1); border:1px solid var(--brd);
      border-radius:12px; overflow:hidden; cursor:pointer;
      transition:transform .2s, border-color .2s; }
    .related-card:hover { transform:translateY(-3px); border-color:var(--brd2); }

    .verdict-banner { border-radius:14px; padding:24px 28px;
      display:flex; align-items:center; gap:24px; margin:2.4em 0; }
    .verdict-KÖTELEZŐ { background:rgba(0,240,132,.1); border:1px solid rgba(0,240,132,.25); }
    .verdict-AJÁNLOTT { background:rgba(5,208,240,.1);  border:1px solid rgba(5,208,240,.25); }
    .verdict-MEGFONTOLHATÓ { background:rgba(255,107,53,.1); border:1px solid rgba(255,107,53,.25); }
    .verdict-KERÜLD { background:rgba(244,63,94,.1);   border:1px solid rgba(244,63,94,.25); }

    .sticky-progress { position:fixed; top:0; left:0; height:3px;
      background:linear-gradient(90deg,var(--grn),var(--cyn));
      transition:width .1s linear; z-index:200; border-radius:0 2px 2px 0; }
    
    .tag-pill { font-family:var(--fmono); font-size:10px; font-weight:700;
      padding:4px 10px; border-radius:20px; border:1px solid var(--brd2);
      color:var(--txt2); background:var(--s2); cursor:pointer; transition:all .15s; }
    .tag-pill:hover { border-color:var(--grn); color:var(--grn); }

    .user-score-btn { width:40px; height:40px; border-radius:50%;
      border:2px solid var(--brd2); background:var(--s2);
      color:var(--txt2); font-family:var(--fmono); font-weight:700; font-size:15px;
      cursor:pointer; transition:all .15s; display:flex; align-items:center; justify-content:center; }
    .user-score-btn:hover  { border-color:var(--grn); color:var(--grn); background:rgba(0,240,132,.08); }
    .user-score-btn.sel    { border-color:var(--grn); color:#000; background:var(--grn); }

    input:focus, textarea:focus { outline:none; }
    textarea { resize:vertical; }
  `}</style>
);

/* ─── MOCK adat ─── */
const ARTICLE = {
  title: "Elden Ring: Nightreign",
  subtitle: "A FromSoftware megint mindent felülír — de ezúttal kooperatívan",
  type: "TEST",
  platforms: ["PC", "PS5", "XSX"],
  genre: "Action RPG",
  developer: "FromSoftware",
  publisher: "Bandai Namco",
  releaseDate: "2025. február 21.",
  testedOn: "PC (Steam)",
  author: { name: "Kovács Péter", role: "Főszerkesztő", avatar: "KP", bio: "10+ éve játékújságíró. Specialitás: souls-like, RPG, stratégia.", articles: 48 },
  date: "2025. március 10.",
  readTime: "18 perc",
  coverImg: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1400&q=85",
  scores: { graphics: 91, audio: 88, gameplay: 97, story: 82, value: 94 },
  verdict: "KÖTELEZŐ",
  verdictText: "Az Elden Ring: Nightreign az év egyik legmerészebb kísérlete — és egyszerre az egyik legjobb játék. Ha valaha is vonzott a FromSoftware világa, ez kötelező darab.",
  tags: ["souls-like", "action-rpg", "kooperatív", "open-world", "fromsoft"],
  views: 24810,
  comments: 143,
  content: [
    { id: "intro", type: "p", text: "Kétéves várakozás után a FromSoftware ismét bizonyította, hogy senki más nem tud ilyen konzisztensen kiemelkedő minőségű játékokat szállítani. A <strong>Nightreign</strong> nem pusztán egy DLC vagy kiegészítő — ez egy önálló élmény, amely a kooperatív játékmenetet teljesen új dimenzióba emeli anélkül, hogy feladná az alapjátékot annyira meghatározó könyörtelen filozofiát." },
    { id: "vilag", type: "h2", text: "Egy élő, lélegző világ" },
    { id: "vilag-1", type: "p", text: "A Nightreign legnagyobb meglepetése nem a harc — noha az is lenyűgöző — hanem a világ maga. Az <strong>Erdtree árnyékában</strong> húzódó új terület, a Velős Üregek hálózata egy komplex, függőleges struktúrában épül fel, ahol minden egyes méter újabb felfedezési ösztönzőt kínál. A környezetmesélés ezúttal is mesterien működik: romladozó bástyák, köré fonódott gyökerek, és az örök Erdtree távolban pislákoló fénye." },
    { id: "vilag-2", type: "blockquote", text: "A világ felépítése önmagában egy mestermű — minden sarokfordulónál ott a jutalom azoknak, akik türelmesen felfedeznek." },
    { id: "vilag-3", type: "img", src: "https://images.unsplash.com/photo-1614294149010-950b698f72c0?w=900&q=75", caption: "A Velős Üregek vertikális struktúrája egyedülálló a soulslike műfajban" },
    { id: "harcrendszer", type: "h2", text: "Harcrendszer: finomhangolva a végtelenségig" },
    { id: "harc-1", type: "p", text: "A Nightreign harcrendszere az alapjátékéhoz képest árnyaltabb lett. Az új <strong>Resonance-mechanika</strong> lehetővé teszi, hogy kooperatív partnerekkel szinkronizált támadássorozatokat hajtsatok végre, amelyek komoly sebzésbónusszal járnak. Ez nem csupán egy felszínes gimmick — igazi taktikai mélységet ad a multi-boss encounter-eknek, ahol a koordináció és az időzítés életmentő lehet." },
    { id: "harc-2", type: "callout", text: "⚡ Tipp: A Resonance-ablak mindössze 0,3 másodperc — érdemes az időzítést offline módban is begyakorolni a korai boss-ok ellen." },
    { id: "harc-3", type: "p", text: "Az egyéni harc sem szenvedett csorbát. A 12 vadonatúj fegyvertípus mindegyike saját mozgáskészlettel és lore-al rendelkezik, és az <strong>Imbue-rendszer</strong> révén elemi affinitásokat bővíthetünk egymásra — az eredmény egy rendkívül mélységes build-ökoszisztéma, amely akár 200+ óra felfedezést is igényelhet a minmaxereknek." },
    { id: "boss", type: "h2", text: "Főellenfelek: a sorozat csúcsai" },
    { id: "boss-1", type: "p", text: "A 14 teljesen új főellenség a sorozat eddigi legkidolgozottabb boss-designját hozza. Mindegyiknek van egy <strong>kooperatív fázisa</strong>, ahol a harc dramaturgiája hirtelen megváltozik, és az igazi bravúr az, hogy ezek a pillanatok sohasem tűnnek erőltetettnek — organikusan következnek a boss karakteréből és az Elden Ring mitológiájából." },
    { id: "boss-2", type: "ul", items: ["Radahn, a Csillagtépő visszatér — és erősebb, mint valaha", "Melina új szerepkörben jelenik meg, amely megosztja majd a fanokat", "Az utolsó boss az egyik legösszetettebb multi-fázisú harc az egész soulslike műfajban", "Minden boss rendelkezik kooperatív szinergia-mechanikával"] },
    { id: "koope", type: "h2", text: "Kooperatív élmény: a Nightreign lelke" },
    { id: "koope-1", type: "p", text: "A kooperatív mód nem csupán egy bolt-on feature — a Nightreign <em>köré</em> tervezték. Amikor egy jól összeszokott csapat szinkronban mozog a Velős Üregekben, lenyűgöző dolgok történnek. A <strong>kommunikáció nélküli kooperáció</strong> — az a pillanat, amikor mindenki tudja, mit kell csinálnia — egyike a játék legnagyobb jutalmazó pillanatainak." },
    { id: "koope-2", type: "p", text: "Az egyetlen komoly negatívum ezen a területen a <strong>crossplay hiánya</strong>. 2025-ben teljesen indokolatlan, hogy PC és konzolos játékosok nem játszhatnak együtt — ez komolyan szűkíti a matchmaking pool-t, különösen kisebb időablakokban." },
    { id: "technika", type: "h2", text: "Technikai kivitelezés" },
    { id: "technika-1", type: "p", text: "PC-n a játék kitűnően teljesít: egy RTX 4070-es kártyával konzisztens 100+ FPS-t kaptam 1440p-n Ultra beállításokon, és az egyetlen komoly gond a <strong>shader compilation stutter</strong>, ami az első néhány indítás után nagyrészt eltűnik. A PS5-ös verzió 60 FPS Performance módban fut, de az RT-os Quality mód 40 FPS-es opciója az igazán lenyűgöző vizuálisan." },
    { id: "verdict-section", type: "h2", text: "Összefoglalás" },
    { id: "verdict-1", type: "p", text: "A Nightreign egy merész, önbizalommal teli lépés egy új irányba — és szinte teljesen bejött. A kooperatív mechanikák mélysége, a világ részletgazdagsága, és a boss-design egyedi kombinációja olyan élményt teremt, amelyet egyetlen másik játék sem tud megismételni 2025-ben. A crossplay hiánya és néhány technikai sutaság árnyékot vet a képre, de összességében ez FromSoftware legjobb munkája az eredeti Elden Ring óta." },
  ],
};

const TOC = [
  { id: "vilag",      label: "Egy élő, lélegző világ",          depth: 0 },
  { id: "harcrendszer", label: "Harcrendszer",                  depth: 0 },
  { id: "boss",       label: "Főellenfelek",                    depth: 0 },
  { id: "koope",      label: "Kooperatív élmény",              depth: 0 },
  { id: "technika",   label: "Technikai kivitelezés",          depth: 0 },
  { id: "verdict-section", label: "Összefoglalás",             depth: 0 },
];

const COMMENTS = [
  { id: 1, user: "NightFalcon88", avatar: "NF", date: "2 órája", likes: 47, text: "Az egyik legjobb teszt amit olvastam erről a játékról. A crossplay-s rész pont az ami engem is zavar, de ettől függetlenül már előrendeltem.", replies: [
    { id: 11, user: "SteelDragon", avatar: "SD", date: "1 órája", likes: 12, text: "Crossplay nélkül kicsit fájdalmas a dolog PC-sként, de legalább a PC közösség elég nagy. Remélem patch-elik." },
  ]},
  { id: 2, user: "VoidWalker", avatar: "VW", date: "5 órája", likes: 31, text: "A Resonance mechanika leírása pontosan stimmel. Offline begyakoroltam az időzítést és azóta sokkal jobb a kooperatív harc. Kovács Péter mindig a részletekre figyel.", replies: [] },
  { id: 3, user: "Kisss_Dora", avatar: "KD", date: "8 órája", likes: 19, text: "94/100 teljesen megérdemelt. Az utolsó boss az az egyike a legjobb boss harcoknak, amiket életemben láttam. Nem spoilerezek de aki odaér, érteni fogja.", replies: [] },
];

const RELATED = [
  { title: "Kingdom Come: Deliverance 2 – Teszt", type: "TEST", score: 91, img: "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?w=400&q=70", date: "márc. 5." },
  { title: "Hollow Knight: Silksong – Teszt", type: "TEST", score: 88, img: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&q=70", date: "márc. 8." },
  { title: "Miért tűntek el a közepes AAA játékok?", type: "FEATURE", score: null, img: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=400&q=70", date: "márc. 7." },
];

/* ─── Segédfüggvények ─── */
const totalScore = art => Math.round(Object.values(art.scores).reduce((a,b)=>a+b,0) / Object.keys(art.scores).length);
const scoreColor = s => s >= 88 ? "var(--grn)" : s >= 74 ? "var(--cyn)" : s >= 58 ? "var(--org)" : "var(--red)";
const verdictColor = v => ({ "KÖTELEZŐ":"var(--grn)", "AJÁNLOTT":"var(--cyn)", "MEGFONTOLHATÓ":"var(--org)", "KERÜLD":"var(--red)" }[v] || "var(--grn)");

function Avatar({ initials, size=36, color="var(--pur)" }) {
  return (
    <div style={{ width:size, height:size, borderRadius:size/3, background:color+"22",
      border:`1px solid ${color}44`, color, fontFamily:"var(--fmono)",
      fontWeight:700, fontSize:size*.34, display:"flex", alignItems:"center",
      justifyContent:"center", flexShrink:0 }}>{initials}</div>
  );
}

function TypeBadge({ type }) {
  const map = { TEST:"rgba(0,240,132,.14)|var(--grn)", HÍR:"rgba(255,107,53,.14)|var(--org)", GUIDE:"rgba(157,108,248,.14)|var(--pur)", KRITIKA:"rgba(5,208,240,.14)|var(--cyn)", FEATURE:"rgba(244,63,94,.14)|var(--red)", PREVIEW:"rgba(245,158,11,.14)|var(--ylw)" };
  const [bg,col] = (map[type]||map.TEST).split("|");
  return <span style={{ fontFamily:"var(--fmono)", fontSize:10, fontWeight:700,
    letterSpacing:".08em", padding:"3px 8px", borderRadius:4,
    background:bg, color:col, border:`1px solid ${col}44` }}>{type}</span>;
}

/* ─── Navbar ─── */
function Navbar({ progress }) {
  return (
    <>
      <div className="sticky-progress" style={{ width:`${progress}%` }} />
      <header style={{ position:"fixed", top:0, left:0, right:0, zIndex:100,
        background:"rgba(8,8,15,.92)", backdropFilter:"blur(18px)",
        borderBottom:"1px solid var(--brd)", height:60,
        display:"flex", alignItems:"center", padding:"0 28px", gap:28 }}>
        <a href="#" style={{ textDecoration:"none", display:"flex", alignItems:"center", gap:8 }}>
          <div style={{ width:30, height:30, borderRadius:7, background:"var(--grn)",
            display:"flex", alignItems:"center", justifyContent:"center",
            fontFamily:"var(--fhead)", fontWeight:900, fontSize:13, color:"#000" }}>GP</div>
          <span style={{ fontFamily:"var(--fhead)", fontWeight:900, fontSize:17, letterSpacing:"-.01em" }}>
            GAME<span style={{ color:"var(--grn)" }}>PULSE</span>
          </span>
        </a>
        <nav style={{ display:"flex", gap:22, flex:1 }}>
          {["Tesztek","Hírek","Guidok","Kritikák","Játékok"].map(l=>(
            <a key={l} href="#" className="nav-link">{l}</a>
          ))}
        </nav>
        <button style={{ background:"var(--grn)", color:"#000", border:"none",
          borderRadius:7, padding:"7px 16px", fontFamily:"var(--fhead)",
          fontWeight:800, fontSize:13, cursor:"pointer" }}>BELÉPÉS</button>
      </header>
    </>
  );
}

/* ─── Hero ─── */
function ArticleHero({ article }) {
  const sc = totalScore(article);
  return (
    <section style={{ position:"relative", minHeight:"72vh", display:"flex",
      alignItems:"flex-end", overflow:"hidden", paddingTop:60 }}>
      <div style={{ position:"absolute", inset:0,
        backgroundImage:`url(${article.coverImg})`,
        backgroundSize:"cover", backgroundPosition:"center 30%",
        filter:"brightness(.28) saturate(.6)" }} />
      <div style={{ position:"absolute", inset:0,
        background:"linear-gradient(to right, rgba(8,8,15,.98) 36%, rgba(8,8,15,.55) 65%, rgba(8,8,15,.15) 100%)" }} />
      <div style={{ position:"absolute", inset:0,
        background:"linear-gradient(to top, rgba(8,8,15,1) 0%, transparent 45%)" }} />
      {/* noise */}
      <div style={{ position:"absolute", inset:0, opacity:.035,
        backgroundImage:"url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        backgroundSize:"180px" }} />

      <div style={{ position:"relative", maxWidth:1280, margin:"0 auto",
        padding:"0 28px 64px", width:"100%" }}>
        {/* Breadcrumb */}
        <div className="fu" style={{ fontFamily:"var(--fmono)", fontSize:11,
          color:"var(--muted)", marginBottom:18, display:"flex", alignItems:"center", gap:8 }}>
          <a href="#" style={{ color:"var(--muted)", textDecoration:"none" }}>Főoldal</a>
          <span>›</span>
          <a href="#" style={{ color:"var(--muted)", textDecoration:"none" }}>Tesztek</a>
          <span>›</span>
          <span style={{ color:"var(--txt2)" }}>Elden Ring: Nightreign</span>
        </div>

        <div style={{ maxWidth:720 }}>
          {/* Badges */}
          <div className="fu" style={{ display:"flex", gap:10, alignItems:"center", marginBottom:18, flexWrap:"wrap" }}>
            <TypeBadge type={article.type} />
            <span style={{ fontFamily:"var(--fmono)", fontSize:11, color:"var(--muted)" }}>{article.genre}</span>
            <span style={{ color:"var(--muted)" }}>·</span>
            {article.platforms.map(p=>(
              <span key={p} style={{ fontFamily:"var(--fmono)", fontSize:9, fontWeight:700,
                padding:"2px 7px", borderRadius:3, background:"var(--s2)",
                border:"1px solid var(--brd2)", color:"var(--txt2)" }}>{p}</span>
            ))}
          </div>

          <h1 className="fu1" style={{ fontFamily:"var(--fhead)", fontWeight:900,
            fontSize:"clamp(46px,6.5vw,84px)", lineHeight:.95,
            letterSpacing:"-.02em", textTransform:"uppercase", color:"var(--txt)",
            marginBottom:16 }}>{article.title}</h1>

          <p className="fu2" style={{ fontFamily:"var(--fbody)", fontSize:19,
            color:"var(--txt2)", lineHeight:1.55, marginBottom:32, maxWidth:600 }}>
            {article.subtitle}
          </p>

          {/* Author + meta */}
          <div className="fu3" style={{ display:"flex", alignItems:"center",
            gap:20, flexWrap:"wrap" }}>
            <div style={{ display:"flex", alignItems:"center", gap:12 }}>
              <Avatar initials={article.author.avatar} size={42} color="var(--grn)" />
              <div>
                <div style={{ fontFamily:"var(--fhead)", fontWeight:800, fontSize:16 }}>{article.author.name}</div>
                <div style={{ fontFamily:"var(--fmono)", fontSize:10, color:"var(--muted)" }}>{article.author.role}</div>
              </div>
            </div>
            <div style={{ width:1, height:36, background:"var(--brd)" }} />
            <div style={{ fontFamily:"var(--fmono)", fontSize:11, color:"var(--muted)", lineHeight:2 }}>
              <div>📅 {article.date}</div>
              <div>⏱ {article.readTime} olvasás · 👁 {(article.views/1000).toFixed(1)}K megtekintés</div>
            </div>
            <div style={{ marginLeft:"auto", display:"flex", gap:8 }}>
              {["🔖 Mentés","📤 Megosztás"].map(l=>(
                <button key={l} className="share-btn" style={{ fontSize:12 }}>{l}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Score Widget ─── */
function ScoreWidget({ article }) {
  const sc = totalScore(article);
  const [animated, setAnimated] = useState(false);
  const ref = useRef(null);

  useEffect(()=>{
    const obs = new IntersectionObserver(([e])=>{ if(e.isIntersecting) setAnimated(true); }, { threshold:.3 });
    if(ref.current) obs.observe(ref.current);
    return ()=>obs.disconnect();
  },[]);

  const r=52, circ=2*Math.PI*r;
  const dash = animated ? (sc/100)*circ : 0;
  const scoreLabels = { graphics:"Grafika", audio:"Hang", gameplay:"Játékmenet", story:"Sztori", value:"Ár/Érték" };

  return (
    <div ref={ref} style={{ background:"var(--s1)", border:`1px solid var(--brd2)`,
      borderRadius:16, padding:"28px", marginBottom:32 }}>
      <div style={{ fontFamily:"var(--fhead)", fontWeight:900, fontSize:13,
        letterSpacing:".12em", color:"var(--muted)", marginBottom:22 }}>SZERKESZTŐI ÉRTÉKELÉS</div>

      <div style={{ display:"flex", gap:28, alignItems:"center", marginBottom:28 }}>
        {/* Ring */}
        <div style={{ position:"relative", flexShrink:0 }}>
          <svg width={130} height={130} style={{ transform:"rotate(-90deg)" }}>
            <circle cx={65} cy={65} r={r} fill="none" stroke="var(--s3)" strokeWidth={9}/>
            <circle cx={65} cy={65} r={r} fill="none" stroke={scoreColor(sc)}
              strokeWidth={9} strokeLinecap="round"
              strokeDasharray={`${dash} ${circ}`}
              style={{ transition:"stroke-dasharray 1.4s cubic-bezier(.2,.8,.3,1)" }}/>
          </svg>
          <div style={{ position:"absolute", inset:0, display:"flex",
            flexDirection:"column", alignItems:"center", justifyContent:"center" }}>
            <span style={{ fontFamily:"var(--fhead)", fontWeight:900,
              fontSize:42, lineHeight:1, color:scoreColor(sc) }}>{sc}</span>
            <span style={{ fontFamily:"var(--fmono)", fontSize:9, color:"var(--muted)", marginTop:2 }}>/ 100</span>
          </div>
        </div>

        {/* Verdict + summary */}
        <div>
          <div style={{ fontFamily:"var(--fmono)", fontSize:9, fontWeight:700,
            letterSpacing:".1em", color:"var(--muted)", marginBottom:8 }}>VERDICT</div>
          <div style={{ fontFamily:"var(--fhead)", fontWeight:900, fontSize:32,
            letterSpacing:"-.01em", color:verdictColor(article.verdict),
            marginBottom:12 }}>{article.verdict}</div>
          <p style={{ fontFamily:"var(--fbody)", fontSize:14, color:"var(--txt2)",
            lineHeight:1.65, maxWidth:340, fontStyle:"italic" }}>
            {article.verdictText}
          </p>
        </div>
      </div>

      {/* Category bars */}
      <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
        {Object.entries(scoreLabels).map(([key, label])=>{
          const val = article.scores[key];
          return (
            <div key={key} style={{ display:"flex", alignItems:"center", gap:12 }}>
              <div style={{ width:100, fontFamily:"var(--fmono)", fontSize:11,
                color:"var(--txt2)", flexShrink:0 }}>{label}</div>
              <div className="score-bar-bg" style={{ flex:1 }}>
                <div className="score-bar-fill" style={{
                  width: animated ? `${val}%` : "0%",
                  background:`linear-gradient(90deg, ${scoreColor(val)}, ${scoreColor(val)}aa)`,
                }} />
              </div>
              <span style={{ fontFamily:"var(--fmono)", fontWeight:700, fontSize:13,
                color:scoreColor(val), width:28, textAlign:"right" }}>{val}</span>
            </div>
          );
        })}
      </div>

      {/* Game info */}
      <div style={{ marginTop:24, paddingTop:20, borderTop:"1px solid var(--brd)",
        display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
        {[
          ["Fejlesztő", article.developer],
          ["Kiadó", article.publisher],
          ["Megjelenés", article.releaseDate],
          ["Tesztelve", article.testedOn],
        ].map(([k,v])=>(
          <div key={k}>
            <div style={{ fontFamily:"var(--fmono)", fontSize:9, color:"var(--muted)",
              letterSpacing:".08em", marginBottom:2 }}>{k.toUpperCase()}</div>
            <div style={{ fontFamily:"var(--fmono)", fontSize:12, color:"var(--txt2)",
              fontWeight:500 }}>{v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Verdict Banner ─── */
function VerdictBanner({ verdict, text }) {
  return (
    <div className={`verdict-banner verdict-${verdict}`}>
      <div style={{ fontFamily:"var(--fhead)", fontWeight:900, fontSize:52,
        lineHeight:1, letterSpacing:"-.01em", color:verdictColor(verdict),
        flexShrink:0 }}>{verdict}</div>
      <div style={{ width:2, height:56, background:verdictColor(verdict)+"44", flexShrink:0 }} />
      <p style={{ fontFamily:"var(--fbody)", fontSize:16, color:"var(--txt)",
        lineHeight:1.65, fontStyle:"italic", margin:0 }}>{text}</p>
    </div>
  );
}

/* ─── Prose renderer ─── */
function Prose({ content, verdict, verdictText }) {
  return (
    <div className="prose">
      {content.map((block, i) => {
        switch(block.type) {
          case "h2": return <h2 key={block.id} id={block.id}>{block.text}</h2>;
          case "h3": return <h3 key={block.id} id={block.id}>{block.text}</h3>;
          case "p":  return <p key={block.id} dangerouslySetInnerHTML={{ __html: block.text }} />;
          case "blockquote": return <blockquote key={block.id}><p>{block.text}</p></blockquote>;
          case "ul": return (
            <ul key={block.id}>
              {block.items.map((item,j)=><li key={j}>{item}</li>)}
            </ul>
          );
          case "img": return (
            <figure key={block.id} style={{ margin:"2em 0" }}>
              <img src={block.src} alt={block.caption} style={{
                width:"100%", borderRadius:10,
                border:"1px solid var(--brd)", display:"block" }} />
              <figcaption className="img-caption">{block.caption}</figcaption>
            </figure>
          );
          case "callout": return (
            <div key={block.id} className="callout">
              <p>{block.text}</p>
            </div>
          );
          default: return null;
        }
        // Insert verdict banner before summary
      }).reduce((acc, el, i) => {
        if (content[i]?.id === "verdict-section") {
          acc.push(<VerdictBanner key="vb" verdict={verdict} text={verdictText} />);
        }
        acc.push(el);
        return acc;
      }, [])}
    </div>
  );
}

/* ─── TOC (sticky) ─── */
function TableOfContents({ activeId }) {
  return (
    <nav style={{ position:"sticky", top:80 }}>
      <div style={{ fontFamily:"var(--fmono)", fontSize:9, fontWeight:700,
        letterSpacing:".12em", color:"var(--muted)", marginBottom:14, paddingLeft:10 }}>
        TARTALOMJEGYZÉK
      </div>
      {TOC.map(item=>(
        <a key={item.id} href={`#${item.id}`} className={`toc-link${activeId===item.id?" active":""}`}
          style={{ paddingLeft: item.depth ? 20 : 10 }}>
          {item.label}
        </a>
      ))}
    </nav>
  );
}

/* ─── UserScore widget ─── */
function UserRating() {
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  return (
    <div style={{ background:"var(--s1)", border:"1px solid var(--brd2)",
      borderRadius:14, padding:"22px", marginTop:24 }}>
      <div style={{ fontFamily:"var(--fhead)", fontWeight:800, fontSize:18,
        marginBottom:6 }}>Értékeld te is!</div>
      <p style={{ fontFamily:"var(--fbody)", fontSize:13, color:"var(--txt2)",
        marginBottom:16 }}>A közösségi értékelés segít másoknak dönteni.</p>
      {!submitted ? (
        <>
          <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:16 }}>
            {[1,2,3,4,5,6,7,8,9,10].map(n=>(
              <button key={n} className={`user-score-btn${selected===n?" sel":""}`}
                onClick={()=>setSelected(n)}>{n}</button>
            ))}
          </div>
          <button onClick={()=>{ if(selected) setSubmitted(true); }} style={{
            background: selected ? "var(--grn)" : "var(--s3)",
            color: selected ? "#000" : "var(--muted)",
            border:"none", borderRadius:8, padding:"10px 20px",
            fontFamily:"var(--fhead)", fontWeight:800, fontSize:15,
            cursor: selected ? "pointer" : "not-allowed",
            transition:"all .2s",
          }}>Küldés {selected ? `(${selected}/10)` : ""}</button>
        </>
      ) : (
        <div style={{ fontFamily:"var(--fhead)", fontWeight:800, fontSize:20,
          color:"var(--grn)" }}>✓ Köszönjük a {selected}/10-es értékelést!</div>
      )}
    </div>
  );
}

/* ─── Comments ─── */
function Comments() {
  const [newComment, setNewComment] = useState("");
  const [replyTo, setReplyTo] = useState(null);
  const [comments, setComments] = useState(COMMENTS);
  const [likedIds, setLikedIds] = useState([]);

  const handleLike = id => setLikedIds(p => p.includes(id) ? p.filter(x=>x!==id) : [...p, id]);

  const handleSubmit = () => {
    if (!newComment.trim()) return;
    const c = { id: Date.now(), user:"Te", avatar:"TE", date:"Most",
      likes:0, text:newComment, replies:[] };
    setComments(p=>[c,...p]);
    setNewComment("");
  };

  return (
    <section style={{ marginTop:48 }}>
      <div style={{ fontFamily:"var(--fhead)", fontWeight:900, fontSize:26,
        letterSpacing:"-.01em", marginBottom:24, display:"flex",
        alignItems:"center", gap:12 }}>
        Kommentek
        <span style={{ fontFamily:"var(--fmono)", fontSize:14,
          color:"var(--muted)", fontWeight:400 }}>({comments.reduce((a,c)=>a+1+c.replies.length,0)})</span>
      </div>

      {/* Write comment */}
      <div style={{ background:"var(--s1)", border:"1px solid var(--brd2)",
        borderRadius:12, padding:"18px", marginBottom:24 }}>
        <div style={{ display:"flex", gap:12, alignItems:"flex-start" }}>
          <Avatar initials="TE" size={36} color="var(--grn)" />
          <div style={{ flex:1 }}>
            <textarea value={newComment} onChange={e=>setNewComment(e.target.value)}
              placeholder="Írd le a véleményed..."
              rows={3} style={{
                width:"100%", background:"var(--bg)",
                border:"1px solid var(--brd2)", borderRadius:8,
                padding:"10px 14px", color:"var(--txt)",
                fontFamily:"var(--fbody)", fontSize:14, lineHeight:1.6,
                transition:"border-color .15s",
              }}
              onFocus={e=>e.target.style.borderColor="var(--grn)"}
              onBlur={e=>e.target.style.borderColor="var(--brd2)"}
            />
            <div style={{ display:"flex", justifyContent:"flex-end", marginTop:10 }}>
              <button onClick={handleSubmit} style={{
                background: newComment.trim() ? "var(--grn)" : "var(--s3)",
                color: newComment.trim() ? "#000" : "var(--muted)",
                border:"none", borderRadius:8, padding:"9px 20px",
                fontFamily:"var(--fhead)", fontWeight:800, fontSize:14,
                cursor: newComment.trim() ? "pointer" : "not-allowed",
                transition:"all .2s",
              }}>Küldés</button>
            </div>
          </div>
        </div>
      </div>

      {/* Comment list */}
      <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
        {comments.map((c,ci)=>(
          <div key={c.id}>
            <div className="comment-card" style={{ animation:`fadeIn .3s ${ci*.07}s ease both` }}>
              <div style={{ display:"flex", gap:12, alignItems:"flex-start" }}>
                <Avatar initials={c.avatar} size={36}
                  color={["var(--grn)","var(--cyn)","var(--pur)","var(--org)"][ci%4]} />
                <div style={{ flex:1 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:8 }}>
                    <span style={{ fontFamily:"var(--fhead)", fontWeight:800, fontSize:15 }}>{c.user}</span>
                    <span style={{ fontFamily:"var(--fmono)", fontSize:10, color:"var(--muted)" }}>{c.date}</span>
                  </div>
                  <p style={{ fontFamily:"var(--fbody)", fontSize:14, color:"var(--txt2)",
                    lineHeight:1.65, margin:0 }}>{c.text}</p>
                  <div style={{ display:"flex", gap:12, marginTop:12, alignItems:"center" }}>
                    <button onClick={()=>handleLike(c.id)} style={{
                      background:"transparent", border:"none", cursor:"pointer",
                      display:"flex", alignItems:"center", gap:5,
                      fontFamily:"var(--fmono)", fontSize:11,
                      color: likedIds.includes(c.id) ? "var(--red)" : "var(--muted)",
                      transition:"color .15s",
                    }}>
                      {likedIds.includes(c.id) ? "❤️" : "🤍"} {c.likes + (likedIds.includes(c.id)?1:0)}
                    </button>
                    <button onClick={()=>setReplyTo(replyTo===c.id?null:c.id)} style={{
                      background:"transparent", border:"none", cursor:"pointer",
                      fontFamily:"var(--fmono)", fontSize:11,
                      color: replyTo===c.id ? "var(--grn)" : "var(--muted)",
                      transition:"color .15s",
                    }}>↩ Válasz</button>
                  </div>
                  {replyTo===c.id && (
                    <div style={{ marginTop:12 }}>
                      <textarea rows={2} placeholder={`Válasz ${c.user}-nek...`}
                        style={{ width:"100%", background:"var(--bg)",
                          border:"1px solid var(--brd2)", borderRadius:8,
                          padding:"9px 13px", color:"var(--txt)",
                          fontFamily:"var(--fbody)", fontSize:13 }}
                        onFocus={e=>e.target.style.borderColor="var(--grn)"}
                        onBlur={e=>e.target.style.borderColor="var(--brd2)"}
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
            {/* Replies */}
            {c.replies.map(r=>(
              <div key={r.id} className="comment-card" style={{ marginTop:8, marginLeft:36 }}>
                <div style={{ display:"flex", gap:12, alignItems:"flex-start" }}>
                  <Avatar initials={r.avatar} size={30} color="var(--pur)" />
                  <div style={{ flex:1 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:6 }}>
                      <span style={{ fontFamily:"var(--fhead)", fontWeight:800, fontSize:13 }}>{r.user}</span>
                      <span style={{ fontFamily:"var(--fmono)", fontSize:9, color:"var(--muted)" }}>{r.date}</span>
                    </div>
                    <p style={{ fontFamily:"var(--fbody)", fontSize:13, color:"var(--txt2)",
                      lineHeight:1.6, margin:0 }}>{r.text}</p>
                    <button onClick={()=>handleLike(r.id)} style={{
                      background:"transparent", border:"none", cursor:"pointer",
                      fontFamily:"var(--fmono)", fontSize:10, marginTop:8,
                      color: likedIds.includes(r.id) ? "var(--red)" : "var(--muted)",
                    }}>
                      {likedIds.includes(r.id) ? "❤️" : "🤍"} {r.likes + (likedIds.includes(r.id)?1:0)}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── Related articles ─── */
function RelatedArticles() {
  const sc = s => s >= 88 ? "var(--grn)" : s >= 74 ? "var(--cyn)" : "var(--org)";
  return (
    <section style={{ marginTop:56 }}>
      <div style={{ fontFamily:"var(--fhead)", fontWeight:900, fontSize:24,
        letterSpacing:"-.01em", marginBottom:20 }}>Kapcsolódó cikkek</div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16 }}>
        {RELATED.map((r,i)=>(
          <div key={i} className="related-card" style={{ animation:`fadeIn .4s ${i*.1}s ease both` }}>
            <div style={{ position:"relative", height:140 }}>
              <img src={r.img} alt={r.title}
                style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }} />
              <div style={{ position:"absolute", inset:0,
                background:"linear-gradient(to top,rgba(8,8,15,.9) 0%,transparent 60%)" }} />
              <div style={{ position:"absolute", top:10, left:10 }}><TypeBadge type={r.type}/></div>
              {r.score && (
                <div style={{ position:"absolute", bottom:10, right:10,
                  fontFamily:"var(--fhead)", fontWeight:900, fontSize:26,
                  color:sc(r.score) }}>{r.score}</div>
              )}
            </div>
            <div style={{ padding:"14px 16px" }}>
              <div style={{ fontFamily:"var(--fhead)", fontWeight:800, fontSize:15,
                lineHeight:1.2, marginBottom:6 }}>{r.title}</div>
              <div style={{ fontFamily:"var(--fmono)", fontSize:10, color:"var(--muted)" }}>{r.date}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── Sidebar sticky ─── */
function ArticleSidebar({ activeId, article }) {
  const [showShare, setShowShare] = useState(false);
  return (
    <aside style={{ width:220, flexShrink:0 }}>
      <TableOfContents activeId={activeId} />

      {/* Share */}
      <div style={{ marginTop:28, padding:"16px",
        background:"var(--s1)", border:"1px solid var(--brd)",
        borderRadius:12 }}>
        <div style={{ fontFamily:"var(--fmono)", fontSize:9, fontWeight:700,
          letterSpacing:".12em", color:"var(--muted)", marginBottom:12 }}>MEGOSZTÁS</div>
        <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
          {[["𝕏 Twitter","var(--txt2)"],["f Facebook","#1877f2"],["🔗 Link másolása","var(--grn)"]].map(([l,c])=>(
            <button key={l} style={{ background:"var(--s2)", border:"1px solid var(--brd2)",
              borderRadius:7, padding:"8px 12px", color:c,
              fontFamily:"var(--fmono)", fontSize:11, textAlign:"left",
              cursor:"pointer", transition:"background .15s" }}
              onMouseEnter={e=>e.currentTarget.style.background="var(--s3)"}
              onMouseLeave={e=>e.currentTarget.style.background="var(--s2)"}
            >{l}</button>
          ))}
        </div>
      </div>

      {/* Tags */}
      <div style={{ marginTop:20 }}>
        <div style={{ fontFamily:"var(--fmono)", fontSize:9, fontWeight:700,
          letterSpacing:".12em", color:"var(--muted)", marginBottom:12 }}>TAGEK</div>
        <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
          {article.tags.map(t=>(
            <span key={t} className="tag-pill">#{t}</span>
          ))}
        </div>
      </div>

      {/* Author card */}
      <div style={{ marginTop:20, background:"var(--s1)",
        border:"1px solid var(--brd)", borderRadius:12, padding:"16px" }}>
        <div style={{ fontFamily:"var(--fmono)", fontSize:9, fontWeight:700,
          letterSpacing:".12em", color:"var(--muted)", marginBottom:12 }}>SZERZŐ</div>
        <div style={{ display:"flex", gap:10, alignItems:"flex-start", marginBottom:10 }}>
          <Avatar initials={article.author.avatar} size={38} color="var(--grn)" />
          <div>
            <div style={{ fontFamily:"var(--fhead)", fontWeight:800, fontSize:15 }}>{article.author.name}</div>
            <div style={{ fontFamily:"var(--fmono)", fontSize:10, color:"var(--muted)" }}>{article.author.role}</div>
          </div>
        </div>
        <p style={{ fontFamily:"var(--fbody)", fontSize:12, color:"var(--txt2)",
          lineHeight:1.6, marginBottom:12 }}>{article.author.bio}</p>
        <div style={{ fontFamily:"var(--fmono)", fontSize:11, color:"var(--muted)",
          marginBottom:10 }}>📄 {article.author.articles} cikk</div>
        <button style={{ width:"100%", background:"rgba(0,240,132,.1)",
          border:"1px solid rgba(0,240,132,.25)", borderRadius:7,
          padding:"8px", color:"var(--grn)",
          fontFamily:"var(--fhead)", fontWeight:800, fontSize:13,
          cursor:"pointer", transition:"all .15s" }}
          onMouseEnter={e=>{ e.currentTarget.style.background="rgba(0,240,132,.18)"; }}
          onMouseLeave={e=>{ e.currentTarget.style.background="rgba(0,240,132,.1)"; }}
        >+ Követés</button>
      </div>
    </aside>
  );
}

/* ─── Floating action bar ─── */
function FloatingBar({ article }) {
  const sc = totalScore(article);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  return (
    <div style={{ position:"fixed", bottom:24, left:"50%",
      transform:"translateX(-50%)", zIndex:90,
      background:"rgba(15,15,26,.94)", backdropFilter:"blur(20px)",
      border:"1px solid var(--brd2)", borderRadius:40,
      padding:"10px 18px", display:"flex", alignItems:"center", gap:12,
      boxShadow:"0 16px 48px rgba(0,0,0,.6)",
      animation:"fadeIn .4s .5s ease both" }}>
      {/* Score pill */}
      <div style={{ display:"flex", alignItems:"center", gap:8,
        paddingRight:12, borderRight:"1px solid var(--brd)" }}>
        <div style={{ fontFamily:"var(--fhead)", fontWeight:900, fontSize:22,
          color:scoreColor(sc) }}>{sc}</div>
        <div style={{ fontFamily:"var(--fmono)", fontSize:9, color:"var(--muted)",
          lineHeight:1.4 }}>PONTOZÁS<br/>/ 100</div>
      </div>
      {/* Actions */}
      {[
        { icon: liked?"❤️":"🤍", label:"Tetszik", action:()=>setLiked(l=>!l), active:liked },
        { icon: saved?"🔖":"🔖", label:"Mentés", action:()=>setSaved(s=>!s), active:saved },
        { icon:"💬", label:"Komment", action:()=>document.querySelector('#comments')?.scrollIntoView({behavior:'smooth'}) },
        { icon:"📤", label:"Megosztás", action:()=>{} },
      ].map(b=>(
        <button key={b.label} onClick={b.action} style={{
          background: b.active ? "rgba(0,240,132,.1)" : "transparent",
          border:"none", borderRadius:20, padding:"6px 12px",
          display:"flex", flexDirection:"column", alignItems:"center", gap:2,
          cursor:"pointer", color: b.active ? "var(--grn)" : "var(--txt2)",
          transition:"all .15s",
          fontFamily:"var(--fmono)", fontSize:9,
        }}
          onMouseEnter={e=>{ if(!b.active) e.currentTarget.style.color="var(--txt)"; }}
          onMouseLeave={e=>{ if(!b.active) e.currentTarget.style.color="var(--txt2)"; }}
        >
          <span style={{ fontSize:18 }}>{b.icon}</span>
          {b.label}
        </button>
      ))}
    </div>
  );
}

/* ─── APP ─── */
export default function GamePulseArticle() {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState("");
  const articleRef = useRef(null);

  // Reading progress
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const scrolled = el.scrollTop;
      const total = el.scrollHeight - el.clientHeight;
      setProgress(total > 0 ? (scrolled / total) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive:true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active TOC item
  useEffect(() => {
    const ids = TOC.map(t=>t.id);
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActiveId(e.target.id); });
    }, { rootMargin:"-20% 0px -70% 0px" });
    ids.forEach(id => { const el = document.getElementById(id); if(el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <G />
      <div style={{ background:"var(--bg)", minHeight:"100vh" }}>
        <Navbar progress={progress} />

        {/* Hero */}
        <div style={{ paddingTop:60 }}>
          <ArticleHero article={ARTICLE} />
        </div>

        {/* Main layout */}
        <div style={{ maxWidth:1240, margin:"0 auto", padding:"40px 24px 100px",
          display:"grid", gridTemplateColumns:"220px 1fr 220px", gap:40 }}>

          {/* Left: TOC + meta */}
          <ArticleSidebar activeId={activeId} article={ARTICLE} />

          {/* Center: content */}
          <main>
            <ScoreWidget article={ARTICLE} />
            <Prose content={ARTICLE.content} verdict={ARTICLE.verdict} verdictText={ARTICLE.verdictText} />

            {/* Tags row */}
            <div style={{ marginTop:36, paddingTop:24, borderTop:"1px solid var(--brd)",
              display:"flex", gap:8, flexWrap:"wrap" }}>
              {ARTICLE.tags.map(t=><span key={t} className="tag-pill">#{t}</span>)}
            </div>

            <UserRating />

            <div id="comments">
              <Comments />
            </div>
          </main>

          {/* Right: sticky stats */}
          <aside style={{ position:"relative" }}>
            <div style={{ position:"sticky", top:80, display:"flex",
              flexDirection:"column", gap:16 }}>

              {/* Mini score card */}
              <div style={{ background:"var(--s1)", border:"1px solid var(--brd2)",
                borderRadius:12, padding:"18px", textAlign:"center" }}>
                <div style={{ fontFamily:"var(--fmono)", fontSize:9,
                  color:"var(--muted)", marginBottom:8, letterSpacing:".1em" }}>ÖSSZPONTSZÁM</div>
                <div style={{ fontFamily:"var(--fhead)", fontWeight:900, fontSize:64,
                  lineHeight:1, color:scoreColor(totalScore(ARTICLE)) }}>{totalScore(ARTICLE)}</div>
                <div style={{ fontFamily:"var(--fhead)", fontWeight:900, fontSize:20,
                  color:verdictColor(ARTICLE.verdict), marginTop:6 }}>{ARTICLE.verdict}</div>
              </div>

              {/* Stats */}
              <div style={{ background:"var(--s1)", border:"1px solid var(--brd)",
                borderRadius:12, padding:"16px" }}>
                {[
                  { icon:"👁", label:"Megtekintés", val:(ARTICLE.views/1000).toFixed(1)+"K" },
                  { icon:"💬", label:"Komment", val:ARTICLE.comments },
                  { icon:"⏱", label:"Olvasási idő", val:ARTICLE.readTime },
                ].map(s=>(
                  <div key={s.label} style={{ display:"flex", justifyContent:"space-between",
                    alignItems:"center", padding:"8px 0",
                    borderBottom:"1px solid var(--brd)", lastChild:{ borderBottom:"none" } }}>
                    <span style={{ fontFamily:"var(--fmono)", fontSize:11,
                      color:"var(--muted)" }}>{s.icon} {s.label}</span>
                    <span style={{ fontFamily:"var(--fmono)", fontWeight:700,
                      fontSize:13, color:"var(--txt2)" }}>{s.val}</span>
                  </div>
                ))}
              </div>

              {/* Platform availability */}
              <div style={{ background:"var(--s1)", border:"1px solid var(--brd)",
                borderRadius:12, padding:"16px" }}>
                <div style={{ fontFamily:"var(--fmono)", fontSize:9, fontWeight:700,
                  letterSpacing:".12em", color:"var(--muted)", marginBottom:12 }}>PLATFORMOK</div>
                {ARTICLE.platforms.map(p=>(
                  <div key={p} style={{ display:"flex", alignItems:"center", gap:8,
                    padding:"6px 0", borderBottom:"1px solid var(--brd)" }}>
                    <span style={{ fontSize:14 }}>{ p==="PC"?"🖥️":p==="PS5"?"🎮":"🟩" }</span>
                    <span style={{ fontFamily:"var(--fmono)", fontSize:12,
                      color:"var(--txt2)" }}>{p}</span>
                    <span style={{ marginLeft:"auto", fontFamily:"var(--fmono)",
                      fontSize:10, color:"var(--grn)" }}>✓</span>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* Related articles - full width */}
        <div style={{ maxWidth:1240, margin:"0 auto", padding:"0 24px 80px" }}>
          <RelatedArticles />
        </div>

        {/* Footer */}
        <footer style={{ borderTop:"1px solid var(--brd)", padding:"28px 28px",
          display:"flex", justifyContent:"space-between", alignItems:"center",
          maxWidth:1240, margin:"0 auto" }}>
          <span style={{ fontFamily:"var(--fmono)", fontSize:11, color:"var(--muted)" }}>
            © 2025 GamePulse · Minden jog fenntartva
          </span>
          <div style={{ display:"flex", gap:20 }}>
            {["Twitter/X","Discord","YouTube","RSS"].map(s=>(
              <a key={s} href="#" style={{ fontFamily:"var(--fmono)", fontSize:11,
                color:"var(--muted)", textDecoration:"none", transition:"color .15s" }}
                onMouseEnter={e=>e.target.style.color="var(--grn)"}
                onMouseLeave={e=>e.target.style.color="var(--muted)"}
              >{s}</a>
            ))}
          </div>
        </footer>
      </div>

      <FloatingBar article={ARTICLE} />
    </>
  );
}
