# FLEET MGMT / Surplus & Wanted

A static, magazine-inspired classified advertising site. December 2026 is Volume I, No. 01.

## Local preview

Run `python3 -m http.server 8000` from the repository and open http://localhost:8000. No build or dependencies. Import into Vercel with Framework Preset **Other**, no build command, root directory `.` and default output directory.

## Publishing workflow

The private inventory register is authoritative; this repository is an intentionally curated public snapshot, not a mirror. Update the private register regularly. When asked to publish, compare against its latest records, select public-safe listings and images, verify prices and availability, update the issue date as appropriate, and review the change before merging. Never copy private notes, group links, financial records, or unrelated inventory into this repository. No automatic synchronization or deployment credentials are required.

`index.html` contains the editorial layout, `style.css` the presentation and print styles, and `listings.js` the listing details and interactions. Update both the visible card and corresponding listing record when editing an ad. Property photos are supplied by the owner; other illustrations are explicitly placeholders. Prices are asking prices, not realized proceeds. Inquiries route directly to desk@ojas.net, with listing-specific email subjects.

## Special plates

`winter-residency.html` and `excess-inventory.html` are standalone, printable HTML pages with editable inline SVG artwork. Both are linked from the issue page. When publishing an updated issue, reconcile their duplicated listing copy and prices against the approved inventory snapshot. Artwork is illustrative. Both plates include direct email inquiries.
