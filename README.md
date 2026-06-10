# my-app

Monorepo bootstrapped with [Litebox Generator](https://github.com/hello-litebox/generator-litebox).

## Prerequisites

- Node.js >= 22.18.0
- Yarn >= 1.22.22

## Getting Started

```bash
git clone https://github.com/avalencia-litebox/test-generator
cd test-generator
yarn install
yarn dev
```

## Project Structure

```
my-app/
├── apps/
│   ├── front/            # Next.js frontend
│   ├── back/             # NestJS backend
│   ├── sanity/           # Sanity CMS
└── packages/
    └── eslint-config-custom/  # Shared ESLint config
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `yarn dev` | Start all apps in development mode |
| `yarn build` | Build all apps |
| `yarn lint` | Lint all apps |
| `yarn lint:fix` | Fix lint errors across all apps |
| `yarn commit` | Create a conventional commit (commitizen) |

## Apps

### Frontend — `apps/front`

Next.js app with TypeScript, ESLint, and next-secure-headers.

```bash
cd apps/front
yarn dev     # http://localhost:3000
```

### Backend — `apps/back`

NestJS app with TypeScript and dotenv.

```bash
cd apps/back
yarn dev     # http://localhost:8080
```

### CMS — `apps/sanity`

Sanity Studio CMS.

```bash
cd apps/sanity
yarn dev
```

## Environment Variables

See [SETUP_CHECKLIST.md](./SETUP_CHECKLIST.md) for all required environment variables and secrets.

## Commits

This project uses [Conventional Commits](https://www.conventionalcommits.org/). Run `yarn commit` to use the interactive prompt.
