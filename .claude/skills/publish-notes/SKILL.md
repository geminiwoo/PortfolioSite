---
name: publish-notes
description: Publish updated Excalidraw notes from iCloud System Design/ to the Notes page (export SVG, thumbnails, content.ts, PR).
disable-model-invocation: true
---

# Publish notes

Brings the owner's Excalidraw notes (iCloud `System Design/`) onto `/notes`. The excluded folders live in `EXCLUDE` in `scripts/diagram-export.mjs`; that script is the source of truth for which notes count.

## 1. Survey

Run `node scripts/diagram-export.mjs --list`. Each line is one of:

- `update`: a note already on the site, edited since its SVG.
- `new`: a note with no SVG yet.
- `orphan`: an SVG on the site with no note of that name. Pair each orphan with a likely `new` line: that pair is a **rename**.

For every `new` note, read its text elements (title, first few texts, element count) so you can describe it. A note with only a handful of elements, or mostly prose paragraphs, may be a draft.

Done when every line has a description and every orphan has a suspected rename partner or "deleted?".

## 2. Confirm with the owner

Show one table (file, modified, update/new/orphan, what it is) and ask, in one message:

- Which notes go live (flag likely drafts).
- Each suspected rename: old name → new name, or deleted.
- For each new note: card title and group (one of `diagramGroups` in `lib/content.ts`), with your proposal.
- For notes under `Interview/`: confirm they carry no employer or client names. Grep the note for any name the owner has asked to remove before.

Wait for the answer. Nothing is exported before it.

## 3. Export and wire up

1. `node scripts/diagram-export.mjs <Name> ...` with the confirmed notes (no names = everything from the survey).
2. Renames: delete the old `public/diagrams/<Old>.svg`, and replace `<Old>.svg` everywhere in `lib/content.ts` (`diagramGroups` and any project's `diagram:` field). Deletions: remove the SVG and its entries.
3. `node scripts/diagram-thumbs.mjs` (regenerates every thumbnail).
4. Add the new entries to `diagramGroups` with the confirmed titles and groups.
5. Look at every new or changed thumbnail (convert the `.webp` with `sips -s format png` and view it). A blank or broken card is a fault; text too small to read on a text-heavy note is expected.
6. `npx tsc --noEmit` and `npx next build` pass.

Done when every confirmed note has an SVG, a thumbnail, and exactly one `lib/content.ts` entry, no orphan is left (`--list` prints none), and both checks pass.

## 4. Ship

Pushing to `main` deploys to shunikit.com, so this goes through a PR:

1. Branch `notes/<YYYY-MM-DD>`, commit the SVGs, thumbnails and `lib/content.ts` (message lists added / updated / renamed notes).
2. Ask the owner before pushing; then push and open the PR with `gh pr create`.
3. Give the PR link. The owner merges; the merge deploys.
