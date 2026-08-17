# Handoff — commercialcleaningservicesmarineonsaintcroix.com

## Status: READY TO LAUNCH

Repo initialized, contact/lead forms wired to the CRM, UTM tracking added, placeholder
sweep clean, pushed to `origin/main`. Vercel is already connected to this GitHub repo
for auto-deploy on push — **one manual step remains before leads will actually reach the
CRM (see below).**

---

## What was done this session

1. **Git repo initialized and pushed.** Repo had zero commits; all 43 pages plus new
   files below are now on `origin/main`.
2. **Cleaned up a stray artifact**: an empty directory literally named
   `{about,contact,...}` was sitting in the project root — leftover from a failed shell
   brace-expansion (`mkdir {a,b,c}` typo) during the original build. Verified it
   contained zero files and removed it. Also removed a stray `__pycache__/`.
3. **Contact form API wired up** (see "Lead form integration" below).
4. **UTM tracking added** (see "UTM tracking" below).
5. **Placeholder/content sweep**: grepped for `{{`, `TODO`, `lorem ipsum`, stray
   `example.com` links, and outbound links to other domains — all clean, zero hits.
6. **New files added**: `api/lead.js`, `lead-form.js`, `vercel.json`, `package.json`,
   `.gitignore`, this file, and `CLAUDE.md`.

## Lead form integration

The CRM API docs (provided as a PDF) specify a `PushLead` endpoint requiring a Bearer
token. Since this is a static site with no server of its own, embedding that token in
client-side JS would expose it to anyone viewing page source or network requests.

**Solution:** a Vercel serverless function (`api/lead.js`) holds the token server-side.
The browser posts form data to `/api/lead` (same origin, no CORS issue in production);
the function attaches the Bearer token and forwards the request to
`https://thequotemasters.com/crm_api/api.php?action=push_lead`.

`lead-form.js` (loaded on all 31 pages that have a quote form) intercepts form submits,
builds the JSON payload, and shows an inline success/error message without a page
reload.

### ⚠️ Action required before this works in production

Set the following environment variable in the Vercel project (Project Settings →
Environment Variables → Production, Preview, and Development):

```
CRM_API_TOKEN=1684d39ae03b6dda7c3ebd7a53e2752e289e8f5dd898aed045c49573bfd068ab7a8994cfd055b0574a8032dae6aabb8996f23e7842f297352a417097ecc4e7f6
```

This token came from the CRM-QM API Documentation PDF you shared. It is **not** stored
anywhere in this repo — only the env var name (`CRM_API_TOKEN`) appears in code. Since
this token has now passed through chat/PDF form, consider asking the CRM team whether it
should be rotated once launch is confirmed stable.

Until this env var is set, form submissions will fail with a generic "Something went
wrong" message (the function returns HTTP 500 rather than silently succeeding).

### Testing note

Per your instructions, no automated test suite or CRM sandbox call was run against the
live `push_lead` endpoint — verify the first real submission manually (e.g. submit the
`/contact/` form yourself after the env var is set, then confirm the lead appears in the
CRM).

## UTM tracking

`lead-form.js` captures `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, and
`utm_content` from the landing page's query string into `sessionStorage` on first load,
persisting across internal navigation within the same visit. On form submit, these are
combined into a single string (`source / medium / campaign`, capped at 255 chars per the
CRM's field spec) and sent as `utm_source` in the CRM payload.

No tracking existed before this session — there was nothing to preserve or migrate.

## Production-readiness checklist

- [x] Git repo has commits and is pushed to `origin/main`
- [x] No placeholder/lorem ipsum content anywhere (grep-verified)
- [x] No outbound links to other portfolio domains (grep-verified)
- [x] Stray malformed directory and `__pycache__` removed
- [x] Contact/quote forms wired to CRM via secure serverless proxy
- [x] UTM capture implemented and attached to lead submissions
- [ ] **`CRM_API_TOKEN` env var set in Vercel** — do this before considering leads live
- [ ] Optional: rotate the CRM token given it passed through this conversation/PDF
- [ ] Optional: per QA.md open items — price bands, insurance certificate details, and
      per-domain tracking phone number were not supplied by the client; current copy
      correctly avoids fabricating any of these

See `QA.md` for the full original build QA report (page manifest, internal linking
rules, content constraints, tier notes).
