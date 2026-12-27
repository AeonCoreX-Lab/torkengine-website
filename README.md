# TorkEngine website

The official TorkEngine website, built with [Astro](https://astro.build) and
[React](https://react.dev) islands (navigation, module explorer, screenshot
gallery). Navy/orange TorkEngine branding; content mirrors the repository
README, module registry and honest-limits notes — keep them in sync when
those change. Content covers the module registry, GPU phone-test proof,
vertical-slice harnesses, post-quantum hybrid (opt-in), the Tork theme
default and embedded editor docks (desktop + Android editor), and the
ecosystem: Tork Store (mandatory signing, ML-DSA-65 hybrid leg, sparse
index) and TorkForge.

## Develop

```sh
npm install
npm run dev
```

## Build

```sh
npm run build   # static output in dist/
```

## Deploy

`.github/workflows/website.yml` builds and deploys to GitHub Pages on pushes to `main`. The Astro `base` is `/torkengine-website` for the
project Pages URL; change `site`/`base` in `astro.config.mjs` when a custom
domain is adopted.
