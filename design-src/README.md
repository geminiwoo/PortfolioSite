# PortfolioSite — design source

Exported from the Claude Design canvas "吳承翰 個人網站" on 2026-12-12 (design v2).

## Structure
- `canvas.json` — canvas index: pages (artboards), frame sizes, order.
- `artboards/*.dc.html` — original design files (Design Component format: markup inside `<x-dc>`, page-level CSS/fonts inside `<helmet>`, logic class at the bottom).
- `preview/*.html` — the same pages as plain, self-contained HTML (wrappers removed, links rewritten). Open `preview/index.html` in a browser. Use these as the visual reference.
- `assets/kafka-diagram.png` — sample diagram shown in the viewer design only (the site uses `public/diagrams/*.svg`).

## Pages
| Design file | Preview | Route | Sections |
|---|---|---|---|
| Home.dc.html | index.html | `/` | Nav · Hero (photo, name, role tags, intro) · 工作經歷 (period and tenure on one line) · 技能 · Links row · Footer |
| Experience.dc.html | experience.html | `/experience` | Nav · 專案與成效 header (icon and title on one line) · 精選專案 cards · What I Do · Impact · Footer |
| Notes.dc.html | notes.html | `/notes` | Nav · 系統設計筆記 header (icon and title on one line) · diagram card groups · Footer |
| NotesViewer.dc.html | notes-viewer.html | overlay on `/notes` | Full-screen diagram viewer: title bar with 關閉, grey stage, diagram centred, zoom toolbar bottom-left (− / percent = fit / +) |

The viewer artboard documents the viewer already implemented in `components/app/DiagramPanZoom.tsx`; pan (drag, wheel) and pinch/⌘-wheel zoom are code-only and not shown in the design.

## Design tokens
- Fonts: `Source Serif 4` (Latin) + `Noto Serif TC` (Chinese), Google Fonts.
- Text `#37352f`, muted `#6b6a66`, borders `#e9e9e7` / `#ededeb`, button border `#e0dfdc`, viewer stage `#f4f3f1`, radius 6–10px.
- Tag colors (bg/text): blue `#e7f0f8/#1f4d7a`, green `#e8f1ec/#2b5c3f`, orange `#f8ece0/#7a4416`, pink `#f6e8ee/#7a2e4f`, neutral `#f1efe9/#5a5040`.
- Layout: content `max-width: 1180px`, fluid, sections wrap on narrow screens; touch targets ≥ 44px.

## Placeholders
- `data-placeholder` (`data-picture-slot` in the .dc.html): profile photo and diagram thumbnails.
- Links with `href="#"`: GitHub, LinkedIn, résumé PDF.
