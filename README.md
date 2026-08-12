# Jiahao Jiang — Personal Homepage

An original, Chinese-first bilingual academic homepage for Jiahao Jiang (江佳浩), focused on embodied AI, VLA/WAM foundation models, training and deployment infrastructure, and robot learning.

## Local development

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`. Chinese is served at `/` by default, with a fully localized English version at `/en` (exported as `/en.html` for GitHub Pages).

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
- The public homepage intentionally omits the phone number and WeChat ID contained in the source résumé.
- The source résumé is ignored by Git and is not copied into `public/`; add a sanitized version later if a downloadable CV is desired.

## Design

The public site uses an editorial academic layout with a warm paper palette,
compact profile rail, evidence-first publication entries, project video cards,
and responsive desktop/mobile compositions.

## Publication thumbnail sources

- WSA₁: official repository `assets/overview.png`
- MiVLA: Figure 1 from the official arXiv HTML version
- InternVLA-A1.5: official project-page teaser
- CFQuant: Figure 4(b) from the accepted Acta Automatica Sinica manuscript
- Wheat segmentation: qualitative results from the official arXiv HTML version
