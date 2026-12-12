# PortfolioSite — design source

Exported from the Claude Design canvas "吳承翰 個人網站" on 2026-12-12 (design v3).

## Structure
- `canvas.json` — canvas index: pages (artboards), frame sizes, order.
- `artboards/*.dc.html` — original design files (Design Component format: markup inside `<x-dc>`, page-level CSS/fonts inside `<helmet>`, logic class at the bottom). Image paths point to `../assets/`.
- `preview/*.html` — the same pages as plain, self-contained HTML (wrappers removed, links rewritten). Open `preview/index.html` in a browser. Use these as the visual reference.
- `assets/` — images used by the design:
  - `course-match.png`, `expense-tracker.png`, `task-management.png` — Side Projects card screenshots (real content: copy to `public/` for the site).
  - `kafka-diagram.png` — sample diagram for the viewer design only (the site uses `public/diagrams/*.svg`).

## Pages
| Design file | Preview | Route | Sections |
|---|---|---|---|
| Home.dc.html | index.html | `/` | Nav · Hero (photo, name, role tags, intro) · 工作經歷 · 技能 · Links row · Footer |
| Experience.dc.html | experience.html | `/experience` | Nav · 工作專案與成效 header (icon and title on one line) · 精選專案 cards · What I Do · Impact · Footer |
| Notes.dc.html | notes.html | `/notes` | Nav · 系統設計筆記 header (icon and title on one line) · diagram card groups · Footer |
| NotesViewer.dc.html | notes-viewer.html | overlay on `/notes` | Full-screen diagram viewer: title bar with 關閉, grey stage, diagram centred, zoom toolbar bottom-left (− / percent = fit / +) |
| SideProjects.dc.html | side-projects.html | `/side-projects` (new) | Nav · Side Projects header · 3 project cards · Footer |

Nav (all pages): 首頁 · 工作專案與成效 · 系統設計筆記 · Side Projects — the new 4th item and the renamed 2nd item apply to every page.

The viewer artboard documents the viewer already implemented in `components/app/DiagramPanZoom.tsx`; pan (drag, wheel) and pinch/⌘-wheel zoom are code-only.

## Side Projects data
| Order | Title | Demo URL | Screenshot | 架構圖 button |
|---|---|---|---|---|
| 1 | Course Match | https://course-demo.shunikit.com/ | course-match.png | yes → CourseMatch diagram on /notes |
| 2 | Expense Tracker | https://app.shunikit.com/ | expense-tracker.png | yes → ExpenseTracker-DevSecOps diagram on /notes |
| 3 | Task Management | https://pm.shunikit.com/ | task-management.png | no |

Card: screenshot (16:10, cover, anchored top-left) linking to the demo in a new tab · title · one-line description · demo host · buttons Demo (new tab) / GitHub (`href="#"`, URL still missing) / 架構圖.

## Design tokens
- Fonts: `Source Serif 4` (Latin) + `Noto Serif TC` (Chinese), Google Fonts.
- Text `#37352f`, muted `#6b6a66`, borders `#e9e9e7` / `#ededeb`, button border `#e0dfdc`, viewer stage `#f4f3f1`, radius 6–10px.
- Tag colors (bg/text): blue `#e7f0f8/#1f4d7a`, green `#e8f1ec/#2b5c3f`, orange `#f8ece0/#7a4416`, pink `#f6e8ee/#7a2e4f`, neutral `#f1efe9/#5a5040`.
- Layout: content `max-width: 1180px`, fluid, sections wrap on narrow screens; touch targets ≥ 44px.

## Placeholders
- `data-placeholder` (`data-picture-slot` in the .dc.html): profile photo and diagram thumbnails.
- Links with `href="#"`: GitHub (Home links row and Side Projects cards), LinkedIn, résumé PDF.
