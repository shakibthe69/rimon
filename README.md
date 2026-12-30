# A Royal Proposal — Rimon ❤️ Sejuti

A cinematic, interactive romantic proposal website built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

## Media Assets

Place your media files inside `public/assets/` using these exact filenames:

- `public/assets/music.mpeg` (background music)
- `public/assets/vedio.mp4` (proposal video)

All paths use Vite's `import.meta.env.BASE_URL` so they work both locally and on GitHub Pages subpaths.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to GitHub Pages (Free)

This repository includes `.github/workflows/deploy.yml` and uses `base: './'` in `vite.config.ts` so it works on any repository name or custom domain.

1. Initialize Git (if not already done) and push to a GitHub repository on the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Royal Proposal website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```
2. Open your repository on GitHub → **Settings** → **Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The workflow will build and publish your site automatically at `https://<your-username>.github.io/<your-repo-name>/`.
