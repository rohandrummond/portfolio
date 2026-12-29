# Portfolio 🥸

🔗 [rohandrummond.co.nz](https://www.rohandrummond.co.nz)

**Currently being rebuilt**

- The live site is still the placeholder from `main`
- This branch is the start of the new site and only runs locally
- The previous version is intact on the [`archive`](https://github.com/rohandrummond/portfolio/tree/archive) branch

## Tech stack ⚙️

**Frontend**

- Vite
- React
- Tailwind CSS
- Base UI

**Infrastructure**

- AWS Amplify
- Amazon Route 53

## Local setup 💻

You need:

- Node.js 24 or later
- [pnpm](https://pnpm.io/installation). Any recent version switches to 12.31.0, pinned by
  `packageManager` in `package.json`

Install the packages, then the browser the tests use:

```sh
pnpm install
pnpm exec playwright install chromium
```

| Command | What it does |
|---|---|
| `pnpm dev` | Runs the app locally and prints its URL |
| `pnpm build` | Builds the app into `dist/` |
| `pnpm preview` | Serves the last build locally |
| `pnpm check` | Checks types, lint and formatting, then builds and tests the app |
| `pnpm format` | Rewrites files to the formatting `pnpm check` expects |

- `pnpm test` uses the last build, which may be out of date. Trust `pnpm check`, which builds first
- Stop a running `pnpm preview` before `pnpm test` or `pnpm check`. They use the same port

## Deployment ☁️

Hosted on AWS Amplify with automatic deployments triggered by pushes to the main branch on GitHub.

- Amplify handles build, deploy, and CDN distribution
- Route 53 manages the custom domain and DNS routing
