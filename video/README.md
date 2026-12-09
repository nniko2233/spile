# SPILE promotional video (Remotion)

Self-contained Remotion app for the SPILE promo film. It shares nothing with the
demo app in the repo root: its own `package.json`, `node_modules`, fonts.

Status: setup only. `SetupTest` is a 5 s check animation, not part of the film.
The narrative, storyboard and look are being worked out; see `CREATIVE.md`.

## Run

Node 20.19+ or 22.13+.

```bash
npm install
npm run dev          # Remotion Studio at http://localhost:3000
npx remotion render SetupTest out/setup-test.mp4
```

Renders go to `out/`, which is git-ignored, as are all video and audio files
outside `public/`.

If Remotion cannot download its Chrome Headless Shell (blocked network), point
it at any local Chromium: `--browser-executable=/path/to/chrome-headless-shell`.

## Layout

```
video/
├── public/fonts/    Outfit 300 and 500 (SIL OFL), bundled: renders need no network
├── src/
│   ├── index.ts     registerRoot
│   ├── Root.tsx     the compositions
│   ├── Composition.tsx   SetupTest
│   └── brand/fonts.ts    loads Outfit
└── remotion.config.ts
```
