# PortfolioSite — design source

Exported from the Claude Design canvas "吳承翰 個人網站" on 2026-12-11.

## Structure
- `canvas.json` — canvas index: pages (artboards), frame sizes, order.
- `artboards/*.dc.html` — original design files (Design Component format: markup inside `<x-dc>`, page-level CSS/fonts inside `<helmet>`, an empty `Component` logic class; no runtime data bindings are used).
- `preview/*.html` — the same pages as plain, self-contained HTML (wrappers removed, links rewritten). Open `preview/index.html` in a browser to see the design. Use these as the visual reference.

## Pages
| Design file | Preview | Route | Sections |
|---|---|---|---|
| Home.dc.html | index.html | `/` | Nav · Hero (photo, name, role tags, intro, links) · 工作經歷 · 技能 · Footer |
| Experience.dc.html | experience.html | `/experience` | Nav · 專案與成效 header · 精選專案 cards · What I Do · Impact · Footer |
| Notes.dc.html | notes.html | `/notes` | Nav · 架構筆記 header · 4 groups of Excalidraw diagram cards · Footer |

## Design tokens
- Fonts: `Source Serif 4` (Latin) + `Noto Serif TC` (Chinese), Google Fonts.
- Text `#37352f`, muted `#6b6a66`, borders `#e9e9e7` / `#ededeb`, buttons border `#e0dfdc`, radius 6–10px.
- Tag colors (bg/text): blue `#e7f0f8/#1f4d7a`, green `#e8f1ec/#2b5c3f`, orange `#f8ece0/#7a4416`, pink `#f6e8ee/#7a2e4f`, neutral `#f1efe9/#5a5040`.
- Layout: content `max-width: 1180px`, fluid, sections wrap on narrow screens; touch targets ≥ 44px.

## Placeholders to wire up in code
- Elements marked `data-placeholder` (`data-picture-slot` in the .dc.html): profile photo and diagram thumbnails.
- Diagram cards on Notes: thumbnails should be SVGs exported from Excalidraw (with "Embed scene"), file names match the card labels (e.g. `Kafka.svg`). "放大檢視" should open a zoomable viewer.
- Links with `href="#"`: GitHub, LinkedIn, résumé PDF.
