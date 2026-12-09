# aisixteen.com

A static, prerendered site: the home page, one page per app, a blog per app, and the
`/fantastic/` page. React is used only at build time as the template engine; every page is
plain HTML in `docs/`, which GitHub Pages serves. No client-side rendering.

## Commands

```bash
npm install
npm run build            # scripts/build-site.mjs -> docs/
npm run preview          # build, then serve docs/ on http://localhost:4173
npm run test:layout      # Playwright: layout, SEO, links, contrast (see below)
npm run optimize-media   # after adding an icon, screenshot.png or logo (needs ImageMagick)
npm run indexnow         # on main, after a deploy is live: pings IndexNow with the URLs that changed
                         # since the previous deploy (--since <ref>, --all, --dry-run). Runs by itself:
                         # the IndexNow workflow fires after every Pages deploy (manual run: Actions)
./build.sh               # clean build AND git commit (the deploy step)
```

## Structure

- `src/data/apps.js` — every app: copy, App Store id and exact App Store name (`storeName`), page
  title, schema category, `updated`, related apps, buyer and app-specific questions (`BUYER`, `QA`)
  and the blog intro line. Single source for the pages, JSON-LD, `llms-full.txt` and sitemap.
- `src/data/fantastic.js` — content of `/fantastic/`.
- `src/site/` — `components.jsx` (templates), `render.jsx` (head, meta, JSON-LD), `site.css`
  (design tokens: one indigo theme), `fantastic.css` (only `/fantastic/`), `site.js`, `fonts/`.
- `content/<app-slug>/<post-slug>.md` — blog posts (see below).
- `media/<folder>/` — icons and screenshots. Published at the site root under the same path.
- `scripts/` — the build, `posts.mjs` (Markdown -> post), `ai-files.mjs` (robots.txt, llms).
- `docs/` — build output. Never edit by hand.

## URLs

- `/<app-slug>/` — app page. `/<app-slug>/blog/` — its posts. `/<app-slug>/blog/<post-slug>/` — a post.
- Media folders whose name is an old app URL (`/eartharound/`, `/ephemeris_sky/`, …) get a
  small noindex page that forwards to the app page.
- `sitemap.xml` lists every indexable page with a `lastmod`: a post's own `updated` date, an app
  page's own `updated` in `src/data/apps.js` (or a newer post shown on it), and `SITE.updated` in
  `src/site/theme.js` for the home page, `/about/` and `/fantastic/`. Change a date only when that
  page really changes; it is never the build date. `npm run indexnow` pings what changed by
  comparing this sitemap with the previous deploy's, read from git (main is protected, so no
  state file is written after a ping).

## Writing a post

Create `content/<app-slug>/<post-slug>.md`. The app must already exist in `apps.js`.

```markdown
---
title: How do you …?
description: One or two sentences, at most 165 characters.
date: 2026-11-24
updated: 2026-12-02
answer: The direct answer, shown in a box under the title.
---

Intro paragraph.

![Alt text that describes the picture](/kerfcalc/screenshot-960.webp "Optional caption")

## A question as a heading?

Body…

## Frequently asked questions

### A question?

Its answer. (This section becomes FAQPage structured data.)

## Sources

- …
```

The build adds the page chrome, table of contents, canonical, Open Graph, BlogPosting,
BreadcrumbList and FAQPage JSON-LD, the Smart App Banner, related posts, the sitemap entry
and the `llms.txt` / `llms-full.txt` entries. Rules for the text: facts checked against the
app and a cited source; no prices and no ratings; no predictive claims for the astrology app;
nothing the app does not do.

## Layout tests

`npm run test:layout` runs Playwright against the built `docs/` in Chromium, Firefox and
WebKit, on desktop and phone sizes (`playwright.config.mjs`). `tests/site.spec.mjs` checks every
page's canonical, title, description, headings and image sizes; JSON-LD validity (BlogPosting,
BreadcrumbList, FAQPage that mirrors the visible text, no price or rating); that the sitemap
lists exactly the indexable pages; that no internal link is broken; sideways scroll on every
post; and WCAG AA contrast of the indigo theme. `tests/layout.spec.mjs` checks
that no page scrolls sideways at any common width, that nothing moves after load (scroll
reveals, the /fantastic/ reel, the video), that the reel keeps one size on every slide with its
drawings inside it, and that no script throws. Install the browsers once with
`npx playwright install chromium firefox webkit`, or run one, e.g. `--project=chromium`.
The `Layout tests` workflow runs all of them on every pull request.

## Foundations (articles and Manim animations)

`/fantastic/foundations/` is a tree of pages (GitHub issue aisixteen/fantastic#443). The tree is
`src/data/foundations/registry.json` (key, path, title, parent, order, status published|planned);
each page's text is its own file `src/data/foundations/articles/<key>.js`; pages are rendered by
`src/site/foundations.jsx`, loaded and checked by `scripts/foundations-data.mjs` (the build fails
loudly on a missing file, caption or clip). Planned pages get a noindex placeholder and stay out of
the sitemap and `llms-full.txt`. How to write a page: `src/data/foundations/STYLE.md`.

Each article's animations are [Manim Community](https://www.manim.community/) scenes in
`anim/foundations/<key>.py` (shared look in `common.py`), each file declaring its `CLIPS` and `OG`:

```bash
anim/render.sh --list                     # every article and its clips
anim/render.sh --article protocol_call_gate   # every clip of one article
anim/render.sh protocol_call_gate/gate    # one clip
anim/render.sh --preview --article canvas # quick 480p contact sheets in anim/.out/<key>/, nothing published
```

It needs `uv`, `ffmpeg` and `curl`; it creates `anim/.venv`, fetches the site's fonts into
`anim/.fonts`, renders at 1080p and writes a 720p H.264 MP4, a VP9 WebM and a WebP poster per clip
(and `og.jpg` for the `OG` clip) to `media/fantastic/foundations/<path>/`, plus that article's
durations in `src/data/foundations/clips/<key>.json`. Only those final files are committed; the
venv, fonts, Manim's media dir and raw renders are gitignored. Then `npm run build` as usual.
