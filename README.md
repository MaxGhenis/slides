# Slides

Interactive slide decks from Max Ghenis's talks, served at [maxghenis.com/slides](https://maxghenis.com/slides/).

| Deck | Where |
|---|---|
| [How sure are the pros?](https://maxghenis.com/slides/how-sure-are-the-pros/) | Lightning talk, The Overhang 2026, Washington DC. Data and code: [MaxGhenis/expectations](https://github.com/MaxGhenis/expectations) |

The site is a static export of a Next.js app. GitHub Pages serves it at `maxghenis.github.io/slides/`, and maxghenis.com mounts that path with a rewrite. The slide framework comes from [PolicyEngine/policyengine-slides](https://github.com/PolicyEngine/policyengine-slides) (MIT).

## Develop

```bash
bun install
bun run dev
```

Open http://localhost:3000/slides. Arrow keys or clicks advance; `?slide=N` opens a step directly.

## Check and build

```bash
bun run lint && bun run typecheck && bun run test && bun run build
```

`bun run build` writes the static site to `out/`. Pushing to `main` deploys it.

## Add a deck

Create `slideshows/<id>/config.ts`, register it in `lib/slideshows.ts`, and put a social-card image at `public/og/<id>.png`. Then add one exact rewrite for `/slides/<id>` to `vercel.json` in MaxGhenis/maxghenis.com, above the `/slides/:path*` wildcard, pointing at `https://maxghenis.github.io/slides/<id>/`. The site's rewrite script strips trailing slashes from wildcard matches, and GitHub Pages would answer the slash-less directory with a redirect to github.io.
