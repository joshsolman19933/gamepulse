# GamePulse – API Végpontok

**Base URL:** `/api`  
**Auth:** NextAuth.js session / Bearer JWT  
**Format:** JSON

---

## Cikkek

| Method | Endpoint | Leírás | Auth |
|---|---|---|---|
| GET | `/api/articles` | Cikklista (szűrés, lapozás) | Nem |
| GET | `/api/articles/:slug` | Egyedi cikk | Nem |
| POST | `/api/articles` | Új cikk létrehozása | Editor+ |
| PATCH | `/api/articles/:id` | Cikk szerkesztése | Editor+ |
| DELETE | `/api/articles/:id` | Cikk törlése | Admin |
| POST | `/api/articles/:id/publish` | Publikálás | Editor+ |
| GET | `/api/articles/:id/related` | Kapcsolódó cikkek | Nem |

### GET `/api/articles` query paraméterek
```
?type=TEST|HÍR|GUIDE|KRITIKA|FEATURE|PREVIEW
&status=published|draft|review|scheduled
&game=:gameSlug
&author=:userId
&tag=:tagSlug
&platform=PC|PS5|XSX|Switch
&page=1
&limit=12
&sort=published_at|views|title
&order=desc|asc
&q=keresoszoveg
```

---

## Játékok

| Method | Endpoint | Leírás | Auth |
|---|---|---|---|
| GET | `/api/games` | Játéklista | Nem |
| GET | `/api/games/:slug` | Játékadatlap | Nem |
| GET | `/api/games/:slug/articles` | Játékhoz tartozó cikkek | Nem |
| GET | `/api/games/:slug/scores` | Aggregált pontszámok | Nem |
| POST | `/api/games` | Új játék hozzáadása | Admin |
| PATCH | `/api/games/:id` | Játék szerkesztése | Admin |

---

## Értékelések

| Method | Endpoint | Leírás | Auth |
|---|---|---|---|
| GET | `/api/ratings/:gameId` | Játék összes értékelése | Nem |
| POST | `/api/ratings` | Értékelés küldése | User |
| PATCH | `/api/ratings/:id` | Saját értékelés módosítása | User |
| DELETE | `/api/ratings/:id` | Saját értékelés törlése | User |

### POST `/api/ratings` body
```json
{
  "game_id": "uuid",
  "score": 8,
  "review": "Kiváló játék..."
}
```

---

## Kommentek

| Method | Endpoint | Leírás | Auth |
|---|---|---|---|
| GET | `/api/comments?article_id=:id` | Cikk kommentjei | Nem |
| POST | `/api/comments` | Komment írása | User |
| PATCH | `/api/comments/:id` | Komment szerkesztése | User (saját) |
| DELETE | `/api/comments/:id` | Komment törlése | User (saját) / Admin |
| POST | `/api/comments/:id/like` | Like toggle | User |

---

## Felhasználók

| Method | Endpoint | Leírás | Auth |
|---|---|---|---|
| GET | `/api/users/:username` | Profil adatok | Nem |
| GET | `/api/users/:id/articles` | Szerző cikkei | Nem |
| PATCH | `/api/users/me` | Saját profil szerkesztése | User |
| GET | `/api/users/me/bookmarks` | Mentett cikkek | User |
| GET | `/api/users/me/lists` | Játéklisták | User |
| GET | `/api/users/me/feed` | Személyes feed (követések) | User |

---

## Játéklisták

| Method | Endpoint | Leírás | Auth |
|---|---|---|---|
| POST | `/api/game-lists` | Játék hozzáadása listához | User |
| PATCH | `/api/game-lists/:id` | Státusz módosítása | User |
| DELETE | `/api/game-lists/:id` | Eltávolítás listából | User |

### POST `/api/game-lists` body
```json
{
  "game_id": "uuid",
  "status": "playing"
}
```
Státusz értékek: `playing` | `completed` | `wishlist` | `dropped`

---

## Bookmarkok

| Method | Endpoint | Leírás | Auth |
|---|---|---|---|
| POST | `/api/bookmarks` | Cikk mentése | User |
| DELETE | `/api/bookmarks/:articleId` | Mentés törlése | User |

---

## Követés

| Method | Endpoint | Leírás | Auth |
|---|---|---|---|
| POST | `/api/follows/:userId` | Szerző követése | User |
| DELETE | `/api/follows/:userId` | Követés megszüntetése | User |
| GET | `/api/follows/:userId/followers` | Követők listája | Nem |
| GET | `/api/follows/:userId/following` | Követett szerzők | Nem |

---

## Keresés

| Method | Endpoint | Leírás | Auth |
|---|---|---|---|
| GET | `/api/search?q=:query` | Full-text keresés (Algolia) | Nem |
| GET | `/api/search/suggest?q=:query` | Autocomplete javaslatok | Nem |

---

## Admin

| Method | Endpoint | Leírás | Auth |
|---|---|---|---|
| GET | `/api/admin/stats` | Dashboard statisztikák | Admin |
| GET | `/api/admin/users` | Felhasználólista | Admin |
| PATCH | `/api/admin/users/:id` | Felhasználó szerepkör módosítása | Admin |
| GET | `/api/admin/comments/pending` | Moderálásra váró kommentek | Admin |
| PATCH | `/api/admin/comments/:id/hide` | Komment elrejtése | Admin |

---

## RSS / Speciális

| Method | Endpoint | Leírás | Auth |
|---|---|---|---|
| GET | `/api/rss` | RSS feed (összes) | Nem |
| GET | `/api/rss/:type` | RSS feed típus szerint | Nem |
| GET | `/api/sitemap.xml` | Sitemap generálás | Nem |
| POST | `/api/newsletter/subscribe` | Newsletter feliratkozás | Nem |
| POST | `/api/revalidate` | ISR cache invalidálás | Webhook secret |

---

## Válasz formátumok

### Lista válasz
```json
{
  "data": [...],
  "meta": {
    "total": 342,
    "page": 1,
    "limit": 12,
    "hasMore": true
  }
}
```

### Hiba válasz
```json
{
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Hitelesítés szükséges.",
    "status": 401
  }
}
```

---

## Next.js ISR konfiguráció

```typescript
// app/tesztek/[slug]/page.tsx
export const revalidate = 60; // 60 másodperc

export async function generateStaticParams() {
  const articles = await getPublishedArticles();
  return articles.map(a => ({ slug: a.slug }));
}
```
