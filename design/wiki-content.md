# Rules content and lore (v1.3.0)

Ian (2026-12-14): no raw book text. Rules chapters are rewritten as concise summaries in our own words; tables kept. All lore/setting text is kept separately for the future lore Wiki.

- `tools/wiki/c{N}.html`: rewritten chapter N (index into book.json chapters; 1 = Traveller Creation, 2 = Skills and Tasks). Format: `<section data-t="Title" data-src="pages">...</section>`. assemble.py turns them into `__WIKI__` JSON `{N:[{id:'w-slug',t,src,h}]}`.
- A chapter with a wiki file replaces its OCR pages entirely: nav lists its sections, search indexes them (WU units), `goPage(n)` and gallery captions map book pages to the covering section via `data-src`. Chapters without a file still show OCR until rewritten.
- `<div data-careers></div>` inside a section renders the interactive career browser from CAREERS (chargen data), so career tables live in one place.
- Images: `<img class="wimg" src="assets/images/...">` centred, click to enlarge.
- Each section ends with `Source: Core Rulebook p./pp. X` from `data-src`.
- `tools/lore/*.md`: lore paraphrased from rewritten chapters, waiting for the lore Wiki. Raw OCR stays in tools/ocr for reference.

## Remaining chapters
Combat, Encounters and Dangers, Equipment (with catalogue), Vehicles, Spacecraft Operations, Space Combat, Spacecraft Construction, Common Spacecraft, Psionics, Trade, World and Universe Creation, Introduction.
