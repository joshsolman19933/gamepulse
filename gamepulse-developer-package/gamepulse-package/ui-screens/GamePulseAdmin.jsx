import { useState, useRef, useEffect } from "react";

/* ── Fonts & Global CSS ── */
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700;800;900&family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;1,400&family=JetBrains+Mono:wght@400;500;700&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg:       #07070d;
      --panel:    #0e0e18;
      --surface:  #13131f;
      --surface2: #1a1a28;
      --border:   #1f1f32;
      --border2:  #2a2a40;
      --green:    #00e87a;
      --green-d:  #00b85e;
      --orange:   #ff6b35;
      --purple:   #8b5cf6;
      --cyan:     #06c8ec;
      --red:      #f43f5e;
      --yellow:   #f59e0b;
      --text:     #ddddf0;
      --text2:    #9898b8;
      --muted:    #55556e;
      --font-ui:  'IBM Plex Sans', sans-serif;
      --font-head:'Barlow Condensed', sans-serif;
      --font-mono:'JetBrains Mono', monospace;
    }

    body { background: var(--bg); color: var(--text); font-family: var(--font-ui); }

    ::-webkit-scrollbar { width: 5px; height: 5px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: var(--border2); border-radius: 4px; }

    @keyframes fadeIn  { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
    @keyframes slideRight { from { opacity:0; transform:translateX(-12px); } to { opacity:1; transform:translateX(0); } }
    @keyframes pulse   { 0%,100%{opacity:1} 50%{opacity:.4} }
    @keyframes spin    { to { transform: rotate(360deg); } }

    .anim-fade  { animation: fadeIn .3s ease both; }
    .anim-slide { animation: slideRight .25s ease both; }

    input, textarea, select { font-family: var(--font-ui); outline: none; }
    button { font-family: var(--font-ui); cursor: pointer; }
    a { text-decoration: none; }

    .hover-row:hover { background: var(--surface2) !important; }
    .nav-item { transition: background .15s, color .15s; border-radius: 8px; }
    .nav-item:hover { background: var(--surface2); }
    .nav-item.active { background: rgba(0,232,122,.1); }

    .btn { border: none; border-radius: 8px; font-weight: 600; cursor: pointer; transition: opacity .15s, transform .1s; display:inline-flex; align-items:center; gap:6px; }
    .btn:hover { opacity: .88; }
    .btn:active { transform: scale(.97); }
    .btn-primary { background: var(--green); color: #000; }
    .btn-ghost   { background: transparent; color: var(--text2); border: 1px solid var(--border2); }
    .btn-ghost:hover { border-color: var(--border2); background: var(--surface2); color: var(--text); }
    .btn-danger  { background: rgba(244,63,94,.15); color: var(--red); border: 1px solid rgba(244,63,94,.25); }
    .btn-danger:hover { background: rgba(244,63,94,.25); }

    .tag { display:inline-flex; align-items:center; gap:5px; padding:3px 9px; border-radius:5px; font-size:11px; font-weight:600; font-family:var(--font-mono); }

    .editor-toolbar button {
      background: transparent; border: none;
      color: var(--text2); padding: 6px 9px;
      border-radius: 5px; font-size:13px;
      transition: background .12s, color .12s;
    }
    .editor-toolbar button:hover { background: var(--surface2); color: var(--text); }
    .editor-toolbar button.active { background: var(--surface2); color: var(--green); }

    .stat-card { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 20px; }
    .input-field {
      background: var(--surface); border: 1px solid var(--border2);
      border-radius: 8px; padding: 9px 13px;
      color: var(--text); font-size: 14px; width: 100%;
      transition: border-color .15s;
    }
    .input-field:focus { border-color: var(--green); }
    .input-field::placeholder { color: var(--muted); }

    .badge-TEST     { background:rgba(0,232,122,.12); color:var(--green);  border:1px solid rgba(0,232,122,.2); }
    .badge-HÍR      { background:rgba(255,107,53,.12); color:var(--orange); border:1px solid rgba(255,107,53,.2); }
    .badge-GUIDE    { background:rgba(139,92,246,.12); color:var(--purple); border:1px solid rgba(139,92,246,.2); }
    .badge-KRITIKA  { background:rgba(6,200,236,.12); color:var(--cyan);   border:1px solid rgba(6,200,236,.2); }
    .badge-FEATURE  { background:rgba(244,63,94,.12); color:var(--red);    border:1px solid rgba(244,63,94,.2); }
    .badge-PREVIEW  { background:rgba(245,158,11,.12); color:var(--yellow); border:1px solid rgba(245,158,11,.2); }

    .status-published { color: var(--green); }
    .status-draft     { color: var(--yellow); }
    .status-review    { color: var(--cyan); }
    .status-scheduled { color: var(--purple); }

    select option { background: var(--surface); }
  `}</style>
);

/* ── Mock adatok ── */
const ARTICLES = [
  { id: 1, title: "Elden Ring: Nightreign – Teszt", type: "TEST", status: "published", author: "Kovács Péter", date: "2025-03-10", views: 24810, comments: 143, score: 94 },
  { id: 2, title: "GTA VI megjelenési dátuma megerősítve", type: "HÍR", status: "published", author: "Tóth Balázs", date: "2025-03-09", views: 61320, comments: 287, score: null },
  { id: 3, title: "Hollow Knight: Silksong – Teszt", type: "TEST", status: "published", author: "Nagy Anna", date: "2025-03-08", views: 18940, comments: 96, score: 88 },
  { id: 4, title: "Monster Hunter Wilds – Fegyvertípus guide", type: "GUIDE", status: "draft", author: "Szabó Réka", date: "2025-03-07", views: 0, comments: 0, score: null },
  { id: 5, title: "Fallout sorozat 2. évad – Kritika", type: "KRITIKA", status: "review", author: "Kiss Dávid", date: "2025-03-06", views: 0, comments: 0, score: null },
  { id: 6, title: "Civilization VII – Teszt", type: "TEST", status: "published", author: "Kovács Péter", date: "2025-03-05", views: 9440, comments: 52, score: 81 },
  { id: 7, title: "Xbox Game Pass: márciusi újdonságok", type: "HÍR", status: "scheduled", author: "Tóth Balázs", date: "2025-03-11", views: 0, comments: 0, score: null },
  { id: 8, title: "Miért tűntek el a közepes AAA játékok?", type: "FEATURE", status: "draft", author: "Nagy Anna", date: "2025-03-04", views: 0, comments: 0, score: null },
];

const USERS = [
  { id: 1, name: "Kovács Péter", email: "kovacs.peter@gamepulse.hu", role: "Főszerkesztő", avatar: "KP", articles: 48, joined: "2023-01-15", status: "active" },
  { id: 2, name: "Nagy Anna", email: "nagy.anna@gamepulse.hu", role: "Szerkesztő", avatar: "NA", articles: 31, joined: "2023-04-22", status: "active" },
  { id: 3, name: "Tóth Balázs", email: "toth.balazs@gamepulse.hu", role: "Hírszerkesztő", avatar: "TB", articles: 124, joined: "2023-02-10", status: "active" },
  { id: 4, name: "Szabó Réka", email: "szabo.reka@gamepulse.hu", role: "Szerkesztő", avatar: "SR", articles: 19, joined: "2024-01-05", status: "active" },
  { id: 5, name: "Kiss Dávid", email: "kiss.david@gamepulse.hu", role: "Vendégszerző", avatar: "KD", articles: 7, joined: "2024-06-18", status: "inactive" },
];

const STATS = [
  { label: "Összes cikk", value: "342", delta: "+12", deltaPos: true, icon: "📄", color: "var(--green)" },
  { label: "Havi látogató", value: "148K", delta: "+8.4%", deltaPos: true, icon: "👁️", color: "var(--cyan)" },
  { label: "Kommentek", value: "2,841", delta: "+6.1%", deltaPos: true, icon: "💬", color: "var(--purple)" },
  { label: "Átl. pontszám", value: "82.4", delta: "-1.2", deltaPos: false, icon: "⭐", color: "var(--yellow)" },
];

const ACTIVITY = [
  { user: "Tóth Balázs", action: "publikálta", target: "Xbox Game Pass: márciusi újdonságok", time: "5 perce", avatar: "TB", type: "publish" },
  { user: "Kiss Dávid", action: "feltöltötte vázlatát", target: "Fallout sorozat 2. évad – Kritika", time: "32 perce", avatar: "KD", type: "draft" },
  { user: "Szabó Réka", action: "szerkesztette", target: "Monster Hunter Wilds – Fegyvertípus guide", time: "1 órája", avatar: "SR", type: "edit" },
  { user: "Kovács Péter", action: "lezárta a tesztet", target: "Elden Ring: Nightreign", time: "3 órája", avatar: "KP", type: "publish" },
  { user: "Nagy Anna", action: "kommentet moderált", target: "Hollow Knight: Silksong", time: "5 órája", avatar: "NA", type: "moderate" },
];

/* ── helpers ── */
const fmtNum = n => n >= 1000 ? (n / 1000).toFixed(1) + "K" : n.toString();

function Avatar({ initials, size = 32, color = "var(--purple)" }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: size / 3,
      background: color + "22", border: `1px solid ${color}44`,
      color, fontFamily: "var(--font-mono)", fontWeight: 700,
      fontSize: size * .36, display: "flex", alignItems: "center",
      justifyContent: "center", flexShrink: 0,
    }}>{initials}</div>
  );
}

function StatusDot({ status }) {
  const map = { published: "var(--green)", draft: "var(--yellow)", review: "var(--cyan)", scheduled: "var(--purple)", active: "var(--green)", inactive: "var(--muted)" };
  return <span style={{ display: "inline-block", width: 7, height: 7, borderRadius: "50%", background: map[status] || "var(--muted)", animation: status === "published" || status === "active" ? "pulse 2s infinite" : "none" }} />;
}

function TypeBadge({ type }) {
  return <span className={`tag badge-${type}`}>{type}</span>;
}

/* ── Sidebar ── */
const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: "▦" },
  { id: "articles",  label: "Cikkek",    icon: "📄" },
  { id: "editor",    label: "Új cikk",   icon: "✏️" },
  { id: "games",     label: "Játékok",   icon: "🎮" },
  { id: "users",     label: "Felhasználók", icon: "👥" },
  { id: "media",     label: "Médiatár",  icon: "🖼️" },
  { id: "seo",       label: "SEO",       icon: "🔍" },
  { id: "settings",  label: "Beállítások", icon: "⚙️" },
];

function Sidebar({ active, setActive, collapsed, setCollapsed }) {
  return (
    <aside style={{
      width: collapsed ? 60 : 220,
      background: "var(--panel)",
      borderRight: "1px solid var(--border)",
      display: "flex", flexDirection: "column",
      transition: "width .22s ease",
      flexShrink: 0, height: "100vh",
      position: "sticky", top: 0,
      overflow: "hidden",
    }}>
      {/* Logo */}
      <div style={{ padding: "18px 16px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 10, minHeight: 64 }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: "var(--green)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-head)", fontWeight: 900, fontSize: 14, color: "#000", flexShrink: 0 }}>GP</div>
        {!collapsed && (
          <div>
            <div style={{ fontFamily: "var(--font-head)", fontWeight: 900, fontSize: 17, letterSpacing: "-.01em" }}>GAME<span style={{ color: "var(--green)" }}>PULSE</span></div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 9, color: "var(--muted)", letterSpacing: ".08em" }}>ADMIN CMS</div>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "12px 10px", display: "flex", flexDirection: "column", gap: 3, overflowY: "auto" }}>
        {NAV_ITEMS.map(item => (
          <button key={item.id} onClick={() => setActive(item.id)}
            className={`nav-item${active === item.id ? " active" : ""}`}
            style={{
              display: "flex", alignItems: "center", gap: 10,
              padding: collapsed ? "10px" : "10px 12px",
              background: active === item.id ? "rgba(0,232,122,.1)" : "transparent",
              border: "none", width: "100%", textAlign: "left",
              color: active === item.id ? "var(--green)" : "var(--text2)",
              fontWeight: active === item.id ? 600 : 400,
              fontSize: 14, justifyContent: collapsed ? "center" : "flex-start",
              borderLeft: active === item.id ? "2px solid var(--green)" : "2px solid transparent",
              borderRadius: 0,
            }}>
            <span style={{ fontSize: 16, flexShrink: 0 }}>{item.icon}</span>
            {!collapsed && <span>{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* Collapse toggle */}
      <button onClick={() => setCollapsed(c => !c)} style={{
        margin: "10px", padding: "10px",
        background: "var(--surface)", border: "1px solid var(--border)",
        borderRadius: 8, color: "var(--muted)", fontSize: 13, transition: "color .15s",
      }}
        onMouseEnter={e => e.currentTarget.style.color = "var(--text)"}
        onMouseLeave={e => e.currentTarget.style.color = "var(--muted)"}
      >
        {collapsed ? "→" : "← Bezár"}
      </button>
    </aside>
  );
}

/* ── Topbar ── */
function Topbar({ page }) {
  const titles = { dashboard: "Dashboard", articles: "Cikkkezelő", editor: "Cikk szerkesztő", games: "Játékadatbázis", users: "Felhasználók", media: "Médiatár", seo: "SEO Manager", settings: "Beállítások" };
  return (
    <header style={{
      height: 64, borderBottom: "1px solid var(--border)",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 28px", background: "var(--panel)", flexShrink: 0,
    }}>
      <div>
        <h1 style={{ fontFamily: "var(--font-head)", fontWeight: 800, fontSize: 22, letterSpacing: "-.01em" }}>{titles[page]}</h1>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--muted)" }}>GamePulse Admin · {new Date().toLocaleDateString("hu-HU", { year: "numeric", month: "long", day: "numeric" })}</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {/* Notification bell */}
        <button style={{ position: "relative", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 8, padding: "8px 10px", color: "var(--text2)" }}>
          🔔
          <span style={{ position: "absolute", top: 6, right: 6, width: 7, height: 7, background: "var(--red)", borderRadius: "50%", border: "1.5px solid var(--panel)" }} />
        </button>
        {/* Admin avatar */}
        <div style={{ display: "flex", alignItems: "center", gap: 9, padding: "6px 12px", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 10 }}>
          <Avatar initials="KP" size={28} color="var(--green)" />
          <div>
            <div style={{ fontSize: 13, fontWeight: 600 }}>Kovács Péter</div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--muted)" }}>Főszerkesztő</div>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ════════════════════════════════
   DASHBOARD nézet
═══════════════════════════════════ */
function Dashboard({ setPage }) {
  const chartData = [38, 52, 45, 61, 55, 70, 66, 82, 74, 91, 85, 95];
  const months = ["Á","F","M","Á","M","J","J","A","Sz","O","N","D"];
  const maxVal = Math.max(...chartData);

  return (
    <div className="anim-fade" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: 24 }}>

      {/* Stat cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
        {STATS.map((s, i) => (
          <div key={i} className="stat-card" style={{ animation: `fadeIn .35s ${i * .07}s ease both` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
              <span style={{ fontSize: 26 }}>{s.icon}</span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, padding: "3px 8px", borderRadius: 5, background: s.deltaPos ? "rgba(0,232,122,.1)" : "rgba(244,63,94,.1)", color: s.deltaPos ? "var(--green)" : "var(--red)", fontWeight: 700 }}>{s.delta}</span>
            </div>
            <div style={{ fontFamily: "var(--font-head)", fontWeight: 900, fontSize: 32, color: s.color, lineHeight: 1 }}>{s.value}</div>
            <div style={{ fontSize: 13, color: "var(--text2)", marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 20 }}>

        {/* Traffic chart */}
        <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "22px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div>
              <div style={{ fontFamily: "var(--font-head)", fontWeight: 800, fontSize: 18 }}>Havi látogatók</div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--muted)" }}>2025-ös év</div>
            </div>
            <select className="input-field" style={{ width: "auto", fontSize: 12, padding: "5px 10px" }}>
              <option>2025</option><option>2024</option>
            </select>
          </div>
          {/* Bar chart */}
          <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 120 }}>
            {chartData.map((v, i) => (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, height: "100%", justifyContent: "flex-end" }}>
                <div style={{
                  width: "100%", borderRadius: "4px 4px 0 0",
                  height: `${(v / maxVal) * 100}%`,
                  background: i === 11 ? "var(--green)" : "var(--surface2)",
                  border: "1px solid var(--border2)",
                  transition: "background .2s",
                  cursor: "pointer",
                  minHeight: 4,
                }}
                  onMouseEnter={e => { if (i !== 11) e.currentTarget.style.background = "var(--border2)"; }}
                  onMouseLeave={e => { if (i !== 11) e.currentTarget.style.background = "var(--surface2)"; }}
                />
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 9, color: "var(--muted)" }}>{months[i]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Activity feed */}
        <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "22px" }}>
          <div style={{ fontFamily: "var(--font-head)", fontWeight: 800, fontSize: 18, marginBottom: 18 }}>Legutóbbi aktivitás</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {ACTIVITY.map((a, i) => (
              <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <Avatar initials={a.avatar} size={30} color={a.type === "publish" ? "var(--green)" : a.type === "draft" ? "var(--yellow)" : "var(--purple)"} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, lineHeight: 1.45 }}>
                    <span style={{ fontWeight: 600 }}>{a.user}</span>
                    <span style={{ color: "var(--text2)" }}> {a.action}: </span>
                    <span style={{ color: "var(--cyan)", fontSize: 11 }}>{a.target}</span>
                  </div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--muted)", marginTop: 2 }}>{a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "22px" }}>
        <div style={{ fontFamily: "var(--font-head)", fontWeight: 800, fontSize: 18, marginBottom: 16 }}>Gyors műveletek</div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {[
            { label: "Új cikk írása", icon: "✏️", color: "var(--green)", page: "editor" },
            { label: "Cikkek kezelése", icon: "📄", color: "var(--cyan)", page: "articles" },
            { label: "Játék hozzáadása", icon: "🎮", color: "var(--purple)", page: "games" },
            { label: "Médiatár", icon: "🖼️", color: "var(--orange)", page: "media" },
            { label: "SEO ellenőrzés", icon: "🔍", color: "var(--yellow)", page: "seo" },
          ].map(a => (
            <button key={a.label} onClick={() => setPage(a.page)} className="btn btn-ghost"
              style={{ padding: "12px 18px", fontSize: 14, borderRadius: 10, gap: 8 }}
              onMouseEnter={e => e.currentTarget.style.borderColor = a.color}
              onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border2)"}
            >
              <span>{a.icon}</span> {a.label}
            </button>
          ))}
        </div>
      </div>

      {/* Recent articles table */}
      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden" }}>
        <div style={{ padding: "18px 22px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontFamily: "var(--font-head)", fontWeight: 800, fontSize: 18 }}>Legújabb cikkek</div>
          <button onClick={() => setPage("articles")} className="btn btn-ghost" style={{ fontSize: 12, padding: "6px 12px" }}>Összes megtekintése →</button>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "var(--surface2)" }}>
              {["Cím", "Típus", "Státusz", "Szerző", "Megtekintések"].map(h => (
                <th key={h} style={{ padding: "10px 18px", textAlign: "left", fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--muted)", fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ARTICLES.slice(0, 5).map((a, i) => (
              <tr key={a.id} className="hover-row" style={{ borderTop: "1px solid var(--border)", cursor: "pointer", transition: "background .12s" }}>
                <td style={{ padding: "12px 18px", fontSize: 13, fontWeight: 500, maxWidth: 260 }}>
                  <div style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{a.title}</div>
                </td>
                <td style={{ padding: "12px 18px" }}><TypeBadge type={a.type} /></td>
                <td style={{ padding: "12px 18px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, fontFamily: "var(--font-mono)", fontSize: 11 }}>
                    <StatusDot status={a.status} />
                    <span className={`status-${a.status}`}>{a.status}</span>
                  </div>
                </td>
                <td style={{ padding: "12px 18px", fontSize: 13, color: "var(--text2)" }}>{a.author}</td>
                <td style={{ padding: "12px 18px", fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--text2)" }}>{fmtNum(a.views)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ════════════════════════════════
   ARTICLES nézet
═══════════════════════════════════ */
function ArticlesView({ setPage, setEditArticle }) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState([]);

  const types = ["all", "TEST", "HÍR", "GUIDE", "KRITIKA", "FEATURE", "PREVIEW"];
  const filtered = ARTICLES.filter(a =>
    (filter === "all" || a.type === filter) &&
    a.title.toLowerCase().includes(search.toLowerCase())
  );

  const toggleSelect = id => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);

  return (
    <div className="anim-fade" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Toolbar */}
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
        <input className="input-field" placeholder="🔍 Keresés cikkekben..." value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ width: 280 }} />
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {types.map(t => (
            <button key={t} onClick={() => setFilter(t)}
              style={{
                padding: "7px 14px", borderRadius: 8, border: "1px solid",
                fontSize: 12, fontWeight: 600, cursor: "pointer",
                borderColor: filter === t ? "var(--green)" : "var(--border2)",
                background: filter === t ? "rgba(0,232,122,.1)" : "var(--surface)",
                color: filter === t ? "var(--green)" : "var(--text2)",
                fontFamily: "var(--font-mono)",
              }}>{t === "all" ? "Összes" : t}</button>
          ))}
        </div>
        <button onClick={() => setPage("editor")} className="btn btn-primary" style={{ marginLeft: "auto", padding: "9px 18px", fontSize: 14 }}>
          ✏️ Új cikk
        </button>
      </div>

      {/* Bulk action bar */}
      {selected.length > 0 && (
        <div style={{ background: "rgba(0,232,122,.08)", border: "1px solid rgba(0,232,122,.2)", borderRadius: 10, padding: "10px 18px", display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--green)" }}>{selected.length} kijelölve</span>
          <button className="btn btn-ghost" style={{ fontSize: 12, padding: "5px 12px" }}>Publikálás</button>
          <button className="btn btn-ghost" style={{ fontSize: 12, padding: "5px 12px" }}>Vázlatba</button>
          <button className="btn btn-danger" style={{ fontSize: 12, padding: "5px 12px" }}>Törlés</button>
          <button onClick={() => setSelected([])} style={{ marginLeft: "auto", background: "transparent", border: "none", color: "var(--muted)", fontSize: 12 }}>✕ Mégse</button>
        </div>
      )}

      {/* Table */}
      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "var(--surface2)" }}>
              <th style={{ padding: "10px 16px", width: 36 }}>
                <input type="checkbox" onChange={e => setSelected(e.target.checked ? filtered.map(a => a.id) : [])} />
              </th>
              {["Cím & Szerző", "Típus", "Státusz", "Dátum", "Nézetek", "Kommentek", "Score", ""].map(h => (
                <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--muted)", fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((a, i) => (
              <tr key={a.id} className="hover-row"
                style={{ borderTop: "1px solid var(--border)", cursor: "pointer", background: selected.includes(a.id) ? "rgba(0,232,122,.04)" : "transparent", transition: "background .12s", animation: `fadeIn .3s ${i * .04}s ease both` }}>
                <td style={{ padding: "13px 16px" }}>
                  <input type="checkbox" checked={selected.includes(a.id)} onChange={() => toggleSelect(a.id)} onClick={e => e.stopPropagation()} />
                </td>
                <td style={{ padding: "13px 14px", maxWidth: 280 }}>
                  <div style={{ fontWeight: 600, fontSize: 13, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", marginBottom: 3 }}>{a.title}</div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--muted)" }}>{a.author}</div>
                </td>
                <td style={{ padding: "13px 14px" }}><TypeBadge type={a.type} /></td>
                <td style={{ padding: "13px 14px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, fontFamily: "var(--font-mono)", fontSize: 11 }}>
                    <StatusDot status={a.status} />
                    <span className={`status-${a.status}`}>{a.status}</span>
                  </div>
                </td>
                <td style={{ padding: "13px 14px", fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--text2)" }}>{a.date}</td>
                <td style={{ padding: "13px 14px", fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--text2)" }}>{fmtNum(a.views)}</td>
                <td style={{ padding: "13px 14px", fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--text2)" }}>{a.comments}</td>
                <td style={{ padding: "13px 14px" }}>
                  {a.score ? (
                    <span style={{ fontFamily: "var(--font-mono)", fontWeight: 700, fontSize: 14, color: a.score >= 85 ? "var(--green)" : a.score >= 70 ? "var(--cyan)" : "var(--orange)" }}>{a.score}</span>
                  ) : <span style={{ color: "var(--muted)", fontSize: 12 }}>—</span>}
                </td>
                <td style={{ padding: "13px 14px" }}>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button onClick={() => { setEditArticle(a); setPage("editor"); }} className="btn btn-ghost" style={{ fontSize: 11, padding: "5px 10px" }}>Szerkeszt</button>
                    <button className="btn btn-danger" style={{ fontSize: 11, padding: "5px 10px" }}>Töröl</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div style={{ padding: "48px", textAlign: "center", color: "var(--muted)", fontFamily: "var(--font-mono)", fontSize: 13 }}>
            Nincs találat a keresésre.
          </div>
        )}
        <div style={{ padding: "12px 18px", borderTop: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--muted)" }}>{filtered.length} cikk találat</span>
          <div style={{ display: "flex", gap: 6 }}>
            {[1, 2, 3].map(p => (
              <button key={p} style={{ width: 30, height: 30, borderRadius: 6, border: "1px solid", borderColor: p === 1 ? "var(--green)" : "var(--border2)", background: p === 1 ? "rgba(0,232,122,.1)" : "transparent", color: p === 1 ? "var(--green)" : "var(--text2)", fontSize: 12, fontFamily: "var(--font-mono)" }}>{p}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════════
   EDITOR nézet
═══════════════════════════════════ */
function EditorView({ article }) {
  const [title, setTitle] = useState(article?.title || "");
  const [type, setType] = useState(article?.type || "TEST");
  const [status, setStatus] = useState(article?.status || "draft");
  const [content, setContent] = useState("Kezdj el írni...\n\nA szerkesztő támogatja a markdown formázást.");
  const [scores, setScores] = useState({ graphics: 85, audio: 80, gameplay: 92, story: 88, value: 78 });
  const [seoTitle, setSeoTitle] = useState("");
  const [seoDesc, setSeoDesc] = useState("");
  const [saved, setSaved] = useState(false);
  const [tab, setTab] = useState("content"); // content | scores | seo | settings
  const [bold, setBold] = useState(false);
  const [italic, setItalic] = useState(false);

  const totalScore = Math.round(Object.values(scores).reduce((a, b) => a + b, 0) / Object.keys(scores).length);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const scoreLabels = { graphics: "Grafika", audio: "Hang", gameplay: "Játékmenet", story: "Sztori", value: "Ár/Érték" };
  const scoreColor = s => s >= 85 ? "var(--green)" : s >= 70 ? "var(--cyan)" : s >= 55 ? "var(--orange)" : "var(--red)";

  return (
    <div className="anim-fade" style={{ display: "flex", height: "calc(100vh - 64px)", overflow: "hidden" }}>

      {/* Fő szerkesztő */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>

        {/* Editor topbar */}
        <div style={{ padding: "14px 24px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 12, background: "var(--panel)", flexShrink: 0 }}>
          <select value={type} onChange={e => setType(e.target.value)} className="input-field" style={{ width: 120, fontSize: 12 }}>
            {["TEST","HÍR","GUIDE","KRITIKA","FEATURE","PREVIEW"].map(t => <option key={t}>{t}</option>)}
          </select>
          <select value={status} onChange={e => setStatus(e.target.value)} className="input-field" style={{ width: 140, fontSize: 12 }}>
            <option value="draft">📝 Vázlat</option>
            <option value="review">👁️ Áttekintésre</option>
            <option value="scheduled">🕒 Ütemezett</option>
            <option value="published">✅ Publikált</option>
          </select>
          <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
            <button className="btn btn-ghost" style={{ fontSize: 13, padding: "8px 16px" }}>Előnézet →</button>
            <button onClick={handleSave} className="btn btn-primary" style={{ fontSize: 13, padding: "8px 18px" }}>
              {saved ? "✓ Mentve!" : "💾 Mentés"}
            </button>
          </div>
        </div>

        {/* Tab switcher */}
        <div style={{ display: "flex", gap: 0, borderBottom: "1px solid var(--border)", background: "var(--panel)", flexShrink: 0 }}>
          {[
            { id: "content", label: "✏️ Tartalom" },
            { id: "scores", label: "⭐ Pontszámok" },
            { id: "seo", label: "🔍 SEO" },
            { id: "settings", label: "⚙️ Beállítások" },
          ].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              padding: "11px 20px", background: "transparent", border: "none",
              borderBottom: tab === t.id ? "2px solid var(--green)" : "2px solid transparent",
              color: tab === t.id ? "var(--green)" : "var(--text2)",
              fontWeight: tab === t.id ? 600 : 400, fontSize: 13, cursor: "pointer",
              transition: "color .15s",
            }}>{t.label}</button>
          ))}
        </div>

        {/* Tartalom szerkesztő */}
        {tab === "content" && (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
            {/* Cím */}
            <div style={{ padding: "24px 28px 0", flexShrink: 0 }}>
              <input value={title} onChange={e => setTitle(e.target.value)}
                placeholder="Cikk címe..."
                style={{
                  width: "100%", background: "transparent", border: "none",
                  fontFamily: "var(--font-head)", fontWeight: 900, fontSize: 34,
                  color: "var(--text)", letterSpacing: "-.02em",
                  borderBottom: "1px solid var(--border2)", paddingBottom: 16,
                }} />
            </div>
            {/* Toolbar */}
            <div className="editor-toolbar" style={{ padding: "10px 24px", borderBottom: "1px solid var(--border)", display: "flex", gap: 2, alignItems: "center", flexShrink: 0, flexWrap: "wrap" }}>
              {[
                { label: "B", title: "Félkövér", key: "bold" },
                { label: "I", title: "Dőlt", key: "italic" },
                { label: "H1", title: "Főcím" },
                { label: "H2", title: "Alcím" },
                { label: "—", title: "Elválasztó" },
              ].map(tool => (
                <button key={tool.label} title={tool.title}
                  className={tool.key === "bold" && bold ? "active" : tool.key === "italic" && italic ? "active" : ""}
                  onClick={() => { if (tool.key === "bold") setBold(b => !b); if (tool.key === "italic") setItalic(i => !i); }}
                  style={{ fontWeight: tool.label === "B" ? 700 : 400, fontStyle: tool.label === "I" ? "italic" : "normal", fontFamily: tool.label === "B" || tool.label === "I" ? "serif" : "var(--font-mono)", minWidth: 32 }}>
                  {tool.label}
                </button>
              ))}
              <div style={{ width: 1, height: 20, background: "var(--border)", margin: "0 4px" }} />
              {["🔗 Link", "📷 Kép", "📋 Lista", "💬 Idézet", "📊 Táblázat"].map(t => (
                <button key={t} style={{ fontSize: 12 }}>{t}</button>
              ))}
              <div style={{ width: 1, height: 20, background: "var(--border)", margin: "0 4px" }} />
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--muted)", marginLeft: 4 }}>
                {content.split(" ").filter(Boolean).length} szó · {content.length} karakter
              </span>
            </div>
            {/* Textarea */}
            <textarea value={content} onChange={e => setContent(e.target.value)}
              style={{
                flex: 1, background: "transparent", border: "none",
                padding: "24px 28px", resize: "none",
                fontFamily: "var(--font-ui)", fontSize: 15, lineHeight: 1.75,
                color: "var(--text)", overflowY: "auto",
                fontWeight: bold ? 700 : 400, fontStyle: italic ? "italic" : "normal",
              }} />
          </div>
        )}

        {/* Pontszámok tab */}
        {tab === "scores" && (
          <div style={{ flex: 1, overflowY: "auto", padding: "28px" }}>
            <div style={{ maxWidth: 560, display: "flex", flexDirection: "column", gap: 20 }}>
              {/* Total score */}
              <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 14, padding: "24px", display: "flex", alignItems: "center", gap: 24 }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: "var(--font-head)", fontWeight: 900, fontSize: 72, lineHeight: 1, color: scoreColor(totalScore) }}>{totalScore}</div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--muted)", letterSpacing: ".08em" }}>ÖSSZESÍTETT</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: "var(--font-head)", fontWeight: 800, fontSize: 18, marginBottom: 8 }}>Szerkesztői pontszám</div>
                  <div style={{ fontFamily: "var(--font-ui)", fontSize: 13, color: "var(--text2)", lineHeight: 1.5 }}>Az összes kategória átlaga alapján számolt végső értékelés. Ez jelenik meg a cikk tetején és a kártyán.</div>
                  <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
                    {[{ l: "KÖTELEZŐ", min: 85, c: "var(--green)" }, { l: "AJÁNLOTT", min: 70, c: "var(--cyan)" }, { l: "MEGFONTOLHATÓ", min: 55, c: "var(--orange)" }, { l: "KERÜLD", min: 0, c: "var(--red)" }].map(v => (
                      <span key={v.l} style={{ fontFamily: "var(--font-mono)", fontSize: 9, padding: "3px 7px", borderRadius: 4, background: totalScore >= v.min ? v.c + "22" : "transparent", border: `1px solid ${totalScore >= v.min && (totalScore < (v.min === 85 ? 101 : v.min + 15) || v.min === 0) ? v.c : "var(--border)"}`, color: totalScore >= v.min && (totalScore < (v.min === 85 ? 101 : v.min + 15) || v.min === 0) ? v.c : "var(--muted)" }}>{v.l}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Category sliders */}
              {Object.entries(scoreLabels).map(([key, label]) => (
                <div key={key} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "18px 20px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                    <span style={{ fontSize: 14, fontWeight: 600 }}>{label}</span>
                    <span style={{ fontFamily: "var(--font-mono)", fontWeight: 700, fontSize: 22, color: scoreColor(scores[key]) }}>{scores[key]}</span>
                  </div>
                  <input type="range" min={0} max={100} value={scores[key]}
                    onChange={e => setScores(s => ({ ...s, [key]: +e.target.value }))}
                    style={{ width: "100%", accentColor: scoreColor(scores[key]) }} />
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--muted)" }}>0</span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--muted)" }}>100</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SEO tab */}
        {tab === "seo" && (
          <div style={{ flex: 1, overflowY: "auto", padding: "28px" }}>
            <div style={{ maxWidth: 640, display: "flex", flexDirection: "column", gap: 18 }}>
              <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "20px" }}>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>SEO Cím <span style={{ color: "var(--muted)", fontWeight: 400 }}>({seoTitle.length}/60 karakter)</span></div>
                <input className="input-field" value={seoTitle} onChange={e => setSeoTitle(e.target.value)} placeholder={title || "SEO cím..."} />
                <div style={{ marginTop: 6, height: 4, borderRadius: 2, background: "var(--border)", overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${Math.min(100, (seoTitle.length / 60) * 100)}%`, background: seoTitle.length > 60 ? "var(--red)" : seoTitle.length > 40 ? "var(--green)" : "var(--orange)", transition: "width .2s, background .2s" }} />
                </div>
              </div>
              <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "20px" }}>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Meta leírás <span style={{ color: "var(--muted)", fontWeight: 400 }}>({seoDesc.length}/160 karakter)</span></div>
                <textarea className="input-field" value={seoDesc} onChange={e => setSeoDesc(e.target.value)} placeholder="Rövid leírás a keresőknek..." rows={3} style={{ resize: "vertical" }} />
              </div>
              {/* Google preview */}
              <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "20px" }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)", marginBottom: 14, fontFamily: "var(--font-mono)", letterSpacing: ".06em" }}>GOOGLE ELŐNÉZET</div>
                <div style={{ background: "#fff", borderRadius: 8, padding: "16px 18px" }}>
                  <div style={{ fontFamily: "Arial", fontSize: 12, color: "#202124", marginBottom: 2 }}>gamepulse.hu › tesztek › {title.toLowerCase().replace(/\s+/g, "-").slice(0, 30) || "cikk-slug"}</div>
                  <div style={{ fontFamily: "Arial", fontSize: 18, color: "#1a0dab", marginBottom: 4, fontWeight: 400 }}>{seoTitle || title || "Cikk SEO Cím"}</div>
                  <div style={{ fontFamily: "Arial", fontSize: 13, color: "#4d5156", lineHeight: 1.4 }}>{seoDesc || "Meta leírás megjelenik itt a Google keresési eredmények között..."}</div>
                </div>
              </div>
              <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "20px", display: "flex", flexDirection: "column", gap: 12 }}>
                <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 4 }}>SEO Ellenőrzőlista</div>
                {[
                  { label: "Cím tartalmaz kulcsszót", ok: seoTitle.length > 0 },
                  { label: "Cím optimális hosszú (40–60 kar.)", ok: seoTitle.length >= 40 && seoTitle.length <= 60 },
                  { label: "Meta leírás megadva", ok: seoDesc.length > 0 },
                  { label: "Meta leírás optimális (120–160 kar.)", ok: seoDesc.length >= 120 && seoDesc.length <= 160 },
                  { label: "Cikkcím megadva", ok: title.length > 5 },
                ].map(item => (
                  <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13 }}>
                    <span style={{ color: item.ok ? "var(--green)" : "var(--muted)", fontSize: 16 }}>{item.ok ? "✓" : "○"}</span>
                    <span style={{ color: item.ok ? "var(--text)" : "var(--text2)" }}>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Settings tab */}
        {tab === "settings" && (
          <div style={{ flex: 1, overflowY: "auto", padding: "28px" }}>
            <div style={{ maxWidth: 560, display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { label: "URL slug", placeholder: "elden-ring-nightreign-teszt", mono: true },
                { label: "Szerző", placeholder: "Kovács Péter" },
                { label: "Kategória", placeholder: "Action RPG" },
                { label: "Kapcsolódó játék", placeholder: "Elden Ring: Nightreign" },
                { label: "Platformok", placeholder: "PC, PS5, Xbox Series X" },
                { label: "Megjelenés dátuma", placeholder: "2025-03-10", type: "date" },
              ].map(f => (
                <div key={f.label} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 10, padding: "16px 18px" }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "var(--text2)", marginBottom: 8 }}>{f.label}</div>
                  <input className="input-field" type={f.type || "text"} placeholder={f.placeholder}
                    style={{ fontFamily: f.mono ? "var(--font-mono)" : "var(--font-ui)", fontSize: 13 }} />
                </div>
              ))}
              <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 10, padding: "16px 18px" }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: "var(--text2)", marginBottom: 10 }}>Borítókép</div>
                <div style={{ border: "2px dashed var(--border2)", borderRadius: 8, padding: "32px", textAlign: "center", cursor: "pointer", color: "var(--muted)", fontSize: 13 }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "var(--green)"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border2)"}
                >
                  🖼️ Húzd ide a képet, vagy <span style={{ color: "var(--green)" }}>böngészd</span> a médiatárból
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Jobb oldalsáv */}
      <div style={{ width: 260, borderLeft: "1px solid var(--border)", background: "var(--panel)", display: "flex", flexDirection: "column", gap: 0, overflowY: "auto", flexShrink: 0 }}>
        <div style={{ padding: "18px 18px 12px", borderBottom: "1px solid var(--border)" }}>
          <div style={{ fontFamily: "var(--font-head)", fontWeight: 800, fontSize: 15, marginBottom: 14 }}>Publikálás</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <button className="btn btn-primary" style={{ width: "100%", justifyContent: "center", padding: "11px", fontSize: 14 }}>✅ Publikálás most</button>
            <button onClick={handleSave} className="btn btn-ghost" style={{ width: "100%", justifyContent: "center", padding: "10px", fontSize: 13 }}>💾 Mentés vázlatként</button>
            <button className="btn btn-ghost" style={{ width: "100%", justifyContent: "center", padding: "10px", fontSize: 13 }}>👁️ Előnézet</button>
          </div>
        </div>
        <div style={{ padding: "16px 18px", borderBottom: "1px solid var(--border)" }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)", letterSpacing: ".08em", marginBottom: 10, fontFamily: "var(--font-mono)" }}>CIKK INFO</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {[
              { label: "Típus", value: <TypeBadge type={type} /> },
              { label: "Státusz", value: <span className={`status-${status}`} style={{ fontFamily: "var(--font-mono)", fontSize: 11 }}>{status}</span> },
              { label: "Szavak", value: content.split(" ").filter(Boolean).length },
              { label: "Olvasási idő", value: `~${Math.max(1, Math.round(content.split(" ").length / 200))} perc` },
            ].map(row => (
              <div key={row.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12 }}>
                <span style={{ color: "var(--text2)" }}>{row.label}</span>
                <span>{row.value}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ padding: "16px 18px", borderBottom: "1px solid var(--border)" }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)", letterSpacing: ".08em", marginBottom: 10, fontFamily: "var(--font-mono)" }}>TAGEK</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 10 }}>
            {["action-rpg", "fromsoft", "souls"].map(t => (
              <span key={t} style={{ background: "var(--surface2)", border: "1px solid var(--border2)", borderRadius: 5, padding: "3px 8px", fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text2)", cursor: "pointer" }}>#{t} ×</span>
            ))}
          </div>
          <input className="input-field" placeholder="+ Tag hozzáadása" style={{ fontSize: 12 }} />
        </div>
        {type === "TEST" && (
          <div style={{ padding: "16px 18px" }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)", letterSpacing: ".08em", marginBottom: 10, fontFamily: "var(--font-mono)" }}>ÖSSZESÍTETT SCORE</div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "var(--font-head)", fontWeight: 900, fontSize: 56, lineHeight: 1, color: scoreColor(totalScore) }}>{totalScore}</div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--muted)", marginTop: 4 }}>/ 100</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ════════════════════════════════
   USERS nézet
═══════════════════════════════════ */
function UsersView() {
  const avatarColors = ["var(--green)", "var(--purple)", "var(--cyan)", "var(--orange)", "var(--red)"];
  return (
    <div className="anim-fade" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <input className="input-field" placeholder="🔍 Felhasználó keresése..." style={{ width: 280 }} />
        <button className="btn btn-primary" style={{ padding: "9px 18px", fontSize: 14 }}>+ Meghívó küldése</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
        {USERS.map((u, i) => (
          <div key={u.id} className="stat-card card-hover" style={{ display: "flex", gap: 14, alignItems: "flex-start", cursor: "pointer", animation: `fadeIn .35s ${i * .07}s ease both` }}>
            <Avatar initials={u.avatar} size={44} color={avatarColors[i % avatarColors.length]} />
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 15 }}>{u.name}</div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--muted)" }}>{u.email}</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <StatusDot status={u.status} />
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: u.status === "active" ? "var(--green)" : "var(--muted)" }}>{u.status}</span>
                </div>
              </div>
              <div style={{ marginTop: 10, display: "flex", gap: 10 }}>
                <span style={{ background: "var(--surface2)", border: "1px solid var(--border2)", borderRadius: 5, padding: "3px 8px", fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text2)" }}>{u.role}</span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--muted)" }}>📄 {u.articles} cikk</span>
              </div>
              <div style={{ marginTop: 8, fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--muted)" }}>Csatlakozott: {u.joined}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ════════════════════════════════
   MEDIA nézet
═══════════════════════════════════ */
const MEDIA_IMGS = [
  "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=300&q=60",
  "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=300&q=60",
  "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=300&q=60",
  "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=300&q=60",
  "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=300&q=60",
  "https://images.unsplash.com/photo-1614294149010-950b698f72c0?w=300&q=60",
  "https://images.unsplash.com/photo-1614294149010-950b698f72c0?w=300&q=60",
  "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?w=300&q=60",
];

function MediaView() {
  const [selected, setSelected] = useState(null);
  return (
    <div className="anim-fade" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <input className="input-field" placeholder="🔍 Keresés képek között..." style={{ width: 280 }} />
        <select className="input-field" style={{ width: 160, fontSize: 12 }}>
          <option>Összes fájltípus</option><option>Képek</option><option>Videók</option>
        </select>
        <div style={{ marginLeft: "auto" }}>
          <button className="btn btn-primary" style={{ padding: "9px 18px", fontSize: 14 }}>📤 Feltöltés</button>
        </div>
      </div>
      {/* Drop zone */}
      <div style={{ border: "2px dashed var(--border2)", borderRadius: 12, padding: "28px", textAlign: "center", cursor: "pointer", color: "var(--muted)", transition: "border-color .15s, background .15s" }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--green)"; e.currentTarget.style.background = "rgba(0,232,122,.04)"; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border2)"; e.currentTarget.style.background = "transparent"; }}
      >
        <div style={{ fontSize: 28, marginBottom: 8 }}>🖼️</div>
        <div style={{ fontSize: 14, fontWeight: 500 }}>Húzd ide a fájlokat a feltöltéshez</div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, marginTop: 4 }}>PNG, JPG, WebP · max. 5MB / fájl</div>
      </div>
      {/* Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 12 }}>
        {MEDIA_IMGS.map((src, i) => (
          <div key={i} onClick={() => setSelected(i)} style={{
            borderRadius: 10, overflow: "hidden", cursor: "pointer",
            border: selected === i ? "2px solid var(--green)" : "2px solid transparent",
            transition: "border-color .15s, transform .15s",
            animation: `fadeIn .3s ${i * .04}s ease both`,
            position: "relative",
          }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.03)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
          >
            <img src={src} alt="" style={{ width: "100%", aspectRatio: "16/9", objectFit: "cover", display: "block" }} />
            {selected === i && (
              <div style={{ position: "absolute", top: 6, right: 6, background: "var(--green)", borderRadius: "50%", width: 20, height: 20, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "#000", fontWeight: 700 }}>✓</div>
            )}
            <div style={{ padding: "6px 8px", background: "var(--surface)", fontFamily: "var(--font-mono)", fontSize: 9, color: "var(--muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              cover-{i + 1}.jpg
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ════════════════════════════════
   PLACEHOLDER nézetek
═══════════════════════════════════ */
function PlaceholderView({ page }) {
  const icons = { games: "🎮", seo: "🔍", settings: "⚙️" };
  const labels = { games: "Játékadatbázis", seo: "SEO Manager", settings: "Beállítások" };
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, color: "var(--muted)", padding: "60px" }}>
      <div style={{ fontSize: 56 }}>{icons[page]}</div>
      <div style={{ fontFamily: "var(--font-head)", fontWeight: 800, fontSize: 28, color: "var(--text2)" }}>{labels[page]}</div>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--muted)", textAlign: "center", maxWidth: 360, lineHeight: 1.6 }}>
        Ez a szekció a következő fejlesztési fázisban készül el. A funkció a terv szerint elérhető lesz az MVP után.
      </div>
    </div>
  );
}

/* ════════════════════════════════
   APP ROOT
═══════════════════════════════════ */
export default function GamePulseAdmin() {
  const [page, setPage] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [editArticle, setEditArticle] = useState(null);

  const renderPage = () => {
    switch (page) {
      case "dashboard": return <Dashboard setPage={setPage} />;
      case "articles":  return <ArticlesView setPage={setPage} setEditArticle={setEditArticle} />;
      case "editor":    return <EditorView article={editArticle} />;
      case "users":     return <UsersView />;
      case "media":     return <MediaView />;
      default:          return <PlaceholderView page={page} />;
    }
  };

  return (
    <>
      <GlobalStyles />
      <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg)" }}>
        <Sidebar active={page} setActive={p => { setPage(p); if (p !== "editor") setEditArticle(null); }} collapsed={collapsed} setCollapsed={setCollapsed} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", minHeight: "100vh" }}>
          <Topbar page={page} />
          <main style={{ flex: 1, overflowY: "auto" }}>
            {renderPage()}
          </main>
        </div>
      </div>
    </>
  );
}
