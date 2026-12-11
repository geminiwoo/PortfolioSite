# PortfolioSite

**語言：所有 session 的回覆一律使用繁體中文。**

Personal site of 吳承翰 (Cheng-Han Wu). Next.js (App Router) + TypeScript, plain CSS, statically rendered.

- Routes: `/` (app/page.tsx), `/experience`, `/notes`
- Content (all copy and lists): `lib/content.ts`
- Assets: profile photo at `public/profile.jpg`, Excalidraw SVG exports in `public/diagrams/` (file names as in `lib/content.ts`). Missing files fall back to the design's placeholders, resolved at build time.

## Design → Code

Design imports follow the `design-to-code` skill.

- Design source: `design-src/` (one `.dc.html` per artboard in `design-src/artboards/`, plain-HTML previews in `design-src/preview/`), tags `design-vN`
- Change list: `design-src/CHANGES.md`
- Presentation layer: `components/design/` and `app/globals.css` (one marked block per page)
- Integration layer: `components/app/` (containers; `lib/content.ts` holds the data they pass down)
- Checks: `npx tsc --noEmit`, `npx next build`
- Behaviour workflow: no spec or ticket process yet. A design change that implies new behaviour (new data, actions, routes) is written up as a short list and agreed with the owner before any code.
