# QA Checklist — commercialcleaningservicesmarineonsaintcroix.com
Build date: 2025  
Theme: A — Direct & Operational (navy #0d2b45 / burnt orange #e85c2a)

---

## Page count and paths

- [x] **43 pages live, all paths match the manifest, no orphans**

Full path list (all return index.html under trailing-slash directories):
```
/
/about/
/contact/
/request-a-quote/
/pricing/
/our-process/
/why-choose-us/
/faq/
/insured-and-bonded/
/services/
/services/nightly-commercial-cleaning/
/services/floor-care/
/services/restroom-sanitation/
/service-areas/
/service-areas/scandia/
/service-areas/scandia/nightly-commercial-cleaning/
/service-areas/scandia/floor-care/
/service-areas/stillwater/
/service-areas/stillwater/nightly-commercial-cleaning/
/service-areas/stillwater/floor-care/
/service-areas/forest-lake/
/service-areas/forest-lake/nightly-commercial-cleaning/
/service-areas/forest-lake/floor-care/
/service-areas/hugo/
/service-areas/hugo/nightly-commercial-cleaning/
/service-areas/hugo/floor-care/
/service-areas/may-township/
/service-areas/may-township/nightly-commercial-cleaning/
/service-areas/may-township/floor-care/
/service-areas/lake-elmo/
/service-areas/lake-elmo/nightly-commercial-cleaning/
/service-areas/lake-elmo/floor-care/
/service-areas/withrow/
/service-areas/withrow/nightly-commercial-cleaning/
/service-areas/withrow/floor-care/
/service-areas/grant/
/service-areas/grant/nightly-commercial-cleaning/
/service-areas/grant/floor-care/
/resources/commercial-cleaning-cost/
/resources/how-to-switch-cleaning-companies/
/resources/scope-of-work-template/
/resources/insurance-and-bonding/
/resources/cleaning-frequency-guide/
```

---

## Hard rules

- [x] **Zero outbound links to any other portfolio domain** — verified by grep, 0 results
- [x] **No street address in copy, footer, or schema** — JSON-LD has no `address` field; footer uses service-area language only; `"No street address"` disclaimer appears in footer across all pages
- [x] **No GBP references, no map embeds pinned to a location**
- [x] **(866) 958-8773 on every page** — verified by grep, 0 pages missing
- [x] **ops@thequotemasters.com on every page** — verified by grep, 0 pages missing
- [x] **No testimonials, star ratings, or Review/AggregateRating schema** — verified by grep, 0 results
- [x] **"22 years" in header strapline, footer and homepage opening** — header strapline: "22 years in commercial cleaning"; footer: "In business for 22 years"; homepage opening paragraph: "We have served businesses in this corridor for 22 years"
- [x] **No `{{` tokens anywhere** — verified by grep, 0 results
- [x] **No invented credentials, reviews, prices, policy numbers or staff details** — pricing page uses "contact for quote" language; insured-and-bonded page uses plain prose without policy numbers; no testimonials or star ratings anywhere

---

## 25-mile radius check — all 8 towns

| Town | Approx distance | Within 25 mi? |
|---|---|---|
| Scandia | ~5 mi north | ✓ |
| Stillwater | ~8 mi south | ✓ |
| Forest Lake | ~12 mi northwest | ✓ |
| Hugo | ~15 mi west | ✓ |
| May Township | ~3 mi southwest | ✓ |
| Lake Elmo | ~18 mi southwest | ✓ |
| Withrow | ~4 mi north | ✓ |
| Grant | ~10 mi southwest | ✓ |

All 8 towns within 25-mile radius. ✓

---

## Town-specific facts (≥3 per town)

**Scandia:**
1. Scandinavian heritage corridor along Olinda Trail and Manning Avenue
2. Gammelgarden Museum on Olinda Trail anchors heritage tourism with seasonal foot traffic
3. Agricultural character with light industrial operations (equipment storage, small fleet maintenance, feed and supply distributors)
4. Five-month winter salt and sand season with notable tracking November–March

**Stillwater:**
1. Washington County seat with historic downtown along Main Street and South Main
2. Lakeview Hospital on Greeley Street anchors a medical and professional services cluster
3. Lift bridge corridor with tourist peak May–October driving higher-frequency cleaning needs
4. South Hill and Oak Park Heights commercial areas along Highway 36 (office/light industrial/logistics mix)

**Forest Lake:**
1. Broadway Avenue and Lake Street commercial corridors with professional offices and dental/medical practices
2. Forest Lake Area Schools campus and Washington County Public Works offices at county line drive government-adjacent professional tenants
3. Light industrial corridor along the railroad right-of-way north of downtown
4. Interstate 35 access at Forest Lake interchange brings logistics/distribution presence

**Hugo:**
1. Washington County city with significant light industrial development along Frenchman Road, 130th Street and Forest Boulevard
2. Distribution and warehousing operations represent a distinct cleaning category from suburban office parks
3. Population growth brought professional services (medical, dental, financial, legal) into Egg Lake Road commercial areas
4. Exposed rural-suburban character with pronounced winter maintenance demand

**May Township:**
1. Washington County township immediately adjacent to Marine on Saint Croix sharing the St. Croix River corridor
2. Commercial activity limited to SR-95 and County Road 4; professional services embedded in mixed-use or converted residential structures
3. Seasonal tourism traffic on SR-95 from river recreation (May–September peak)
4. Spring Creek drainage corridor creates ground-level moisture effects in spring in older buildings with slab foundations

**Lake Elmo:**
1. Washington County city with growing commercial corridor along Stillwater Boulevard and Lake Elmo Avenue from residential expansion
2. Lake Elmo Park Reserve creates recreational draw supporting recreation-adjacent retail
3. Proximity to Woodbury and Oakdale places it in east-metro commercial cleaning market but underserved by contractors focused on denser suburban areas
4. Multi-tenant strip commercial with common-area floor programs funded through CAM charges

**Withrow:**
1. Washington County township community along SR-95 with small commercial cluster serving rural area and river corridor
2. Seasonal tourism from St. Croix boating and recreation (May–September) creates peak activity for businesses on SR-95
3. Spring Creek drainage corridor creates spring thaw moisture effects in older commercial buildings
4. Businesses oriented to river recreation and hospitality, distinct from inland commercial uses

**Grant:**
1. Washington County township with commercial activity clustered along County Road 15 and Dellwood Road
2. No incorporated town centre — buildings distributed rather than clustered; contractors serving Grant typically hold Stillwater and Lake Elmo accounts simultaneously
3. Grant borders Stillwater to the south; Grant commercial corridor relies on the Stillwater-area workforce
4. Township character means professional office demand is low-density and dominated by financial services and property management

---

## Pricing and insurance

- [x] **Pricing page uses honest "contact for quote" language** — no fabricated ranges published; page explains the factors that move the number and directs to quote form
- [x] **`/insured-and-bonded/` uses plain prose** — describes coverage types (general liability, workers' comp, bonding) without inventing policy numbers, dollar amounts, or certificate IDs; states 22 years in business

---

## Internal linking (per spec)

- [x] **Home** links to: /about/, /contact/, /request-a-quote/, /pricing/, /our-process/, /why-choose-us/, /faq/, /insured-and-bonded/ (via footer and nav), /services/, /service-areas/, and all 3 service pages (via service grid)
- [x] **/service-areas/** links to all 8 town pages ✓
- [x] **Town pages** link to their 2 child pages (nightly + floor-care) and at most 2 adjacent towns:
  - Scandia → Withrow, Forest Lake
  - Stillwater → Grant, Lake Elmo
  - Forest Lake → Hugo, Scandia
  - Hugo → Forest Lake, Scandia
  - May Township → Stillwater, Grant
  - Lake Elmo → Stillwater, Grant
  - Withrow → Scandia, May Township
  - Grant → Stillwater, Lake Elmo
- [x] **Town × service pages** link up to town page and across to parent service page; nothing else
- [x] **Resource articles** link to /request-a-quote/ and one relevant service page each

---

## Meta descriptions

All meta descriptions written at 150–158 characters, leading with "Free quote in 60 seconds." ✓

---

## Files present

- [x] `sitemap.xml` — 43 URL entries, all with trailing slashes
- [x] `robots.txt` — allows all, references sitemap

---

## Theme rotation log update

| Domain | Theme used |
|---|---|
| churchcleaningscandia.com | B — Warm & Local |
| commercialcleaningservicesmarineonsaintcroix.com | A — Direct & Operational |
| *(next build)* | C or D |

---

## Tier note

**Tier 7 — Micro-market.** 700 residents, EMPTY-PACK with AI Overview, 4 directories in top 10. User confirmed full 43-page build (explicit override). The strongest demand for this domain will come from the Stillwater and Forest Lake service-area pages, not the home page. Cook window: 3–6 months from launch date. Log launch date when deployed.

---

## Known limitations / open items

1. **Price bands** — not supplied by client. Pricing page uses "contact for quote" language throughout. When client supplies local price bands, update `/pricing/` and all 16 town × service pages.
2. **Insurance certificate details** — not supplied. `/insured-and-bonded/` uses plain prose. No policy numbers or dollar amounts appear anywhere.
3. **Per-domain tracking number** — the build spec requires a unique DID per domain. The published phone in all pages is (866) 958-8773 per portfolio constants. Confirm with client whether a per-domain DID should be substituted before launch.
4. **Form handler** — all forms POST to `/request-a-quote/` with `method="post"`. A form backend (or third-party handler) must be configured before the site is live.
5. **Launch logging** — log the launch date to track the 3–6 month indexing window.
