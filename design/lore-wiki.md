# Traveller Wiki (encyclopedia)

Since v1.8.0 the Wiki is a separate page, wiki.html, built from the Mantic Portal (Warpath) wiki engine. The home screen Wiki button opens it; old #wiki links in index.html redirect to it. Its header has a Main Menu button back to index.html#home and the version with build time.

## Build

- tools/assemble.py builds index.html, then runs tools/twiki/build.py to write site/wiki.html with the same version.
- Run alone: `python3 -I tools/twiki/build.py site/wiki.html X.Y.Z`.
- wiki.tpl.html is a copy of mantic-portal src/wiki.tpl.html with: Traveller colours (dark only), centred tables and images, Main Menu button, CFG.kindList, CFG.gamesLabel/gameKind/loreLabel/facKind/credit, markdown tables in prose(), and every page title auto-linked.
- ar_card.js/css come along because the template references them; __ARDESC__ is filled with {}.

## Sources of pages

| Source | Kind | Notes |
| --- | --- | --- |
| twiki/editions_data.py | game (Editions) | One page per edition: history in our words, At a glance table, curated book lists, then every other title from pubs.json not already listed (numbered issues squashed into ranges) |
| twiki/pubs.json | - | Title lists per edition scraped from wiki.travellerrpg.com bibliography pages via Firecrawl (direct fetch is blocked) |
| twiki/*.txt | any | Hand-written pages, format below |
| tools/c10build.py SHIPS/CRAFT | vehicle | Core rulebook ships with stat tables and cropped art |
| tools/data/careers.js | career | Assignments, skill tables, ranks, mustering out (events and mishaps are not copied, the generator has them) |
| tools/lore/wiki/*.md | lore (Setting overviews) | The nine 1.7.0 lore topics |

## .txt page format

```
@@ Title
kind: species
aka: Alias one, Alias two
tag: short line shown on faction cards
img: p053-0.jpg | caption
src: Source one; Source two
---
Body: paragraphs, ## and ### headings, - bullets, **bold**, | markdown | tables |
```

Kinds: faction, lore, game, vehicle, species, career, event, person, place, group, item, book, topic. Every page needs a src (the template lists them as References). Titles must be unique (build stops on duplicate slugs).

## Adding supplements

When Ian uploads a supplement: summarise rules into the Rules chapters as before, and add setting material as new .txt pages (or extend existing ones), citing the supplement in src. Keep text in our own words.

## Search

The wiki has its own search box (as in the Warpath wiki). The Rules search stays out of the other app sections.
