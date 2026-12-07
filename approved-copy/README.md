# Approved public classified copy

One Markdown file per listing/offer. The JSON-compatible YAML front matter holds the stable ID, title, asking price, category, and approved asset and external listing links. The four copy sections are **Gazette**, **Full listing**, **Catalog** and **Circular**. Sources record public provenance. Prices appear once in front matter; do not embed them in prose unless necessary.

The private Quartermaster inventory is authoritative for ownership, availability and decisions. Keep drafts, alternate prices, private source links and unapproved content in the private Quartermaster staging area, not here: this repository is public. This directory is the approved public copy snapshot; it is not the staging area. The December 2026 import uses the user-supplied public classifieds export, not a verified live fetch. Asking prices and availability subject to confirmation.

Edit the relevant Markdown record and run `node publish-classifieds.mjs` from the repository root. Review the generated diff for the Gazette, listing details, circular and current catalog. Structural additions/removals require adjusting the publication selection and layouts; the script rejects unknown/missing IDs to avoid accidental omissions. The SV lease layout is editorially composed separately; reconcile its terms and special plate when they change. Vercel remains buildless.
