# COACH RISE — Project Inquiry Form & Telegram Delivery Specification

**Section:** Section 08 — Project Inquiry (`#inquiry`)  
**API Endpoint:** `POST /api/inquiry` (`src/app/api/inquiry/route.js`)  
**Conversion Mode:** Direct inquiry submission (no booking calendar, no Google Sheets, no CRM dashboard in v1).

---

## 1. Final Form Schema (6 Required Fields + 1 Optional Field)

| # | Field Label | Field Key | Input Type / Control | Status | Placeholder / Notes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **Full Name** | `fullName` | `text` (`autoComplete="name"`) | **Required** | `Your full name` |
| 2 | **Business Name** | `businessName` | `text` (`autoComplete="organization"`) | **Required** | `Your brand, gym, or clinic name` |
| 3 | **Email Address** | `email` | `email` (`autoComplete="email"`) | **Required** | `you@yourbusiness.com` |
| 4 | **Business Type** | `businessType` | Accessible `<select>` | **Required** | Select one of 7 approved categories |
| 5 | **Mobile / WhatsApp Number** | `phone` (`countryIso`, `callingCode`, `nationalNumber`, `e164`) | **Unified Country Selector + `tel` input** | **Required** | Country selector + local mobile number |
| 6 | **Instagram Profile** | `instagram` | `text` (`autoComplete="off"`) | **Required** | `@yourusername` |
| 7 | **Project Description** | `projectDescription` | `<textarea>` (4 rows) | **Optional** | `Tell us briefly about your business, goals, or what you have in mind...` |

### Approved `Business Type` Options
1. `Personal Trainer / Fitness Coach`
2. `Online Coaching Business`
3. `Gym / Fitness Center`
4. `Fitness / Sports Studio`
5. `Wellness Business`
6. `Health Clinic`
7. `Other`

---

## 2. Mobile / WhatsApp Number — Unified Country Selector & Validation

### Visual & Interaction Architecture
- **Single Unified Control:** The country calling-code selector and the mobile number input live inside **one shared bordered container** with a unified `focus-within` Cobalt ring — never as two disconnected inputs.
  - Visual pattern: `[ Country Selector (+Code) ▾ | Mobile number input ]`
- **No Forced US Default:** Do not assume every visitor is in the United States and never hardcode `+1` as the only option. If no reliable country default is selected, display an explicit unselected state (`Code ▾` / `Select country`) and require the user to choose their country before submitting.
- **Country Selector Popover / Listbox:**
  - Displays country flag (where supported) + ISO code + country name + international calling code (e.g., `AE · United Arab Emirates (+971)`). Showing the 2-letter ISO code alongside the flag guarantees crisp legibility on Windows browsers where native flag emojis may render as regional letters.
  - Includes an instant **search input** inside the dropdown supporting filtering by **country name** (`United Kingdom`), **ISO code** (`GB`), or **calling code** (`+44` or `44`).
  - Constrained height (`max-h-64`, smooth internal scrolling, `overscroll-contain`) so the list never becomes an unmanageable dropdown.
  - Full **keyboard accessibility** (`ArrowDown`, `ArrowUp`, `Enter`, `Escape`, `role="listbox"`, `aria-expanded`, `aria-activedescendant`) and comfortable **`>= 48px` touch rows** on mobile.

### Validation & Normalization Library
- **Approved Dependency:** **`libphonenumber-js`** (`libphonenumber-js/min` metadata bundle, ~15 KB gzipped, zero sub-dependencies, runs identically on client and server).
- **Country Dataset:** Derived directly from `libphonenumber-js` (`getCountries()` + `getCountryCallingCode()`) paired with `Intl.DisplayNames(['en'], { type: 'region' })` (with a lightweight static fallback map for deterministic SSR/hydration).
- **Validation Rules (Client + Server):**
  1. Both `countryIso` and `nationalNumber` must be non-empty.
  2. Strip spaces, hyphens, and parentheses. If a user pastes a number that already begins with `+<callingCode>`, detect and handle it cleanly without double-prepending the calling code.
  3. Parse using `parsePhoneNumberFromString(cleanedInput, countryIso)`.
  4. Verify `parsed.isValid()` (and confirm parsed country calling code matches the selected calling code) without rejecting legitimate international mobile numbers.
  5. Normalize to **E.164** (e.g., `+447911123456`) and preserve `{ countryIso, callingCode, nationalNumber, e164 }` in the submitted payload.
  6. Show clear, actionable inline messages (e.g., *"Please select your country code."* / *"Please enter a valid mobile number for the selected country."*).

---

## 3. Instagram Profile — Mandatory Validation & Normalization

- **Mandatory:** Cannot be empty.
- **Accepted User Inputs:**
  - Plain username: `coach.alex`
  - Handle with `@`: `@coach.alex`
  - Full or partial profile URL: `https://www.instagram.com/coach.alex/`, `instagram.com/coach.alex?igsh=...`, `http://instagr.am/coach.alex`
- **Parsing & Validation Rules (Client + Server):**
  1. Trim whitespace.
  2. If input matches an Instagram URL regex (`^(?:https?:\/\/)?(?:www\.)?(?:instagram\.com|instagr\.am)\/([A-Za-z0-9._]+)\/?(?:\?.*)?$`), extract group 1.
  3. Otherwise strip a single leading `@`.
  4. Reject reserved non-profile paths (`p`, `reel`, `reels`, `stories`, `explore`, `direct`, `accounts`, `tv`).
  5. Validate handle format: 1–30 characters, `[A-Za-z0-9._]`, cannot start or end with `.`, cannot contain consecutive periods `..`.
- **Normalized Output:**
  - `handle`: `@username` (lowercased)
  - `url`: `https://www.instagram.com/username/`

---

## 4. UX, Accessibility & State Behavior

- Explicit `<label htmlFor="...">` elements for every field (never placeholder-only labels).
- Inline error messages linked via `aria-describedby` and `aria-invalid="true"`.
- Preserves all entered values when validation or network submission fails.
- Disables submit button and shows a clear loading state (`Sending Inquiry...`) while in flight to prevent duplicate submissions.
- **Honest Success Contract:** The success confirmation UI is rendered **only** after `POST /api/inquiry` returns HTTP `200` with `{ ok: true, delivered: true }`.
- **Honest Error State:** If credentials are missing or Telegram delivery fails, displays a clear, calm, user-friendly error message while preserving all entered form values. Never shows a fake success screen.

---

## 5. Server-Side Telegram Delivery Architecture (`/api/inquiry`)

### Environment Variables (Server-Only)
- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`
- Documented in `.env.example` with placeholder values only. Never exposed to browser JS.

### Security, Validation & Spam Protection
1. **Strict Server-Side Re-Validation:** Re-validates all 6 required fields (`fullName`, `businessName`, `email`, `businessType`, `phone` via `libphonenumber-js`, `instagram`) and optional `projectDescription` (max length capped, e.g., 2,000 chars).
2. **Sanitization:** Trims whitespace, strips control characters, and HTML-escapes all interpolated values before sending to Telegram (`parse_mode: "HTML"`).
3. **Honeypot Field:** Hidden non-labeled field (`companyWebsite`) invisible to assistive technology (`aria-hidden="true"`, `tabIndex={-1}`). If populated by a bot, silently reject with HTTP `400` without calling Telegram.
4. **Rate Limiting Architecture:**
   - Implemented behind a clean async adapter (`src/lib/rateLimit.js`).
   - *Development / Single-Instance Fallback:* In-memory sliding window per client IP (e.g., 5 requests per 10 minutes).
   - *Production Multi-Instance / Serverless Requirement:* In-memory maps do **not** share state across serverless functions or multiple containers. Production deployment must configure a distributed store (recommended: **Upstash Redis** via `@upstash/ratelimit` or edge WAF rate limiting via Cloudflare / Vercel Firewall) — documented clearly in `src/lib/rateLimit.js` and `PROJECT_CONTEXT.md`.
5. **Privacy-Safe Logging:** Never log raw PII (email, phone, full message) to production server logs; log only structured error codes and status metadata.

### Telegram Message Format (`parse_mode: "HTML"`)
```text
New Project Inquiry — Coach Rise

Full Name: {fullName}
Business Name: {businessName}
Email: {email}
Business Type: {businessType}
Mobile / WhatsApp: {e164} ({countryIso} +{callingCode})
Instagram: @{handle} (https://www.instagram.com/{handle}/)
Project Description: {projectDescription or "Not provided"}

Submitted: {ISO 8601 UTC timestamp}
```

### Delivery Error Handling
- Calls `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage` with an `8000ms` `AbortController` timeout.
- Missing environment variables → returns HTTP `503` `{ ok: false, code: "SERVICE_UNCONFIGURED", message: "The inquiry service is temporarily unavailable. Please try again later or reach out via Instagram." }`.
- Telegram API non-2xx / network timeout → returns HTTP `502` `{ ok: false, code: "DELIVERY_FAILED", message: "We couldn't deliver your inquiry right now. Your details are still here—please try again in a moment." }`.
- Confirmed Telegram `200 OK` → returns HTTP `200` `{ ok: true, delivered: true }`.
- Architecture keeps delivery logic isolated in `src/lib/telegram.js` so optional database/backup persistence can be added in a future version without changing the frontend contract.
