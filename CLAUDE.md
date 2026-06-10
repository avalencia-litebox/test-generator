# CLAUDE.md

## Project

`my-app` — Turborepo monorepo.

## Apps

- **apps/front** — Next.js (TypeScript). Dev: `http://localhost:3000`
- **apps/back** — NestJS (TypeScript). Dev: `http://localhost:8080`
- **apps/sanity** — Sanity Studio
- **packages/eslint-config-custom** — Shared ESLint config

## Common Commands

```bash
yarn dev          # start all apps
yarn build        # build all apps
yarn lint         # lint all apps
yarn lint:fix     # fix lint errors
yarn commit       # conventional commit prompt
```

## Architecture

- Monorepo: Turborepo + Yarn workspaces
- Commits: Conventional Commits (commitlint + husky)
- Linting: ESLint shared via `packages/eslint-config-custom`
- Frontend: Next.js with `next-secure-headers` enforcing security headers
- Backend: NestJS, env vars loaded via `dotenv`

## Environment Variables

See `SETUP_CHECKLIST.md` for all required env vars per app.
