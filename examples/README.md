# Asahi AJW reference

`ref-asahi.html` reconstructs https://www.asahi.com/ajw/ from its live HTML and computed CSS, inspected December 3, 2026 (US Central). Its shared `../newspaper.css` is an original, compact Grid implementation of the measured layout, rather than a copy of the site's large legacy stylesheet.

## Matched desktop measurements

Compared side by side in the same browser viewport. The main page width, columns, gutter, image size, font sizes, line heights and first category position were refined against the rendered source.

| Measurement | Source | Reference |
| --- | ---: | ---: |
| Page width | 1,000px | 1,000px |
| Main content | 660px | 660px |
| Sidebar | 300px | 300px |
| Column gap | 20px | 20px |
| Brief / lead columns | 220 / 440px | 220 / 440px |
| Lead image | 420 × 280px | 420 × 280px |
| Header height | 52px | 52px |
| Headline font / line height | 21.6 / 23.76px | 21.6 / 23.76px |
| Brief summary font / line height | 12.96 / 18.144px | 12.96 / 18.144px |
| Front-page block height | 584.344px | 584.344px |
| First section top (same viewport) | 710.531px | 710.547px |
| Brief headline heights | 95 / 71.25px | 95 / 71.25px |
| Brief summary heights | 113.75 / 150px | 113.75 / 150px |

These measurements establish layout fidelity, not an invented whole-page pixel similarity score. Original sample news copy takes the place of copied reporting. The changing 300 × 600 third-party advertisement is a labeled replacement. Social icons are simplified; interactive news widgets are static in the study. Lower sections retain the three-column story grids, eight horizontal Special rows, video cards, and thumbnail recommendations. Small-screen behavior is intentionally responsive; the Gazette slightly enlarges small type for readability.

## Sources and use

- Source page: https://www.asahi.com/ajw/
- Published stylesheet identified in its DOM: https://p.potaufeu.asahi.com/ajw/css/en-asahi-common2016.css
- The browser could inspect the live page and computed styles; direct stylesheet navigation was unavailable. No stylesheet download was used.
- Masthead and photographs belong to The Asahi Shimbun. They are external references confined to this noindex example, not redistributed assets or Gazette branding.
- No analytics, third-party ad code, account scripts, or news-feed synchronization.
