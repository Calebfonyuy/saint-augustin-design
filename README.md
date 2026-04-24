# Saint Augustin Design

Design artifacts for **STAUG** — a worship-set management app (song library, musician view with live transposition, playlist builder, projection controller, admin).

## What's in here

| File | Purpose |
|---|---|
| `STAUG Design Canvas.html` | Explorations across three directions (A Conservative, B Modern, C Bold) with every screen laid out side-by-side |
| `STAUG Prototype.html` | Clickable reference prototype — **Direction A** locked in, with Tweaks panel wired |
| `tokens.css` | Design tokens for all three directions (typography, color, spacing) |
| `tweaks-panel.jsx` | Reusable in-page Tweaks control shell |
| `components/` | React screen components (shared primitives, data, library, musician view, playlist, projection, admin) |

## Viewing locally

Every `.html` file is a self-contained document. Open with a static server:

```bash
npx serve .
# then visit http://localhost:3000/STAUG%20Prototype.html
```

Because `<script type="text/babel" src="…">` fetches neighbouring JSX files, opening via `file://` won't work — use any static server.

## Direction A

- Palette: warm parchment (`oklch(98% .008 85)`) + deep indigo (`oklch(42% .12 270)`), terracotta for chords
- Display: Crimson Pro · Body: IBM Plex Sans · Mono: IBM Plex Mono
- Tuned for long reading sessions · no pure black/white · generous line-height on lyrics

## Prototype flow

Login → Dashboard → Library → Musician View (try the key selector + BPM) → Playlists → Sunday Service → Go live → Projection Controller (←/→/B/Space/F) → Display.
Admin tab includes Users (invite + edit drawer), Songbooks, and Import.
