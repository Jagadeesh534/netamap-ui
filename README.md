# NetaMap

Know who represents you.

A React and TypeScript prototype for exploring assembly constituencies in Andhra Pradesh. The demo covers 21 constituencies in Visakhapatnam, Guntur and NTR, with one fictional winner per seat for each of 2024, 2019, 2014, 2009 and 2004. The same geography is reused across election years. No result, representative, political party, verification date or case in the demo is a factual statement.

## Development

Use Node.js 22.19 or newer in the 22.x series and npm. Run from the project root.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. The default configuration runs locally without API credentials, an external tile service or a backend. A static production host must serve the files in `dist` at the origin root and rewrite unknown application paths to `/index.html` for browser history routing.

```sh
npm run typecheck
npm run lint
npm run build
npm run preview
npx playwright install chromium --only-shell
npm test
```

The tests reuse a running Vite server at http://localhost:5173 or start one on that port. They use Chromium with desktop and mobile viewport sizes. Use Ctrl+K or ⌘K for global search, arrows and Enter to select, and Escape to close. The map supports drag, pinch, wheel and reset. Tap or drag the mobile sheet handle to change its height. Theme, language and recent result URLs are stored in the browser. Telugu translates navigation and primary interface labels. Proper names, source material and parts of the sample records and charts remain in English.

## Source layout

- `src/App.tsx`, `src/main.tsx`, `src/routes` — application shell, providers, lazy routes and shared URLs.
- `src/components` — layout, D3 map, search dialog, Recharts views, breadcrumbs and controls.
- `src/features` and `src/pages` — geography, elections, representative profiles, finances, legal records and comparison.
- `src/types`, `src/services` — domain contracts, TanStack Query hooks, local adapter and Axios client.
- `src/store`, `src/styles`, `src/index.css` — Zustand state, component styles, design tokens and Tailwind.
- `src/data`, `src/assets/maps`, `public/maps`, `public/demo` — local geography metadata, map labels, boundaries, satellite texture and example records.
- `scripts/demo.mjs`, `tests` — deterministic sample data generator and browser checks.

Example journey — `/` → `/states/andhra-pradesh` → `/states/andhra-pradesh/districts/visakhapatnam` → `/constituencies/visakhapatnam-east` → `/representatives/visakhapatnam-east-2024?tab=legal`. Comparison choices and profile tabs have shareable URLs.

## Geography and attribution

These are simplified historical snapshots for exploration. They do not determine an address's electoral jurisdiction. Check current Survey of India and election authority publications before any live deployment.

| Local asset | Source and processing |
| --- | --- |
| public/maps/india.json | [Survey of India state and union territory layer](https://github.com/ramSeraph/indian_admin_boundaries/releases/tag/states), SOI_States.geojsonl.7z. The four small disputed-area features are retained separately from the 36 state and union territory search entries. |
| public/maps/districts.json | [LGD/BharatMaps](https://github.com/ramSeraph/indian_admin_boundaries/releases/tag/districts), LGD_Districts.geojsonl.7z, state_lgd 28. This December 2023 release has 26 Andhra Pradesh districts. The older SOI district layer in that collection lacked NTR. |
| public/maps/seats.json | [LGD/BharatMaps assembly layer](https://github.com/ramSeraph/indian_admin_boundaries/releases/tag/constituencies), LGD_Assembly_Constituencies.geojsonl.7z. Selected the 21 sample constituencies, normalized names including Bhimili to Bheemili and removed reservation suffixes from display names. This layer is independent of administrative districts. |
| public/maps/night.webp | [NASA Earth Observatory Black Marble 2016](https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/), 3 km color mosaic, Joshua Stevens, using Suomi NPP VIIRS data from Miguel Román, NASA Goddard Space Flight Center. Equirectangular crop 66–100° E, 4–40° N, converted to WebP and tinted for display. See [NASA media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/). No endorsement is implied. |

Credit to [DataMeet](https://datameet.org/), [ramSeraph](https://github.com/ramSeraph/indian_admin_boundaries), Survey of India and LGD/BharatMaps. The distributor [dedicates its rights under CC0 1.0 and requests attribution](https://github.com/ramSeraph/indianopenmaps/blob/main/DATA_LICENSE.md). This does not waive separate source or third-party rights. Retain attribution and check [Indian geospatial guidelines](https://dst.gov.in/sites/default/files/Final%20Approved%20Guidelines%20on%20Geospatial%20Data_0.pdf) and upstream terms for new data and distribution contexts.

To refresh, verify the upstream files, record the release dates and convert each layer to a WGS84 GeoJSON FeatureCollection of Polygon or MultiPolygon features. Retain stable, unique slug `properties.id` and human-readable `properties.name`. The current layers were simplified together within each file using Mapshaper Douglas–Peucker planar intervals of 0.022°, 0.003° and 0.0006° respectively, with keep-shapes and coordinate precision of 0.0001°. Display simplification loses small details. Validate topology against the source before using these shapes for analysis. Recompute interior label points for districts and constituencies in `src/assets/maps/labels.json` as longitude/latitude pairs, using the pole of inaccessibility of the largest polygon. Check callout placement after changing projections or the satellite extent.

## Changing data

Edit `src/data/geography.json` to organize seat IDs by primary district. The optional additionalDistricts list models overlapping constituencies such as Pendurthi. Keep assembly polygons whole. District navigation focuses on the three sample districts and a seat's main district supplies its default breadcrumb. The state panel shows the number of seats covered in the dataset.

Replace `public/demo/representatives.json` with records conforming to `Representative` in `src/types/index.ts`, or edit `scripts/demo.mjs` and `public/demo/proceedings.json` then run `npm run demo` to regenerate the file. Regeneration overwrites that JSON. Money is in lakh rupees. Store latest elections first, yearly performance in chronological order, and use unique URL-safe IDs. Use null for unavailable case data and an empty list for a known empty register. Source links in demo mode lead to the local fixtures. Never mix fictional allegations with real profiles.

## Spring Boot integration

Copy `.env.example` to `.env.local`. Set `VITE_USE_MOCK_DATA=false` and `VITE_API_BASE_URL=http://localhost:8080/api/v1` or use a same-origin reverse proxy for `/api/v1`. Restart Vite after changes. These variables are public. Keep secrets on the server. Configure CORS for the UI origin if necessary.

The Axios adapter in `src/services/api/index.ts` expects JSON bodies without a wrapper. Implement these GET endpoints relative to the API base.

| Path | Response |
| --- | --- |
| /states | State[] for covered states |
| /states/{id}/districts | District[] |
| /districts/{id}/constituencies | Constituency[] with all districtIds, primary first |
| /constituencies/{id}/representatives | Representative[] including winning election and financial summary fields used on lists and comparison |
| /representatives/{id} | Representative including performance and sources |
| /representatives/{id}/cases | LegalCase[] or null |
| /representatives/{id}/assets | FinancialDeclaration[] |
| /representatives/{id}/elections | ElectionResult[] |

The MVP reads Andhra Pradesh's directory once and caches it, then fetches individual records in detail on demand. Boundary files stay local in either mode. For national coverage add state-aware routes, paginated directory/search endpoints, runtime validation and an explicit cache invalidation policy. No Spring Boot service is included or needed for demo mode.
