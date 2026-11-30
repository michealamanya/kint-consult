# KINT Consult website

First implementation of KINT’s corporate website: Next.js App Router, TypeScript, Tailwind CSS, self-hosted Manrope and Newsreader fonts, and a restrained editorial design. The repository was initially empty; see [the audit and plan](docs/IMPLEMENTATION.md).

## Local development

Node 20.9+ (Node 22 LTS recommended).

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. On Windows, use `Copy-Item .env.example .env.local` and `npm.cmd` if PowerShell blocks npm scripts.

Development uses `.next-dev/dev`; production uses `.next`. These separate outputs
let production verification run without replacing the dev server's compiled files.
After switching from an older cached build, hard-refresh the open tab once
(`Ctrl+Shift+R`). If the dev server has not restarted after a config change, restart
`npm run dev`. The hydration regression check can run against development with
`QA_BASE_URL=http://localhost:3000 npx playwright test tests/browser/hydration.spec.ts`
(in PowerShell, set `$env:QA_BASE_URL='http://localhost:3000'` first).

## Validation

```sh
npm test
npm run typecheck
npm run build
npm start
npm run test:browser
```

Browser tests use installed Chrome by default, or `QA_BROWSER=msedge`. They expect a production server at localhost:3000 and draft contact mode. Set `QA_BASE_URL` to change the address. Screenshots and failure traces are written to ignored `.qa/`. Browser coverage includes mobile navigation, accessibility with axe, narrow-screen overflow, contact drafts, all sitemap routes and contact API rejection paths. Run Lighthouse against a production build separately; no scores are assumed.

## Content and configuration

- `src/data/site.ts`: company configuration, navigation, industries, services, intelligence areas, enquiry topics and deferred content collections.
- `src/data/insights.ts`: original explanatory perspectives; approve editorial copy before publication.
- `src/components`: shared layout, homepage sections, diagram and form.
- `src/app`: core pages, generated topic routes, SEO and server contact endpoint.
- `src/app/site.css`: the whole design system in one file: colour, type and spacing tokens, layout, buttons, cards, header and footer, page patterns, forms, motion and responsive rules. Scroll reveals (`data-reveal`) start hidden only once JavaScript has run, fall back to visible after 2.5s, and are disabled for reduced-motion users.
- `src/components/home-sections.tsx`: homepage sections (hero with KINT Accounts preview, services, KINT Accounts spotlight, industries, process, insights).
- `src/app/kint-accounts/page.tsx`: KINT Accounts product page with SoftwareApplication and FAQ structured data. The sign-in address comes from `NEXT_PUBLIC_ACCOUNTS_URL`.
- `src/components/neural-background.tsx`: the hero's live canvas network, capped at 30fps, paused offscreen and still for reduced-motion users.
- `src/components/brand-visual.tsx`, `src/components/icons.tsx`: photos and stroke icons. `public/images/kint-mark.png` is the gold mark cut from the supplied logo.

The current contact details supplied by KINT are `admin@kintconsult.com` and `0740470116`. Public environment settings can override them. Addresses, leadership, social URLs, clients, case studies and vacancies remain unpopulated until confirmed. The website and contact email use `kintconsult.com`. The geographic copy describes strategic focus; it does not assert a registered office or delivered client work. Shared header/footer branding uses the supplied logo retained in `public/images/kint-logo.jpg`. Browser and Apple touch icons render the actual gold symbol from that source image, preserving its appearance and cropping away the small wordmark for legibility.

Current services and developing intelligence products are explicitly distinguished. No authenticated application, live intelligence dataset or subscription is implied. A future platform URL is reserved in company config but is not linked before a real destination exists. Projects and careers have safe empty states; partners has a dedicated invitation page. Leadership profiles remain withheld until verified details and permissions are supplied.

## Enquiry delivery

Default mode creates a local text draft and does not transmit personal information. Configure Microsoft 365 Graph credentials (or a server-only HTTPS `CONTACT_WEBHOOK_URL` and bearer `CONTACT_WEBHOOK_TOKEN`) to enable delivery. See [activation and operations](deploy/OPERATIONS.md). Production also requires both Turnstile keys. The receiver must durably accept the JSON enquiry before replying with 2xx. Do not use a webhook that acknowledges before queuing or saving the request.

The server checks origin, content type, payload size, field lengths, allowed topics, privacy acknowledgement, honeypot, an in-memory per-email throttle and production Turnstile verification. It times out upstream calls and does not log enquiry content or credentials. Configure a reverse-proxy IP throttle as well. Multiple application replicas need shared rate-limit storage. Review receiver access, retention, privacy wording and real delivery end-to-end before enabling the form publicly. Receiver timeouts can mean delivery is uncertain; the interface reports uncertainty and retains the form.

Public environment variables are compiled into the browser bundle; set them before building and rebuild when changed. Secrets stay server-only and must be supplied at runtime. Never commit `.env.local`.

## Linux / Hetzner deployment

Follow [the Nginx hosting guide](deploy/HOSTING.md). Use your existing Nginx installation to proxy HTTPS requests to the standalone Node application on `127.0.0.1:3000`. The supplied `deploy/kint-consult.service` runs it under systemd with automatic restart and boot startup.

Upload the source to the server, configure `.env.production`, then run `npm ci` and `npm run build` there. Install the service unit, adapt the domain's Nginx configuration, validate with `nginx -t` and reload Nginx. Docker Compose is available as an alternative application runner.

Set the final public URL before building. The website can run with email/telephone contact and local draft enquiries; live form delivery needs a configured mail transport and Turnstile settings described above.

## Public launch review

See [the Phase 1 requirements review](docs/REQUIREMENTS-REVIEW.md) for the supplied Version 1.0 brief. The application now includes advisory services, required supporting pages, editable insights/services/company purpose, filtering, Microsoft 365 transport, references, analytics preferences and operational checks. Mail credentials, editorial authentication/permissions, company policy approval and real server acceptance still need configuration and evidence. A successful build or hosting configuration does not establish launch acceptance.

Confirm corporate details, brand treatment, article approval, photograph rights/suitability and privacy/retention arrangements. Validate canonical domain, sitemap, HTTPS, receiver delivery, mobile layouts, keyboard navigation and deployed performance. The source includes security headers; CSP permits Next.js inline bootstrap scripts and the optional Turnstile widget. Consider a nonce-based policy if stricter CSP is required. Docker and Nginx examples are deployment foundations, not a claim of a verified live deployment.

## Staff publishing and existing-host activation

Use `/admin` for the configured Decap editor. Without a repository and OAuth endpoint it explains that setup is pending. Run `npm run content:check` before every release. Draft/scheduled visibility is evaluated by the public site. See [the operations guide](deploy/OPERATIONS.md) for editorial review, Microsoft 365, privacy preferences, staging, monitoring, backups and handover. GitHub Actions verifies changes and can package a Linux standalone release; it does not automatically upload to your existing server.
