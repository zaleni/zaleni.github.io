# Jiahao Jiang — Personal Homepage

An original, Chinese-first bilingual academic homepage for Jiahao Jiang (江佳浩), focused on generalist embodied AI algorithms, VLA/WAM foundation models, and large-scale embodied pre-training.

## Local development

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`. Chinese is served at `/` by default, with a fully localized English version at `/en/`.

## Production build

```bash
npm run build
```

The static GitHub Pages site is exported to `dist/client/`. Build output and
local dependencies are ignored by Git and should not be uploaded manually.

## GitHub Pages

1. Create or use the repository `zaleni.github.io`.
2. Push this project to the `main` branch.
3. In **Settings → Pages**, choose **GitHub Actions** as the source.
4. The included workflow builds and publishes the static site automatically.

This repository assumes a user-site URL (`https://zaleni.github.io/`). If it is deployed under a project subpath instead, add the corresponding `basePath` and asset prefix in `next.config.ts`.

## Content notes

- Public paper, project, code, model, and competition links were checked against first-party sources.
- The public homepage intentionally omits private contact details (phone number, WeChat ID, and birth date).
- The source résumé is ignored by Git and is not copied into `public/`.

## Design

The public site uses a restrained warm-paper editorial academic layout with a
compact profile & education rail, scannable publication entries with zoomable
overview figures, project video cards, one-click email copy, and responsive
desktop/mobile compositions.

## Publication thumbnail sources

- WSA₁: official repository `assets/overview.png`
- SageVLA-A2: Figure 1 from `arXiv:2612.06090`
- InternVLA-A1.5: official project-page teaser
- MiVLA: Figure 1 from the official arXiv HTML version
- CFQuant: Figure 4(b) from the accepted Acta Automatica Sinica manuscript
- Wheat segmentation: qualitative results from the official arXiv HTML version
