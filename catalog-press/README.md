# Catalog Press

A small publishing workshop within Fleet Mgmt. Develop reusable editorial treatments for the same curated merchandise, using the public listing snapshot as source data. No database, dependency installation, or framework.

## Open

- [Gallery](index.html)
- [A Roomful of Possibilities](roomful.html) — first catalog spread; December 2026.
- [Historical design vocabulary](references/README.md)

## Edit and publish

`catalogs/roomful.json` selects existing listing IDs and supplies callout numbers. The prices, titles and catalog copy are taken from the generated public `../listings.js` records by the optional local Node script (`node catalog-press/build.mjs` from the repository root). `templates/wishbook.html` and `catalog.css` define the presentation; `roomful.html` is the generated, committed deliverable. Serve the repository root with `python3 -m http.server 8000`. Vercel needs no build step. Print the spread in landscape or save it using the browser print dialog.

For new editions: review the current approved listings; select only public-safe photos and copy; check every callout and item; regenerate and inspect at desktop, mobile and print sizes; commit the output. Do not automatically publish private inventory. Update all existing sales surfaces when an approved item's status changes.

## Fidelity and attribution

The first spread uses existing Gazette photo crops of the actual vintage sofa and industrial table. Original photoshoot credited to Danny Batista per the owner. Other items are represented by the existing explicitly labeled SVG sketches, not imagined photographs. Only these seven existing sale records are included. No invented dimensions, product conditions, discounts, inventory or retailer branding. See the approved-copy records for source-reported product details. Other objects pictured are not advertised for sale. New full-resolution photo files and generated concept imagery are not included in this public repository; verify permission and accurate copy before publishing additional assets.

This is an initial working catalog template and gallery, not a general-purpose layout engine. The other three styles reuse the existing Fleet Mgmt pages.
