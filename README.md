# Agentic Systems Website

Official customer website for **Agentic Systems**, deployed to GitHub Pages under the NexaPulse organization at:

`https://nexapulsestudio.github.io/Agentic-website/`

## Development

```bash
npm install
npm run dev
```

## Verification & Build

```bash
npm run lint
npx --yes tsx --test src/utils/releases.test.ts src/utils/docsSearch.test.ts src/utils/router.test.ts src/utils/compatibility.test.ts
VITE_BASE_PATH=/Agentic-website/ npm run build
```

## Deployment

Pushes to `main` automatically trigger `.github/workflows/deploy.yml` to type-check, test, build with `/Agentic-website/` base path, and publish `./dist` to GitHub Pages.

Windows application releases and downloadable assets are queried live from `nexapulsestudio/Agentic-dashboard` via GitHub Releases.
