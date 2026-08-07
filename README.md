# Jiahao Jiang — Personal Homepage

An original, Chinese-first academic homepage for Jiahao Jiang (江佳浩), focused on embodied AI, vision-language-action models, world modeling, training systems, and robot learning.

## Local development

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
```

The static GitHub Pages site is exported to `dist/client/`.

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

The visual system is a quiet academic profile: a light-gray canvas, white information cards, compact publication rows, restrained lavender accents, and responsive three-column layout. It prioritizes reading and evidence over decorative effects.

## Publication thumbnail sources

- WSA₁: official repository `assets/overview.png`
- MiVLA: Figure 1 from the official arXiv HTML version
- InternVLA-A1.5: official project-page teaser
- Wheat segmentation: qualitative results from the official arXiv HTML version

The low-bit Transformer PTQ entry intentionally uses a text-only placeholder because no verified public project image is available.
