# Lore Wiki

- Source: tools/lore/wiki/NN-slug.md, one file per topic, ordered by the NN prefix. Route is #wiki/slug.
- Format: line 1 `# Title`, then optional `blurb: ...` and `img: file.jpg` (from assets/images), then body. Body supports `## heading`, `- bullet`, `**bold**` and plain paragraphs (assemble.py md()).
- assemble.py embeds them as __LORE__ JSON; template showWiki(h) renders the card index and articles.
- tools/lore/*.md (per-chapter notes) are the raw material; topic files are rewritten from them. Add new lore to a topic file, or start a new NN-slug.md.
- No search bar in the Wiki (search is Rules only).
