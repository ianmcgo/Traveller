# Data Format

Embedded as `<script id="book" type="application/json">` in index.html (`</` escaped).

```
{ "chapters": [[startPage, "Name"], ...],
  "pages": [ { "p": page, "c": chapterIndex|null, "h": "html", "hd": [[kind,title,id],...], "t": "plain text for search", "a": ["pNNN-K.jpg",...] } ] }
```

Chapters (start pages, from the Contents page): Introduction 3, Traveller Creation 8, Skills and Tasks 58, Combat 73, Encounters and Dangers 80, Equipment 97, Vehicles 136, Spacecraft Operations 149, Space Combat 164, Spacecraft Construction 176, Common Spacecraft 188, Psionics 228, Trade 238, World and Universe Creation 246. Pages 0-2 have c=null (front matter).

Element ids: page block `pg{p}`, heading `p{p}-{n}`, scan box `sc{p}`.
