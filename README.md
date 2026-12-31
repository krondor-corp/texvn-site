# texvn-site

The one-page site for **texvn** (τεχνη, *tech•ne*): tasks and context for people and their agents.

A static Next.js export, deployed to GitHub Pages on every push to `main`.

## Development

```bash
pnpm install
pnpm dev     # http://localhost:3001
pnpm check   # Biome lint + format
pnpm types   # type check
pnpm build   # static export to out/
```

No secrets are needed.

## Where things are

- `src/lib/site.ts`: the name, Greek form, pronunciation, gloss, tagline, contact email and URL. A rename starts and ends here.
- `app/globals.css`: the theme, copied token for token from the mojo workspace's theme (light and dark, radius 0). Keep it in step.
- `app/page.tsx`: the page. `app/components/`: nav, contact button, the issue → merge diagram.
- Fonts: Inter and JetBrains Mono through `next/font` (Latin and Greek), downloaded at build time.

## Deploying

`.github/workflows/pages.yml` builds and deploys to Pages. One-time setup in the repo's settings: **Pages → Source: GitHub Actions**.
Without a custom domain the site is at `https://krondor-corp.github.io/texvn-site/` (the workflow sets the base path).
For `texvn.sh`: add the domain under Pages settings and point DNS at GitHub Pages; the base path then becomes empty by itself.
