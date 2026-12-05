# Mithin Sagar · Creative

Content, brand and creative portfolio: festival social media (Vibrance, TechnoVIT), VOICE-IT visual media, video, design, photography and writing samples.

It is a separate site from the engineering portfolio at mithinsagar.github.io, and shares its design language: the same warm-black and ember palette, Geist, Geist Mono and Instrument Serif, the inset rounded frames, grain, embers and motion. On top of that it adds a printed-paper surface for the editorial sections.

Next.js 16 (App Router, static export), Tailwind CSS v4, Motion, Lenis. No other dependencies.

## Run it

```bash
npm ci
npm run dev        # http://localhost:3000/creative/
npm run build      # static site in out/
```

The scripts use webpack (`--webpack`) because Turbopack's Google Fonts fetch can fail behind some networks.

## Update content

Everything you edit lives in `src/data/`. Each file starts with a comment explaining what goes where.

| File | What it holds |
|---|---|
| `profile.ts` | Name, contact links, hero text, the three roles, and `SHOW_PLACEHOLDERS` |
| `work.ts` | The three case studies (Vibrance, TechnoVIT, VOICE-IT) |
| `showcase.ts` | Video slots and design slots |
| `photos.ts` | Photo captions, film-edge text, team and outreach prints |
| `writing.ts` | Writing samples, fact-check logs, your published festival captions |
| `process.ts` | Process, honest fit table, toolkit, about text |

Media goes in `public/`:

- `public/video/`: video thumbnails (WebP). Set `thumb`, plus `youtubeId` or `href`, on the slot in `showcase.ts`.
- `public/design/`: posters, posts, carousels (WebP). Set `image` on the slot.
- `public/work/`: any extra case-study images. Add `{ kind: "image", src, w, h, caption }` to that case's `media`.
- `public/photo/`, `public/team/`: photos already in use. Their sizes and blur placeholders are in `src/data/media.json`.

### Placeholders

While `SHOW_PLACEHOLDERS` is `true`, empty slots show as slates, artboards and dashed "To add" notes, so you can see where each piece goes. Set it to `false` before sharing widely: every empty slot disappears, and the Video and Design sections and their nav links vanish if they have nothing in them.

### Rules for this site

- Results only with a source you can show (Instagram Insights, YouTube Studio). Never estimates.
- Writing samples marked spec work stay marked as spec work.
- If you change a product figure in a writing sample, re-check it on the live page and update `checked` and the fact-check log.

## Deploy

GitHub Pages project site. `src/lib/base.ts` sets the base path to `/creative`, so the repository must be named `creative`. It is then served at `https://mithinsagar.github.io/creative/`. To use another name, change `BASE_PATH` to match it.

1. Create a public repository named `creative` and push this folder to `main`.
2. In the repository settings, under Pages, set Source to GitHub Actions.
3. `.github/workflows/deploy.yml` lints, builds and publishes `out/` on every push to `main`.
