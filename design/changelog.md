# Changelog

## 1.8.0 - 2026-12-14
- New Traveller Wiki (wiki.html) modelled on the Warpath wiki: 201 pages with index, search, auto-links, references and card lists.
- Editions: a page for each of 10 editions (Classic to Mongoose 2nd Edition) with history and book lists (core, supplements, adventures, modules, magazines, plus every other title the Traveller Wiki lists).
- Encyclopedia: 36 ships and small craft, 19 aliens and peoples, 14 careers, 17 history pages with a timeline, 16 people, 22 places, 10 interstellar powers, 16 organisations, 17 technology pages, 12 books and a fiction list.
- Home Wiki button opens the new wiki; the old in-app lore pages moved into it as Setting overviews.

## 1.7.0 - 2026-12-14
- Lore Wiki replaces the under-construction page: 9 illustrated topics (Charted Space, Aliens, Psionics, Starships and Jump, Ship Classes, Vehicles, Worlds/Starports/Law, Creatures, People and Society) with previous/next links.
- Yacht (21 tons) and lab ship (3 tons) cargo added to the ship benefits; quirk Military 2 is -1 Hull as printed.

## 1.6.0 - 2026-12-14
- Introduction (4 sections), Psionics (9 incl. Psion career), Trade (6 incl. full D66 trade goods and price tables) and World and Universe Creation (13 incl. government, culture, law, sentencing, starports, tech level, trade codes) rewritten as summaries. All 14 chapters are now summaries.
- OCR page text removed from index.html (file 1.9 MB to 0.55 MB) and tools/ocr removed from the repo. Front Matter link removed.
- Lore saved to tools/lore/setting.md.

## 1.5.1 - 2026-12-14
- Spacecraft Construction (7 sections) and Common Spacecraft (18 sections: shipyards, outdated ships and quirks, comparison tables, a page per starship with art, small craft) rewritten as summaries.
- Spacecraft quirk 2 (Military) corrected to -1 Hull.

## 1.5.0 - 2026-12-14
- Vehicles (7 sections incl. catalogue and critical hit table), Spacecraft Operations (14 sections incl. running costs, D66 space encounters, salvage, jump, passengers, sensors, software, security, computed travel times) and Space Combat (10 sections incl. missiles, dogfights, boarding) rewritten as summaries.
- Lore saved to tools/lore/spacecraft.md.

## 1.4.1 - 2026-12-14
- Rules chapters rewritten as summaries: Combat (8 sections), Encounters and Dangers (15 sections, including D66 tables for quick characters, quirks, patrons, missions, targets, opposition and starport/rural/urban encounters) and Equipment (18 sections, tables generated from the shop catalogue).
- Lore from Encounters and Dangers saved to tools/lore/encounters.md.

## 1.4.0 - 2026-12-14
- Equipment catalogue: 235 items in 17 categories (armour, augments, comms, computers, software, medical, sensors, survival, toolkits, melee, slug, energy, grenades, heavy weapons, explosives, armour and weapon options) built from tools/eqsrc by tools/eqbuild.py into data/equipment.js.
- Shop on the finished Traveller screen: filter by category, max TL and search; buy, return (full refund) or sell (half). Cash, carried mass and carry limit (STR + END + Athletics) shown; armour counts at a quarter of its mass when worn.
- Equipment appears on the sheet, printed sheet and .json save.

## 1.3.3 - 2026-12-14
- Save a Traveller as .json (final sheet and roster) and load one back with Load .json.
- Reloading the page restores the Traveller you were on: an unfinished one resumes automatically, a finished one reopens. Edits to a finished Traveller save automatically.
- Print history: prints the sheet plus every roll and event from creation.
- Ship benefits create a ship record with full stats, mortgage progress (25% per roll), the far trader / safari ship alternatives, automatic 1D Spacecraft Quirks rolls and a Roll a quirk button. Ship data appears on the sheet, the printed sheet and the history print.

## 1.3.2 - 2026-12-14
- Dice overlay shows the table result for every table roll (events, life/unusual events, mishaps, injuries, skill tables, cash, benefits, draft, ageing) before the event panel and options.
- Pass/fail rolls show their outcome (qualification, survival, commission, advancement with the new rank and bonus, education, transfers).
- Pre-career event 7 now shows "Life Event" before the Life Event roll.
- Removed leftover book page references from career and rules data.

## 1.3.1 - 2026-12-14
- 3D dice on by default for every chargen roll (untick "Roll with 3D dice" to turn off); each roll waits for Confirm.
- Dice overlay header shows what is being rolled for and the target needed; flavour HUD text removed; general Dice Roller rolls show no header.
- Search bar and sidebar menu button only show in the Rules section.

## 1.3.0 - 2026-12-14
- Home screen with Character Generator, Rules, Wiki (under construction) and Dice Roller; Main Menu button in the header and sidebar everywhere. Sidebar shows only in Rules.
- Traveller Creation and Skills and Tasks rewritten as clean summaries; career tables shown by an interactive career browser. Lore kept in tools/lore.
- Character generator uses in-app popups only (no browser prompt/confirm dialogs).

## 1.2.0 - 2026-12-14
- Character Generator: all 14 careers (incl. Prisoner and Psion), education, draft, events with clickable effects, mishaps, injuries, commissions, ageing, mustering out, medical bills, pensions, skill packages, roster saved in the browser, optional 3D dice.

## 1.1.4 - 2026-12-14
- No page numbers in headings, nav or search results. Links point to named sections; every chapter and Quick Reference card ends with a small "Source: Core Rulebook p./pp." line.
- Table cells centred; illustrations centred in their areas.

## 1.1.3 - 2026-12-14
- Removed the note at the top of Quick Reference.

## 1.1.2 - 2026-12-14
- Removed the OCR warning under chapter titles.

## 1.1.1 - 2026-12-14
- Removed the title splash screen; version and build time now sit in the header next to the logo.
- Removed the Book Page Viewer, the per-page "Show book page" buttons and all full page scans (assets/pages), and purged the scans from git history.

## 1.1.0 - 2026-12-14
- 3D dice ported from Mantic Portal: D6 with glowing pips on a starship deck-plate table under a starfield. Used by the Dice Roller (Boon/Bane dropped die dims, D66 uses a dark tens die). three.js vendored in assets/js.

## 1.0.0 - 2026-12-14
- First release: OCR'd full Core Rulebook 2022 (pages 0-265) as a searchable wiki, chapter nav with heading lists, page scans per page, page viewer, art gallery (85 illustrations), Quick Reference cards, dice roller with Boon/Bane and Effect.
