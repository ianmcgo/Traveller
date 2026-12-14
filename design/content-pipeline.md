# Content Pipeline

Source: two PDFs in the project files folder, the 2022 Core Rulebook split in half (133 pages each). Pages are scanned images only (no text layer).

Page numbering: book1 PDF index k -> book page k-1 (cover = page 0). book2 index k -> page 132+k. Last page 265.

## Steps (run from a work dir containing `jpg/`)
1. `pdfimages -j -p <pdf> pages/b1` (and b2), convert PPM to `jpg/bX-III-PPP.jpg`.
2. Art: `python3 tools/art.py jpg art` finds large non-text regions (downsample x8, non-background mask, opening/closing, components >4% page). `python3 tools/filt.py` drops light-blue sidebar boxes, salmon flowchart boxes, mostly-white crops, credits page.
3. `python3 tools/pages.py` writes `site/assets/images/pNNN-K.jpg` (900px q70). It also writes local-only page scans to site/assets/pages; never copy those into the repo.
4. OCR: `python3 tools/split2.py <basename>` per page (xargs -P4). Finds the column gutter near page centre, marks horizontal bands where the gutter is crossed (full-width tables/art) and OCRs those full-width, everything else as left column then right column. tesseract `--psm 3 -c preserve_interword_spaces=1`. Output in `tools/ocr/*.txt` (kept in repo so rebuilds need no OCR).
5. `python3 tools/build.py tools/ocr site /x` writes `site/book.json` (see data-format.md).
6. `python3 tools/assemble.py site X.Y.Z` writes `site/index.html`.

## build.py heuristics
- Boilerplate: lines appearing on 6+ pages that are uppercase or short are removed (running headers, side tabs).
- Vocabulary: words seen in mixed-case lines; heading candidates need all 3+ letter words in vocab (kills OCR garbage from vertical side tabs).
- Table rows: a line split by 3+ spaces into 2+ cells. A block with >=50% such rows becomes a `<table>`; first row styled as header.
- Short-line numeric blocks (avg <36 chars, >=50% digits) become one-column row lists (`table.rl`).
- Headings: single-line paragraph, <=48 chars, >85% uppercase -> h3 (title-cased); Title Case <=6 words -> h4.
- Paragraph continuation merge when previous lacks end punctuation and next starts lowercase.
- Fixes: `Cri00`->`Cr100` style digit fixes after `Cr`; stray `=`/`-_-` cells -> `-`; leading `e `/`«` bullets -> `•`.
- `DM+n` bolded; `(page N)` turned into page links.
- Nav headings per page: h3 list, or h4 list if the page has no h3 (gives skill names in Skills chapter).
