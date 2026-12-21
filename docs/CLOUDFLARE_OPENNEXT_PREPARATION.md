# Coach Rise — Cloudflare OpenNext Preparation Guide

**Date:** 2026-12-21  
**Project:** Coach Rise — Beyond the Fog (`coach-rise-studio`)  
**Worker Name:** `coach-rise-pro`  
**Confirmed Production Domain:** `coachrisepro.com` (`https://coachrisepro.com`)  
**Deployment Status:** Locally Verified in Real Cloudflare Workers Runtime (`workerd`) — **NOT YET PUBLICLY DEPLOYED**

---

## 1. Installed Versions & Compatibility

| Package | Installed Version | Purpose |
| :--- | :--- | :--- |
| `next` | `15.5.31` | Updated 2 patch versions (`15.5.29` → `15.5.31`) strictly to satisfy `@opennextjs/cloudflare@1.21.2` peer dependency (`>=15.5.31 <16`). |
| `react` / `react-dom` | `19.3.1` | Preserved unchanged. |
| `@opennextjs/cloudflare` | `1.21.2` | Official OpenNext adapter transforming Next.js App Router + `/api/inquiry` into `.open-next/worker.js` and `.open-next/assets`. |
| `wrangler` (devDependency) | `4.176.1` | Cloudflare Workers CLI & local `workerd` runtime preview. |
| Node.js (local) | `v24.21.0` | Satisfies `wrangler` engine requirement (`>=22.19.0`). |

### Compatibility Notes
- **`open-next.config.ts` filename requirement:** `@opennextjs/cloudflare@1.21.2` strictly requires the root config file to be named `open-next.config.ts` (rejecting `.mjs`). The file contains 3 lines of pure JS syntax compiled internally by OpenNext via `esbuild`; **no `typescript` dependency, no `tsconfig.json`, and no `.ts`/`.tsx` application code were added**.
- **Windows build warning:** OpenNext prints a standard informational warning recommending WSL on Windows. The build and local `workerd` preview both completed cleanly on Windows with zero runtime errors, though Linux/WSL or Cloudflare CI is recommended for final production builds if convenient.

---

## 2. Configuration Files Created / Modified

- **[wrangler.jsonc](file:///c:/Users/R.F/.gemini/antigravity/scratch/coach-rise-studio/wrangler.jsonc):**
  - `name`: `"coach-rise-pro"` (unique project-specific Worker name).
  - `main`: `".open-next/worker.js"`.
  - `compatibility_date`: `"2025-12-01"`.
  - `compatibility_flags`: `["nodejs_compat", "global_fetch_strictly_public"]`.
  - `assets`: `{ "directory": ".open-next/assets", "binding": "ASSETS" }`.
  - `services`: `[{ "binding": "WORKER_SELF_REFERENCE", "service": "coach-rise-pro" }]`.
  - `observability`: `{ "enabled": true }`.
  - `vars`: `{ "SITE_URL": "https://coachrisepro.com" }` (non-secret canonical URL only; **no secrets in `wrangler.jsonc`**).
- **[open-next.config.ts](file:///c:/Users/R.F/.gemini/antigravity/scratch/coach-rise-studio/open-next.config.ts):** Minimal `defineCloudflareConfig()`.
- **[next.config.mjs](file:///c:/Users/R.F/.gemini/antigravity/scratch/coach-rise-studio/next.config.mjs):** Added `initOpenNextCloudflareForDev()` and set `images: { unoptimized: true }` while preserving `outputFileTracingRoot: __dirname`.
- **[.gitignore](file:///c:/Users/R.F/.gemini/antigravity/scratch/coach-rise-studio/.gitignore):** Excluded `.dev.vars`, `.dev.vars.*`, `/.open-next/`, and `/.wrangler/` alongside `.env*` (`!.env.example`).
- **[.env.example](file:///c:/Users/R.F/.gemini/antigravity/scratch/coach-rise-studio/.env.example):** Documented `SITE_URL=https://coachrisepro.com` alongside safe Telegram placeholders.
- **Local-only untracked files:** `.env.local` (added `SITE_URL=https://coachrisepro.com`, preserved existing Telegram credentials) and `.dev.vars` (mirrors local Telegram vars for Wrangler local preview, ignored by Git).

---

## 3. Package Scripts Added ([package.json](file:///c:/Users/R.F/.gemini/antigravity/scratch/coach-rise-studio/package.json))

All existing scripts (`dev`, `build`, `start`, `lint`) are preserved. Added:
- `"cf:build": "opennextjs-cloudflare build"`
- `"cf:preview": "opennextjs-cloudflare preview"`
- `"preview": "opennextjs-cloudflare build && opennextjs-cloudflare preview"`
- `"cf:deploy": "opennextjs-cloudflare build && opennextjs-cloudflare deploy"` *(for the future authorized deployment phase only)*

---

## 4. Production Domain & Image Strategy

- **Production Domain (`SITE_URL=https://coachrisepro.com`):**
  - Confirmed in the local Worker preview:
    - `<link rel="canonical" href="https://coachrisepro.com">`
    - `<meta property="og:url" content="https://coachrisepro.com">`
    - JSON-LD `Organization.url`: `"https://coachrisepro.com"`
    - `/robots.txt`: `Disallow: /api/` + `Sitemap: https://coachrisepro.com/sitemap.xml`
    - `/sitemap.xml`: `<loc>https://coachrisepro.com</loc>`
  - **Expected behavior during initial `workers.dev` launch:** Because `SITE_URL` is pre-configured to `https://coachrisepro.com`, canonical/sitemap URLs will point to `https://coachrisepro.com` even while testing on `coach-rise-pro.<account>.workers.dev`, preventing search engines from indexing the temporary `workers.dev` URL as canonical.
- **Image Strategy (`images: { unoptimized: true }`):**
  - Zero-cost initial strategy requiring no Cloudflare Images binding or paid add-on.
  - All 7 static assets (`logo-cr-tight.png`, `hero-condensation-twilight.webp`, `personal-trainer-coaching.jpg`, `gym-studio.jpg`, `wellness-coaching.jpg`, `health-clinic.jpg`) are already pre-sized/prepared and verified returning `HTTP 200` in the Worker preview with zero broken images.

---

## 5. Secrets & Rate-Limiting Requirements

### Production Secrets (Set During Deployment — Never Committed)
Run once after authenticating Wrangler (`npx wrangler login`):
```bash
npx wrangler secret put TELEGRAM_BOT_TOKEN
npx wrangler secret put TELEGRAM_CHAT_ID
```
*(Or configure via Cloudflare Dashboard → Workers & Pages → `coach-rise-pro` → Settings → Variables and Secrets.)*

### Production Rate Limiting for `POST /api/inquiry`
- **Current Limitation:** `lib/rateLimit.js` uses an in-memory `Map` (`5` requests / `10` minutes / IP). It works inside a single isolate (verified `HTTP 429` in local preview), **but does not share state across Cloudflare Worker isolates, global POPs, or cold starts.**
- **Recommended Production Protection (Manual Cloudflare Configuration):**
  - **Option A (Free/Low-Cost Zone-Level — once `coachrisepro.com` is on Cloudflare DNS):** Configure a **Cloudflare WAF Rate Limiting Rule** in Security → WAF → Rate limiting rules:
    - **Match:** `URI Path equals /api/inquiry` AND `Request Method equals POST`
    - **Characteristics:** IP Address (note: `app/api/inquiry/route.js` also reads `cf-connecting-ip` first)
    - **Threshold:** e.g. `5` requests per `10` seconds (Cloudflare Free plan supports 1 rate-limiting rule with a `10`-second period and `Block` action for `10` seconds; paid plans support longer windows like `10` minutes).
    - **Note:** Zone WAF rules apply once traffic routes through your custom domain (`coachrisepro.com`), not on the raw `workers.dev` subdomain.
  - **Option B (Optional Future Persistent App-Level Upgrade if spam scales):** Cloudflare Turnstile (free widget + server verify) or a Cloudflare KV / Durable Object counter (not provisioned in this phase).

---

## 6. Local Cloudflare Worker Preview Verification Results

- **OpenNext Build (`npm run cf:build`):** Exited `0`; compiled Next.js `15.5.31` in `30.7s`, bundled `.open-next/worker.js` and `.open-next/assets`.
- **Secret Leak Scan (`.next/static` + `.open-next/assets`):** `token=0`, `chatId=0`.
- **Worker Runtime Checks (`http://127.0.0.1:8787` via `npx wrangler dev --port 8787`):** `8/8` passed:
  - `GET /` (`200`, canonical `https://coachrisepro.com`, `og:url`, `twitter:card`, JSON-LD `url`).
  - `GET /robots.txt` (`200`, `Disallow: /api/`, `Sitemap: https://coachrisepro.com/sitemap.xml`).
  - `GET /sitemap.xml` (`200`, `<loc>https://coachrisepro.com</loc>`).
  - `POST /api/inquiry` (`415` non-JSON + `Cache-Control: no-store`, `413` >16 KB, `400` invalid fields, `400` honeypot, `429` rate limit on 6th request — zero live Telegram messages sent).
- **8-Viewport Browser QA (`http://localhost:8787`):** `375×812`, `390×844`, `430×932`, `680×900`, `720×900`, `768×1024`, `1024×768`, `1440×900` — `0px` horizontal overflow, all 7 images & 3 fonts `HTTP 200`, mobile drawer open/close OK, fixed `06 / 06` 3D carousel verified cleanly at `720×900`, desktop blueprint & FAQ toggle OK, `0` console errors, `0` hydration errors, `0` failed requests (`21/21` OK).

---

## 7. Exact Manual Deployment Steps (Next Authorized Phase)

1. Authenticate Wrangler: `npx wrangler login`
2. Deploy Worker to `workers.dev` first: `npm run cf:deploy`
3. Upload server-side secrets:
   - `npx wrangler secret put TELEGRAM_BOT_TOKEN`
   - `npx wrangler secret put TELEGRAM_CHAT_ID`
4. Verify live `workers.dev` URL (homepage, assets, `/robots.txt`, `/sitemap.xml`, and **one** real inquiry submission confirming `@coachriseBot` delivery).
5. **Custom Domain Connection (Later Step):**
   - In Cloudflare Dashboard → Workers & Pages → `coach-rise-pro` → Settings → Domains & Routes → Add Custom Domain `coachrisepro.com` (and optionally redirect `www.coachrisepro.com` → `https://coachrisepro.com`).
   - Add the Cloudflare WAF Rate Limiting Rule for `POST /api/inquiry` under `coachrisepro.com` → Security → WAF.
   - Re-verify `https://coachrisepro.com`, SSL/HTTPS, canonical metadata, `/robots.txt`, `/sitemap.xml`, and one live inquiry submission.
