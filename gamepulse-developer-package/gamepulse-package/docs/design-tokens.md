# GamePulse – Design Tokenek

## Színpaletta (CSS változók)

```css
:root {
  /* Háttér rétegek */
  --bg:      #090910;   /* legmélyebb háttér */
  --s1:      #111119;   /* kártyák, panelek */
  --s2:      #18181f;   /* hover állapot */
  --s3:      #1e1e2a;   /* input mezők */
  --brd:     #22222e;   /* elsődleges keret */
  --brd2:    #2a2a3e;   /* hover keret */

  /* Akcentszínek oldalanként */
  --green:   #00ff88;   /* Tesztek, MVP, CTA */
  --orange:  #ff6b35;   /* Hírek, figyelmeztetés */
  --purple:  #a855f7;   /* Guidok, admin */
  --cyan:    #06d6f5;   /* Ajánlott verdict, info */
  --red:     #ff3366;   /* Kerüld verdict, hiba */
  --yellow:  #f59e0b;   /* Guide oldal, star rating */
  --indigo:  #6366f1;   /* Játékadatlap */
  --hot:     #ff3b5c;   /* Hírek oldal, breaking */

  /* Szöveg */
  --txt:     #e8e8f0;   /* elsődleges szöveg */
  --txt2:    #888899;   /* másodlagos szöveg */
  --muted:   #525270;   /* tompított, placeholder */
}
```

## Verdict színek

| Verdict | Szín | Hex |
|---|---|---|
| KÖTELEZŐ | Zöld | `#00ff88` |
| AJÁNLOTT | Cyan | `#06d6f5` |
| MEGFONTOLHATÓ | Narancs | `#ff6b35` |
| KERÜLD | Piros | `#ff3366` |

## Score színkódolás

| Tartomány | Szín | Jelentés |
|---|---|---|
| 85–100 | `var(--green)` | Kiváló |
| 70–84 | `var(--cyan)` | Jó |
| 55–69 | `var(--orange)` | Közepes |
| 0–54 | `var(--red)` | Gyenge |

## Tipográfia

| Szerepkör | Font | Súly | Használat |
|---|---|---|---|
| Display / Heading | Barlow Condensed | 800–900 | Címek, kategóriák, score számok |
| Body szöveg | Lora / Newsreader / Source Serif 4 | 400–500 | Cikk szöveg, leírások |
| UI / Mono | JetBrains Mono | 400–700 | Badge-ek, metaadatok, kódok |
| UI Sans | IBM Plex Sans / DM Sans | 400–600 | Admin felület, általános UI |

### Google Fonts import

```html
<!-- Teljes szett (összes oldalhoz) -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,400;0,700;0,800;0,900;1,800&family=Lora:ital,wght@0,400;0,500;0,600;1,400&family=JetBrains+Mono:wght@400;500;700&family=IBM+Plex+Sans:wght@400;500;600&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&family=Newsreader:opsz,wght@6..72,400;6..72,500&display=swap" rel="stylesheet">
```

## Témaváltás oldalanként

Az egyes oldalak az akcentszínt az adott tartalom típusához igazítják:

| Oldal | Akcentszín | Logika |
|---|---|---|
| Főoldal | `--green` | Általános, CTA |
| Teszt oldal | `--green` | Pozitív, értékelés |
| Hírek oldal | `--hot` (#ff3b5c) | Sürgősség, breaking |
| Guide oldal | `--yellow` | Tanulás, lépések |
| Játékadatlap | `--indigo` | Adatbázis, semleges |
| Admin | `--green` | Akció, publikálás |

## Méretrács és térköz

```
4px rendszer:
4 / 8 / 12 / 16 / 20 / 24 / 28 / 32 / 40 / 48 / 56 / 64 / 80 / 96px

Kerekítés:
border-radius: 6px (kis elem), 8px (gomb), 10px (kártya kis), 12px (kártya), 14px (kártya nagy), 16px+ (hero elemek)

Max width:
--max-content: 1280px  /* oldal tartalom max szélesség */
--max-article: 720px   /* cikk törzs max szélesség */
--max-prose:   640px   /* olvasó nézet */
```

## Animációk

```css
/* Staggered oldalbetöltés */
.fu  { animation: fadeUp .5s ease both; }
.fu1 { animation: fadeUp .5s .08s ease both; }
.fu2 { animation: fadeUp .5s .16s ease both; }
.fu3 { animation: fadeUp .5s .24s ease both; }

/* Kártyák hover */
transition: transform .2s ease, border-color .2s ease;
hover: translateY(-3px)

/* Score bar animáció */
transition: width 1.2s cubic-bezier(.2, .8, .3, 1);
trigger: IntersectionObserver (csak belátáskor indul)

/* Breaking pulse */
animation: pulse 1.2s ease infinite;
```
