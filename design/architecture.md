# Architecture

Single static page `index.html` plus `assets/`. No build step at runtime, no dependencies, works from GitHub Pages or a local file server.

## Files
- `index.html` generated from `tools/template.html` by `tools/assemble.py`. Placeholders: `__BOOK__` (JSON), `__QR__` (Quick Reference HTML), `__VERSION__`, `__BUILT__` (UTC ISO, shown in viewer's local time).
- `assets/images/pNNN-K.jpg` art cropped from book page NNN.

## UI regions
- `#title` overlay: cover art, version, build date. Skipped once per session (sessionStorage `in`) or when a hash is present. Logo click reopens it.
- `header`: logo, search box (`/` focuses, Esc clears).
- `nav`: Play (Quick Reference, Dice Roller), Rulebook chapters with collapsible heading lists, Browse (Art Gallery).
- `main`: one view at a time.

## Routes (location.hash)
| Hash | View |
|---|---|
| `#qr` or empty | Quick Reference (`<template id="qr">`) |
| `#dice` | Dice roller (2D/1D/3D/4D/6D/D66, DM, target, Boon/Bane, Effect label, log) |
| `#front` | Pages 0-2 |
| `#c{i}` / `#c{i}/{anchorId}` | Chapter i, optionally scroll to heading id `p{page}-{n}` or page block `pg{page}` |
| `#gallery` | All extracted art |

## Behaviours
- Links with class `pl` and `data-p` jump to a book page (`goPage`).
- Search: whole-word-ish substring match over each page's plain text `t`; all terms must match; pages whose headings contain all terms rank +50. Top 80 shown. Clicking a result keeps terms highlighted with `<mark>` in the chapter view.
- Images in `.arts`, `.gal` open the lightbox `#lb`.
- Mobile (<900px): nav slides in via the hamburger.

## Style
Dark theme, orange `--or #f26a21` accents to match the book's chapter tabs, light-blue `--bl` for sub-headings.

- No splash screen: the app opens on the Quick Reference. The header logo shows `v{VERSION} · {build time}` (`#hver`); clicking the logo returns to Quick Reference.
- Full page scans are deliberately not published (Ian's choice, v1.1.1). Only the cropped art in `assets/images` is shipped.
- Style rules (Ian, v1.1.4): never show page numbers in headings, nav or link text; link to sections by name; cite source pages only in a `.src` line at the end of a block. Centre table text and images where possible.
- Routes (v1.3.0): `#home` (default) home screen; `#rules`/`#qr` Quick Reference; `#c{i}[/{section-id}]`; `#gallery`; `#chargen`; `#dice`; `#wiki` (under construction). body.nonav hides the sidebar outside Rules.
- Never use browser alert/prompt/confirm: all popups are in-app overlays (Ian, v1.3.0).
