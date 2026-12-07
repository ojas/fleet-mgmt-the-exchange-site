# FLEET MGMT GAZETTE

**All the news that’s fit to liquidate.** Surplus & Wanted, Volume I, No. 01 — December 2026.

A buildless newspaper for a deliberately selected public inventory. Asahi AJW supplies the web-native newspaper structure; sparse department-store advertising and illustrated retail circulars supply the two advertisement treatments. All prices, terms and wanted notices carry forward the approved public snapshot.

## Run and publish

Run `python3 -m http.server 8000` and open http://localhost:8000. No dependencies, build step, fonts, or framework. Vercel serves the repository root with Framework Preset **Other**, no build command, and default output directory. The connected main branch publishes to https://fm-exchange.vercel.app/.

## Files

- `index.html`: newspaper, front-page headlines, classifieds, listing dialog, and section navigation.
- `newspaper.css`: small shared layout sheet, reconstructed from Asahi's live DOM and computed CSS.
- `style.css`: Gazette type adjustments, sparse sidebar advertisement, illustrated inventory circular, responsive and print rules.
- `approved-copy/`: per-item public copy, facts and provenance; `publish-classifieds.mjs` regenerates public listing surfaces.
- `listings.js`: the generated approved public listing records, dialogs, search, copy, and print behavior.
- `assets/`: owner-supplied property photography and individually editable SVG illustrations. Photographs previously embedded as base64 now have ordinary cacheable URLs.
- `winter-residency.html`, `excess-inventory.html`, `plates.css`: two full-page, printable advertisements. Typography is HTML to wrap naturally; illustrations are SVG. No fixed SVG text coordinates.
- `examples/ref-asahi.html`: independent Asahi layout reference. See `examples/README.md` for measurements, attribution, and fidelity boundaries.

## Editorial workflow

The private inventory register is authoritative for ownership, asset status and transactions; this repository's approved-copy directory is authoritative for public asking prices, descriptions and advertising terms. CX22 is a retired publishing source, not a synchronization dependency. Generated pages are presentations, not independent records. Update the private register regularly. When asked to publish, compare against its latest records, select public-safe listings and images, verify prices and availability, update the issue date as appropriate, and review the change before merging. Never copy private notes, group links, financial records, or unrelated inventory into this repository. No automatic inventory synchronization or deployment credentials are required.

Edit the per-item Markdown records in [approved-copy/](approved-copy/README.md), then run `node publish-classifieds.mjs` and review the generated static pages. The seven furnishings/household asking prices total $6,960 in the current public-source snapshot. This excludes rent, property sales, Tacoma and wanted cars. Availability is subject to confirmation. All inquiries use `desk@ojas.net` with listing-specific subjects.

Property photography is supplied by the owner. SVGs are illustrative sketches, never actual-item photographs. Asahi branding and external source photography appear only in the clearly labeled, noindex reference example; the Gazette has no third-party asset dependencies.

## Catalog Press

See [catalog-press/README.md](catalog-press/README.md) for the reusable catalog workshop, design references, and first photographic furnishings spread. The gallery is linked from Gazette navigation. Generated HTML is checked in; the existing Vercel deployment remains buildless.
