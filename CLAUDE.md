# commercialcleaningservicesmarineonsaintcroix.com

Static 43-page local-SEO microsite for a commercial cleaning business serving Marine on
Saint Croix, MN and 8 surrounding Washington County towns. Deployed to Vercel (repo is
connected directly — pushes to `main` auto-deploy, no CLI needed).

## Structure

- Plain HTML/CSS, no framework, no build step. One shared `styles.css`.
- One Vercel serverless function: `api/lead.js` (Node, CommonJS).
- `lead-form.js` is a single vanilla-JS file loaded on every page that has a quote form;
  it intercepts form submits, captures UTM params, and posts JSON to `/api/lead`.
- Full QA/build notes and the page manifest live in `QA.md` — read that first for
  page-count, internal-linking rules, and known content constraints (no fabricated
  pricing, no reviews, no street address, etc).

## Lead form / CRM integration

- Forms POST-intercepted client-side, sent to `/api/lead` (same-origin serverless
  function), which forwards to the CRM (`thequotemasters.com/crm_api`) with the Bearer
  token attached server-side.
- **The CRM Bearer token must be set as the `CRM_API_TOKEN` environment variable in the
  Vercel project settings.** It is never present in any file in this repo. See
  `HANDSOFF.md` for the exact value to enter.
- Two form variants exist: the full form (name, business, phone, email, sqft, message)
  and a short "Quick Quote" form (name, phone, sqft) used on service/service-area pages.
  `api/lead.js` handles both — missing fields are sent as empty strings to the CRM.
- UTM params (`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`) are
  captured from the landing URL into `sessionStorage` on first page load and attached to
  whichever form the visitor eventually submits, even across page navigation within the
  same session.

## Conventions

- Every page's `</body>` closes with `<script src="/lead-form.js" defer></script>` if
  and only if that page contains a quote form. Keep new pages with forms consistent with
  this pattern.
- Do not hardcode the CRM token anywhere in HTML/JS — it must only ever live in the
  Vercel env var and be read server-side in `api/lead.js`.
- No testing is configured for this project (static microsite, no CLI/CI checks) —
  verify changes by opening pages directly and checking Vercel's deploy preview.
