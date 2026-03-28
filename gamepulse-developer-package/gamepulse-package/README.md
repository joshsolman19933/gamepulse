# GamePulse – Fejlesztői Csomag

**Verzió:** 1.0.0  
**Dátum:** 2025. március  
**Státusz:** Design kész, fejlesztés előtt

---

## A csomag tartalma

```
gamepulse-package/
├── README.md                        ← Ez a fájl
├── GAMEPULSE_Fejlesztoi_Terv.docx  ← Teljes tervdokumentum (Word)
├── ui-screens/                      ← Kész UI képernyők (React JSX)
│   ├── GamePulseHome.jsx            ← Főoldal
│   ├── GamePulseAdmin.jsx           ← Admin CMS felület
│   ├── GamePulseArticle.jsx         ← Cikk / Teszt részletes oldal
│   ├── GamePulseGuide.jsx           ← Guide oldal
│   ├── GamePulseGamePage.jsx        ← Játékadatlap
│   └── GamePulseNews.jsx            ← Hírek oldal
└── docs/
    ├── db-schema.md                 ← Adatbázis séma leírás
    ├── api-routes.md                ← API végpontok
    ├── design-tokens.md             ← Design tokenek (színek, fontok)
    └── component-map.md             ← Komponens térkép
```

---

## Gyors összefoglaló

| | |
|---|---|
| **Projekt neve** | GamePulse |
| **Típus** | Magyar játékmagazin webapp |
| **Frontend** | Next.js 14 (App Router) + TypeScript |
| **Backend** | Next.js API Routes + PostgreSQL |
| **CMS** | Sanity.io |
| **Adatbázis** | Supabase (PostgreSQL) + Redis |
| **Auth** | NextAuth.js |
| **Keresés** | Algolia |
| **Deploy** | Vercel |

---

## UI képernyők státusza

| Képernyő | Státusz | Fájl |
|---|---|---|
| Főoldal | ✅ Kész | `ui-screens/GamePulseHome.jsx` |
| Admin CMS | ✅ Kész | `ui-screens/GamePulseAdmin.jsx` |
| Cikk / Teszt oldal | ✅ Kész | `ui-screens/GamePulseArticle.jsx` |
| Guide oldal | ✅ Kész | `ui-screens/GamePulseGuide.jsx` |
| Játékadatlap | ✅ Kész | `ui-screens/GamePulseGamePage.jsx` |
| Hírek oldal | ✅ Kész | `ui-screens/GamePulseNews.jsx` |
| Felhasználói profil | 🔜 Következő | — |
| Keresés oldal | 🔜 Tervezett | — |
| Toplista oldal | 🔜 Tervezett | — |

---

## JSX képernyők futtatása

A JSX fájlok önálló React komponensek, amelyek Claude.ai Artifacts környezetben
futtathatók prototípusként. Next.js projektbe való integráláshoz:

1. Másold a komponenst a `src/app/[route]/page.tsx` fájlba
2. A Google Fonts `@import` sorokat tedd át a `src/app/layout.tsx` `<head>`-jébe
3. A mock adatokat (`ARTICLE`, `GAME`, stb.) cseréld valódi API-hívásokra
4. A CSS-t (`<style>` blokk a `G` komponensben) alakítsd át Tailwind osztályokra
   vagy hagyd meg CSS Modules-ként

---

## Fejlesztési fázisok

| Fázis | Tartalom | Idő |
|---|---|---|
| **MVP** | Next.js setup, DB, CMS, főoldal, cikklista, auth | 4–6 hét |
| **Core** | Guide, teszt, játékadatbázis, kommentek, profil, SEO | 4–6 hét |
| **Community** | Algolia, newsletter, követés, feed, toplisták | 3–4 hét |
| **Advanced** | Videó, podcast, mobilapp, AI eszközök | opcionális |

---

## Kapcsolat

A tervet a **GamePulse** megbízó készíttette. Kérdés esetén vedd fel a kapcsolatot
a projekttulajdonossal a fejlesztés megkezdése előtt.
