# Last Stop Brewing KY

Production-oriented Angular 22 and Cloudflare marketing website foundation. The
site includes Home, Beers, Food & Menu, About Us, Visit Us, and Contact Us features. Brewery
photography, history, menu items, beer records, and remaining unpublished
details are explicitly marked as placeholders until verified content is
supplied. Events are outside the approved initial scope.

## Architecture

```text
apps/
  web/              Angular 22 standalone application
  api/              Cloudflare Worker API runtime
libs/
  contracts/        Shared, transport-only TypeScript contracts
infrastructure/
  cloudflare/       Deployment guidance and production controls
docs/
  architecture/     Architecture and decision records
  implementation/   Local development and quality workflows
  security/         Threat model and security decisions
```

Features are lazy-loaded and own their route-level presentation. Reusable
content contracts and neutral infrastructure live in the core/shared boundaries.
The web client cannot import the API implementation. Core infrastructure cannot
import web features, and shared modules cannot depend on feature implementation.
See [Architecture](docs/architecture/overview.md) and the
[first decision record](docs/architecture/adr/0001-foundation.md).

## Application routes

| Route               | Purpose                                                                   |
| ------------------- | ------------------------------------------------------------------------- |
| `/age-verification` | Entry age-verification gate for the public site                           |
| `/`                 | Home, beer highlights, menu entry point, and visit call to action         |
| `/beers`            | Beer catalogue                                                            |
| `/menu`             | Food, beverage, and dietary-information structure                         |
| `/about`            | Brewery history, process, people, and community                           |
| `/contact`          | Contact form using a local/preview mock or configured production endpoint |
| `/visit`            | Location, hours, contact, directions, and accessibility                   |

All routes behind the public layout pass through the age-verification guard.
Verification is stored only in the browser for the current session. A safe
same-origin return URL is preserved through the verification flow.

## Prerequisites

- Node.js 24.15.0 (pinned in `.node-version` and CI)
- npm 11.12.1
- A Cloudflare account only if deploying; local development does not require one

## Start locally

```powershell
npm install
npm start
```

Open `http://localhost:4200`.

For the Worker:

```powershell
Copy-Item apps\api\.dev.vars.example apps\api\.dev.vars
npm run start:api
```

The local Worker listens on Wrangler's reported local URL and exposes
`GET /api/health`.

### Runtime configuration

The web app validates `apps/web/public/app-config.json` before Angular starts.
That file is public browser-delivered configuration and must never contain
secrets, credentials, tokens, or private keys.

| Setting                | Used by              | Purpose                                                                               |
| ---------------------- | -------------------- | ------------------------------------------------------------------------------------- |
| `APP_ENVIRONMENT`      | Cloudflare web build | Optional `preview` or `production` override; otherwise selected from the build branch |
| `APP_API_BASE_URL`     | Cloudflare web build | Public API base URL; defaults to same-origin `/api`                                   |
| `APP_SITE_URL`         | Production web build | Verified HTTPS site origin for canonical URLs and sitemap generation                  |
| `APP_CONTACT_ENDPOINT` | Production web build | Required absolute HTTPS contact endpoint                                              |
| `ENVIRONMENT`          | API Worker           | Environment label returned by the health endpoint                                     |
| `ALLOWED_ORIGINS`      | API Worker           | Comma-separated exact origins permitted by Worker CORS                                |

Local and preview contact submissions are simulated and are not delivered. To
exercise the contact error state locally, set `contact.mockFailure` to `true` in
`apps/web/public/app-config.json`, then restore it to `false` afterward. See
[Local development](docs/implementation/local-development.md) for details.

## Verify

```powershell
npm run format:check
npm run lint
npm run typecheck
npm run architecture:check
npm test
npm run build
npm run security:check
```

Run everything except the vulnerability audit with `npm run quality:check`.
Format files with `npm run format`.
GitHub Actions runs `quality:check` and `security:check` for pull requests and
pushes to `main` on Node.js 24.15.0.

## Cloudflare Workers Static Assets

No deployment is performed by this repository.

The repository includes a root `wrangler.jsonc` that serves the Angular browser
output through a Cloudflare Worker and a `.node-version` file matching the
supported Node runtime. Connect the GitHub repository to a Cloudflare Worker
with Workers Builds using:

- Framework preset: `None`
- Root directory: `/`
- Build command: `npm run build:web:cloudflare`
- Deploy command: `npx wrangler deploy`
- Preview command: `npx wrangler preview`
- Production branch: `main`
- Node version: `24.15.0`
- Install command: `npm ci`

The web asset Worker and API Worker are separate deployment boundaries. The
Workers Builds configuration above publishes only the static web Worker; deploy
the API independently with its configuration under `apps/api`.

The Worker reads `apps/web/dist/web/browser` from the root `wrangler.jsonc`.
Workers Static Assets applies the SPA fallback and the repository's `_headers`
configuration. The build reads the Workers Builds branch at build time to label
public runtime configuration as `production` or `preview`. Optionally set
`APP_API_BASE_URL` to a public, absolute API origin or a same-origin path. Set
`APP_SITE_URL` to the verified HTTPS production hostname to generate canonical
URLs, `sitemap.xml`, and the sitemap declaration in `robots.txt`. Production
contact submissions require `APP_CONTACT_ENDPOINT`; the build rejects a missing
or insecure endpoint and emits HTTP mode. Without an endpoint, use preview
deployments, which intentionally use the local mock and make no contact requests.
Without the site URL, canonical tags and the sitemap are intentionally omitted
rather than publishing incorrect URLs. Preview builds ignore `APP_SITE_URL` and
publish a `Disallow: /` robots policy. Never place secrets in public runtime
configuration. See [Cloudflare deployment](docs/implementation/cloudflare-deployment.md).

## API

The independently deployed Cloudflare Worker currently exposes:

- `GET /api/health`: JSON health response containing `ok`, `service`, and
  `environment`.
- `HEAD /api/health`: the same status and headers without a response body.
- `OPTIONS`: preflight for the exact origins in `ALLOWED_ORIGINS`.

Unknown paths return `404`, unsupported methods return `405` with an `Allow`
header, and errors use an RFC 9457-shaped `application/json` body. Shared web/API
contracts belong in `libs/contracts`; browser and Worker responses must still be
validated at their respective runtime trust boundaries.

## Security

The baseline includes a restrictive CSP, SPA security headers, safe runtime
configuration loading, centralized HTTP error normalization, exact-origin Worker
CORS, RFC 9457-style API errors, no browser credentials by default, and
dependency/architecture checks. HSTS, WAF, rate limiting, DNS, authentication, and
provider-specific authorization require explicit production decisions. See
[Security](docs/security/baseline.md).

## Content

Initial placeholder content is owned by its business feature under the
corresponding `data-access/` directory. Replace placeholders only with supplied
and approved brewery information. A future CMS adapter should map its validated
response into these typed feature contracts rather than allowing CMS details to
leak directly into presentation components.

## Future features and APIs

Add business capabilities under `apps/web/src/app/features/<feature>` with lazy
routes. Keep transport in feature data-access layers, runtime validation and
authorization in the Worker, and cross-application protocol types in
`libs/contracts`. Do not make CORS an access-control mechanism.
