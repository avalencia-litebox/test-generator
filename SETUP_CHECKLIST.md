# Setup Checklist — my-app

Complete these steps before going live.

---

## 1. Repository

- [x] Remote set to https://github.com/avalencia-litebox/test-generator
- [ ] Protect `main` branch (require PR reviews)
- [ ] Add team members with appropriate roles

---

## 2. GitHub Secrets

Add these in **Settings → Secrets and variables → Actions**.

### General
| Secret | Description |
|--------|-------------|
| `NPM_TOKEN` | NPM token if publishing private packages |


### Next.js (Vercel)
| Secret | Description |
|--------|-------------|
| `VERCEL_TOKEN` | Vercel API token |
| `VERCEL_ORG_ID` | Vercel organization ID |
| `VERCEL_PROJECT_ID` | Vercel project ID for the frontend |



### NestJS
| Secret | Description |
|--------|-------------|
| `PORT` | Server port (default: 8080) |
| `NODE_ENV` | `production` |





### Sanity
| Secret | Description |
|--------|-------------|
| `SANITY_API_TOKEN` | Sanity API token (Editor or Deploy Studio role) |
| `SANITY_WEBHOOK_SECRET` | Secret for validating Sanity webhooks |
| `SANITY_AUTH_TOKEN` | Token used by the Sanity CLI in CI (deploy studio, schema migrations) |

> Generate tokens at https://www.sanity.io/manage → your project → **API → Tokens**.
> For CI deployments use the **Deploy Studio** role; for content edits use **Editor**.


---

## 3. Vercel Environment Variables

Add these in your **Vercel project → Settings → Environment Variables**.


### Next.js
| Variable | Environment | Description |
|----------|-------------|-------------|
| `NODE_ENV` | Production | `production` |



### NestJS (if deployed on Vercel)
| Variable | Environment | Description |
|----------|-------------|-------------|
| `PORT` | All | Server port |
| `NODE_ENV` | Production | `production` |





### Sanity (env vars for Next.js frontend)
| Variable | Environment | Description |
|----------|-------------|-------------|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | All | Sanity project ID (from `sanity manage`) |
| `NEXT_PUBLIC_SANITY_DATASET` | All | Dataset name (e.g. `production`) |
| `SANITY_API_TOKEN` | All | Server-side Sanity token |
| `SANITY_WEBHOOK_SECRET` | All | Webhook validation secret |



### PostHog
| Variable | Environment | Description |
|----------|-------------|-------------|
| `NEXT_PUBLIC_POSTHOG_KEY` | All | PostHog project API key |
| `NEXT_PUBLIC_POSTHOG_HOST` | All | PostHog host (default: `https://app.posthog.com`) |


---

## 4. Local Development

- [ ] Create a `.env` file in each app and fill values (see sections above)
- [ ] Run `yarn install` from the root
- [ ] Run `yarn dev` and verify all apps start correctly


### Sanity: CLI setup notes

The generator runs `sanity init` non-interactively when you provide a project mode + token.

- **New project**: requires a token with **org-level** permissions. Create one at `sanity.io/manage → Organization → API`. If the token only has project scope, `--create-project` fails — create the project manually first, then re-run choosing **existing**.
- **Existing project**: grab the project ID from the URL `sanity.io/manage/personal/project/<id>` or from `sanity projects list`.
- **Token in CI**: set `SANITY_AUTH_TOKEN` as an env var instead of pasting in the prompt:
  ```bash
  export SANITY_AUTH_TOKEN=sk...
  yarn run:dev
  ```
- **Skip automation**: pick `interactive` in the prompt to fall back to the official `sanity init` wizard (opens browser for login).
- **Run the studio**:
  ```bash
  cd apps/sanity && yarn dev
  ```




---

## 5. Pre-launch

- [ ] All environment variables set in Vercel / hosting provider
- [ ] CI/CD pipeline passing
- [ ] Custom domain configured
- [ ] SSL certificate active
- [ ] Error monitoring configured (e.g. Sentry)
- [ ] Uptime monitoring configured (e.g. UptimeRobot)
- [ ] Review `developer-checklist.md` in the frontend app
