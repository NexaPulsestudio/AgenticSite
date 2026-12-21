# Agentic Systems Website

The customer-facing website for Agentic Systems: product information, user documentation, FAQs, download status, and release notes.

**Repository:** [laptopperson4-source/AgenticSite](https://github.com/laptopperson4-source/AgenticSite)  
**Expected default GitHub Pages URL:** https://laptopperson4-source.github.io/AgenticSite/

## Local development

This repository uses Bun and the committed `bun.lock` lockfile.

```bash
bun install --frozen-lockfile
bun run dev
```

## Verification

```bash
bun run lint
bun x tsx --test src/utils/docsSearch.test.ts src/utils/router.test.ts src/utils/compatibility.test.ts
bun run build
```

## Deployment

A push to `main` runs `.github/workflows/deploy.yml`. It installs the exact locked dependencies, type-checks the project, runs unit tests, builds with the `/AgenticSite/` base path, and deploys `dist/` to GitHub Pages.

The repository's GitHub Pages setting must use **GitHub Actions** as its build and deployment source.

## Product release status

No public Agentic Systems desktop release is currently published. The Downloads and Releases pages show that status and do not link to private source repositories or unverified binaries. Add verified release assets and a public release source before enabling customer downloads.
