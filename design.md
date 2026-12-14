# Traveller Solo Companion - Design Index

Current version: 1.7.0 (2026-12-14). Read only the design/ file you need.

| File | Read when |
|---|---|
| design/architecture.md | Changing page layout, routing, nav, search, header |
| design/content-pipeline.md | Re-running OCR, fixing text/tables, art extraction, rebuilding index.html |
| design/data-format.md | Touching the embedded book JSON or page/chapter numbering |
| design/quick-reference.md | Editing the hand-curated Quick Reference tables |
| design/known-issues.md | Bug hunting, OCR quality problems |
| design/roadmap.md | Planning the next phase of the solo webapp |
| design/dice3d.md | Changing the 3D dice or calling them from other tools |
| design/chargen.md | Character generator, career data, chargen rules tables |
| design/lore-wiki.md | Traveller Wiki (wiki.html): build, page sources, page format, adding supplements |
| design/wiki-content.md | Rewritten rules chapters, lore files, career browser |
| design/changelog.md | Version history; add an entry on every update |

Rules for every update: no comments in code; bump version in `tools/assemble.py` call (`python3 tools/assemble.py site X.Y.Z`); version + build time show in the header (no splash screen); never publish full page scans or the PDFs; copy new index.html to the project files folder; push to github.com/ianmcgo/Traveller.
