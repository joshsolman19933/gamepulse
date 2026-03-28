# GamePulse – Komponens Térkép

## Oldalstruktúra (Next.js App Router)

```
src/app/
├── layout.tsx                    ← Root layout (fonts, providers)
├── page.tsx                      ← Főoldal → GamePulseHome
├── tesztek/
│   ├── page.tsx                  ← Tesztek lista
│   └── [slug]/page.tsx           ← Teszt részletes → GamePulseArticle
├── hirek/
│   ├── page.tsx                  ← Hírek lista → GamePulseNews
│   └── [slug]/page.tsx           ← Hír részletes
├── guidok/
│   ├── page.tsx                  ← Guide lista
│   └── [slug]/page.tsx           ← Guide oldal → GamePulseGuide
├── kritikak/
│   └── [slug]/page.tsx           ← Kritika oldal (Article-alapú)
├── jatekek/
│   ├── page.tsx                  ← Játékadatbázis lista
│   └── [slug]/page.tsx           ← Játékadatlap → GamePulseGamePage
├── platform/[platform]/page.tsx  ← Platform szűrt lista
├── mufaj/[genre]/page.tsx        ← Műfaj szűrt lista
├── szerzo/[username]/page.tsx    ← Szerző profil
├── profil/
│   ├── page.tsx                  ← Saját profil
│   ├── beallitasok/page.tsx      ← Beállítások
│   └── konyvtar/page.tsx         ← Játékkönyvtár
├── kereses/page.tsx              ← Keresési eredmények
├── toplista/page.tsx             ← Toplisták
└── admin/                        ← Admin → GamePulseAdmin
    ├── layout.tsx                ← Admin layout (sidebar)
    ├── page.tsx                  ← Dashboard
    ├── cikkek/
    │   ├── page.tsx              ← Cikklista
    │   ├── uj/page.tsx           ← Új cikk
    │   └── [id]/szerkeszt/page.tsx ← Szerkesztés
    ├── jatekek/page.tsx
    ├── felhasznalok/page.tsx
    ├── media/page.tsx
    └── seo/page.tsx
```

---

## Megosztott komponensek (`src/components/`)

### Layout
| Komponens | Leírás | Fájl |
|---|---|---|
| `Navbar` | Sticky navigáció, keresés, auth | `layout/Navbar.tsx` |
| `Footer` | Lábléc, linkek, social | `layout/Footer.tsx` |
| `BreakingTicker` | Élő hírek scrollozó sáv | `layout/BreakingTicker.tsx` |
| `AdminSidebar` | Admin oldalsáv navigáció | `layout/AdminSidebar.tsx` |

### Cikk
| Komponens | Leírás | Fájl |
|---|---|---|
| `ArticleCard` | Cikk kártya (lista nézethez) | `article/ArticleCard.tsx` |
| `ArticleHero` | Hero szekció (részletes oldal) | `article/ArticleHero.tsx` |
| `ArticleProse` | Rich text renderer | `article/ArticleProse.tsx` |
| `ReadProgress` | Olvasási progress bar | `article/ReadProgress.tsx` |
| `FloatingBar` | Fix action sáv (like, mentés) | `article/FloatingBar.tsx` |
| `TableOfContents` | Sticky TOC (guide-hoz) | `article/TableOfContents.tsx` |

### Score / Értékelés
| Komponens | Leírás | Fájl |
|---|---|---|
| `ScoreRing` | SVG körkörös score kijelző | `score/ScoreRing.tsx` |
| `ScoreWidget` | Teljes értékelési szekció | `score/ScoreWidget.tsx` |
| `ScoreBar` | Kategória progress bar | `score/ScoreBar.tsx` |
| `VerdictBanner` | Kötelező/Ajánlott/stb. banner | `score/VerdictBanner.tsx` |
| `UserRating` | Felhasználói értékelő widget | `score/UserRating.tsx` |
| `RatingDistribution` | Értékelés eloszlás histogram | `score/RatingDistribution.tsx` |

### Komment
| Komponens | Leírás | Fájl |
|---|---|---|
| `CommentThread` | Komment lista + válaszok | `comment/CommentThread.tsx` |
| `CommentCard` | Egyedi komment | `comment/CommentCard.tsx` |
| `CommentForm` | Komment író form | `comment/CommentForm.tsx` |

### Guide specifikus
| Komponens | Leírás | Fájl |
|---|---|---|
| `ChapterCard` | Kinyitható fejezet kártya | `guide/ChapterCard.tsx` |
| `ChapterProgress` | Haladás progress bar | `guide/ChapterProgress.tsx` |
| `Checklist` | Kattintható ellenőrzőlista | `guide/Checklist.tsx` |
| `DecisionTree` | Interaktív döntési fa | `guide/DecisionTree.tsx` |
| `Callout` | Info/warn/tip/danger doboz | `guide/Callout.tsx` |

### Játékadatlap
| Komponens | Leírás | Fájl |
|---|---|---|
| `GameHero` | Játék hero + cover | `game/GameHero.tsx` |
| `GameTabBar` | Fül navigáció | `game/GameTabBar.tsx` |
| `GameInfoPanel` | Részletek oldalsáv | `game/GameInfoPanel.tsx` |
| `MediaGallery` | Kép/videó galéria + lightbox | `game/MediaGallery.tsx` |
| `AddToListModal` | Lista hozzáadás modal | `game/AddToListModal.tsx` |
| `SysReqTable` | Rendszerkövetelmények | `game/SysReqTable.tsx` |
| `SimilarGames` | Hasonló játékok | `game/SimilarGames.tsx` |

### Hírek
| Komponens | Leírás | Fájl |
|---|---|---|
| `NewsHeroCard` | Nagy featured hír kártya | `news/NewsHeroCard.tsx` |
| `NewsCard` | Standard hír kártya | `news/NewsCard.tsx` |
| `TimelineView` | Idővonal nézetű lista | `news/TimelineView.tsx` |
| `TrendingSidebar` | Trending + szerkesztői ajánló | `news/TrendingSidebar.tsx` |
| `CategoryBar` | Kategória szűrő pill-ek | `news/CategoryBar.tsx` |

### UI alap
| Komponens | Leírás | Fájl |
|---|---|---|
| `TypeBadge` | HÍR / TEST / GUIDE badge | `ui/TypeBadge.tsx` |
| `PlatformBadge` | PC / PS5 / Xbox badge | `ui/PlatformBadge.tsx` |
| `Avatar` | Felhasználói avatar | `ui/Avatar.tsx` |
| `SearchOverlay` | Teljes képernyős keresés | `ui/SearchOverlay.tsx` |
| `Pagination` | Lapozó | `ui/Pagination.tsx` |
| `TagPill` | Tag pill | `ui/TagPill.tsx` |
| `Newsletter` | Feliratkozó widget | `ui/Newsletter.tsx` |

### Admin
| Komponens | Leírás | Fájl |
|---|---|---|
| `ArticleTable` | Cikkkezelő táblázat | `admin/ArticleTable.tsx` |
| `ArticleEditor` | Rich text szerkesztő | `admin/ArticleEditor.tsx` |
| `ScoreEditor` | Pontszám szerkesztő | `admin/ScoreEditor.tsx` |
| `SeoEditor` | SEO meta szerkesztő | `admin/SeoEditor.tsx` |
| `StatCard` | Dashboard statisztika kártya | `admin/StatCard.tsx` |
| `ActivityFeed` | Aktivitás feed | `admin/ActivityFeed.tsx` |
| `MediaPicker` | Képtár / feltöltő | `admin/MediaPicker.tsx` |
| `UserTable` | Felhasználókezelő | `admin/UserTable.tsx` |

---

## Adatlekérés (Server Components)

```typescript
// Preferált: Server Component + fetch
// app/tesztek/[slug]/page.tsx
async function ArticlePage({ params }: { params: { slug: string } }) {
  const article = await fetchArticle(params.slug);        // SSG/ISR
  const related = await fetchRelatedArticles(article.id); // SSG/ISR
  return <ArticlePageClient article={article} related={related} />;
}

// lib/fetchers.ts
export async function fetchArticle(slug: string) {
  const res = await fetch(`${process.env.API_URL}/articles/${slug}`, {
    next: { revalidate: 60 }  // ISR: 60 másodperc
  });
  if (!res.ok) notFound();
  return res.json();
}
```

---

## Fontosabb Props interfészek

```typescript
// Cikk
interface Article {
  id: string;
  slug: string;
  title: string;
  type: 'TEST' | 'HÍR' | 'GUIDE' | 'KRITIKA' | 'FEATURE' | 'PREVIEW';
  status: 'draft' | 'review' | 'scheduled' | 'published';
  content: PortableTextBlock[];  // Sanity portable text
  excerpt: string;
  coverImage: string;
  author: User;
  game?: Game;
  score?: Score;
  publishedAt: string;
  readTime: number;
  views: number;
  tags: Tag[];
}

// Score
interface Score {
  graphics: number;  // 0-100
  audio: number;
  gameplay: number;
  story: number;
  value: number;
  total: number;     // Automatikus átlag
  verdict: 'KÖTELEZŐ' | 'AJÁNLOTT' | 'MEGFONTOLHATÓ' | 'KERÜLD';
}

// Játék
interface Game {
  id: string;
  slug: string;
  title: string;
  developer: string;
  publisher: string;
  releaseDate: string;
  platforms: string[];
  genres: string[];
  coverUrl: string;
  editorialScore?: number;
  userScore?: number;
  metacritic?: number;
}
```
