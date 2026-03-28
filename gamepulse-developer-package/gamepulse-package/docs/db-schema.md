# GamePulse – Adatbázis Séma

**Motor:** PostgreSQL (Supabase)  
**Cache:** Redis (Upstash)

---

## Táblák

### `users`
```sql
CREATE TABLE users (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username    TEXT UNIQUE NOT NULL,
  email       TEXT UNIQUE NOT NULL,
  avatar_url  TEXT,
  role        TEXT NOT NULL DEFAULT 'user', -- 'admin' | 'editor' | 'author' | 'user'
  bio         TEXT,
  created_at  TIMESTAMPTZ DEFAULT now(),
  updated_at  TIMESTAMPTZ DEFAULT now()
);
```

### `articles`
```sql
CREATE TABLE articles (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug         TEXT UNIQUE NOT NULL,
  title        TEXT NOT NULL,
  type         TEXT NOT NULL,  -- 'TEST' | 'HÍR' | 'GUIDE' | 'KRITIKA' | 'FEATURE' | 'PREVIEW' | 'INTERJÚ' | 'TOPLISTA'
  status       TEXT NOT NULL DEFAULT 'draft', -- 'draft' | 'review' | 'scheduled' | 'published'
  content_json JSONB,          -- Rich text tartalom (Sanity portable text)
  excerpt      TEXT,
  cover_image  TEXT,           -- Cloudinary URL
  author_id    UUID REFERENCES users(id),
  game_id      UUID REFERENCES games(id),
  published_at TIMESTAMPTZ,
  scheduled_at TIMESTAMPTZ,
  seo_title    TEXT,
  seo_desc     TEXT,
  read_time    INTEGER,        -- percben
  views        INTEGER DEFAULT 0,
  created_at   TIMESTAMPTZ DEFAULT now(),
  updated_at   TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_articles_status_published ON articles (status, published_at DESC);
CREATE INDEX idx_articles_slug ON articles (slug);
CREATE INDEX idx_articles_author ON articles (author_id);
CREATE INDEX idx_articles_game ON articles (game_id);
-- Full-text keresés
ALTER TABLE articles ADD COLUMN tsv tsvector;
CREATE INDEX idx_articles_tsv ON articles USING GIN (tsv);
```

### `games`
```sql
CREATE TABLE games (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug         TEXT UNIQUE NOT NULL,
  title        TEXT NOT NULL,
  developer    TEXT,
  publisher    TEXT,
  release_date DATE,
  platforms    TEXT[],         -- ['PC', 'PS5', 'XSX', 'Switch']
  genres       TEXT[],
  cover_url    TEXT,
  cover_portrait_url TEXT,
  description  TEXT,
  status       TEXT DEFAULT 'released', -- 'released' | 'upcoming' | 'earlyaccess'
  metacritic   INTEGER,
  opencritic   INTEGER,
  play_time    TEXT,           -- pl. '40-120 ora'
  age_rating   TEXT,
  file_size    TEXT,
  created_at   TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_games_slug ON games (slug);
CREATE INDEX idx_games_platforms ON games USING GIN (platforms);
CREATE INDEX idx_games_genres ON games USING GIN (genres);
```

### `scores`
```sql
CREATE TABLE scores (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  article_id  UUID UNIQUE REFERENCES articles(id) ON DELETE CASCADE,
  graphics    INTEGER CHECK (graphics BETWEEN 0 AND 100),
  audio       INTEGER CHECK (audio BETWEEN 0 AND 100),
  gameplay    INTEGER CHECK (gameplay BETWEEN 0 AND 100),
  story       INTEGER CHECK (story BETWEEN 0 AND 100),
  value       INTEGER CHECK (value BETWEEN 0 AND 100),
  total       INTEGER GENERATED ALWAYS AS (
    ROUND((graphics + audio + gameplay + story + value) / 5.0)
  ) STORED,
  verdict     TEXT NOT NULL  -- 'KÖTELEZŐ' | 'AJÁNLOTT' | 'MEGFONTOLHATÓ' | 'KERÜLD'
);
```

### `user_ratings`
```sql
CREATE TABLE user_ratings (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID REFERENCES users(id) ON DELETE CASCADE,
  game_id    UUID REFERENCES games(id) ON DELETE CASCADE,
  score      INTEGER NOT NULL CHECK (score BETWEEN 1 AND 10),
  review     TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE (user_id, game_id)
);

CREATE INDEX idx_user_ratings_game ON user_ratings (game_id);
```

### `game_lists`
```sql
CREATE TABLE game_lists (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID REFERENCES users(id) ON DELETE CASCADE,
  game_id    UUID REFERENCES games(id) ON DELETE CASCADE,
  status     TEXT NOT NULL,  -- 'playing' | 'completed' | 'wishlist' | 'dropped'
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE (user_id, game_id)
);
```

### `comments`
```sql
CREATE TABLE comments (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  article_id UUID REFERENCES articles(id) ON DELETE CASCADE,
  user_id    UUID REFERENCES users(id) ON DELETE SET NULL,
  parent_id  UUID REFERENCES comments(id) ON DELETE CASCADE,
  body       TEXT NOT NULL,
  likes      INTEGER DEFAULT 0,
  status     TEXT DEFAULT 'visible', -- 'visible' | 'hidden' | 'deleted'
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_comments_article ON comments (article_id);
CREATE INDEX idx_comments_parent ON comments (parent_id);
```

### `tags`
```sql
CREATE TABLE tags (
  id    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name  TEXT UNIQUE NOT NULL,
  slug  TEXT UNIQUE NOT NULL,
  color TEXT
);
```

### `article_tags`
```sql
CREATE TABLE article_tags (
  article_id UUID REFERENCES articles(id) ON DELETE CASCADE,
  tag_id     UUID REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (article_id, tag_id)
);
```

### `follows`
```sql
CREATE TABLE follows (
  follower_id  UUID REFERENCES users(id) ON DELETE CASCADE,
  following_id UUID REFERENCES users(id) ON DELETE CASCADE,
  created_at   TIMESTAMPTZ DEFAULT now(),
  PRIMARY KEY (follower_id, following_id)
);
```

### `bookmarks`
```sql
CREATE TABLE bookmarks (
  user_id    UUID REFERENCES users(id) ON DELETE CASCADE,
  article_id UUID REFERENCES articles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT now(),
  PRIMARY KEY (user_id, article_id)
);
```

### `comment_likes`
```sql
CREATE TABLE comment_likes (
  user_id    UUID REFERENCES users(id) ON DELETE CASCADE,
  comment_id UUID REFERENCES comments(id) ON DELETE CASCADE,
  PRIMARY KEY (user_id, comment_id)
);
```

---

## Redis Cache stratégia

| Cache kulcs | TTL | Tartalom |
|---|---|---|
| `home:feed` | 60s | Főoldal cikkfeed |
| `game:{slug}` | 5 perc | Játékadatlap |
| `article:{slug}` | 5 perc | Cikk tartalom |
| `trending:news` | 2 perc | Trending hírek |
| `user:{id}:profile` | 10 perc | Profil adatok |
| `search:suggest:{q}` | 30 perc | Keresési javaslatok |

---

## Supabase Row Level Security (RLS)

```sql
-- Cikkek: csak publikáltak láthatók vendégeknek
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read published" ON articles
  FOR SELECT USING (status = 'published');
CREATE POLICY "authors manage own" ON articles
  FOR ALL USING (author_id = auth.uid());
CREATE POLICY "admins manage all" ON articles
  FOR ALL USING (
    EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('admin', 'editor'))
  );

-- Kommentek: bejelentkezve írható, mindenki olvashatja
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read" ON comments FOR SELECT USING (status = 'visible');
CREATE POLICY "auth write" ON comments FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "own delete" ON comments FOR DELETE USING (user_id = auth.uid());
```
