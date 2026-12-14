# Character Generator (v1.2.0)

Route `#chargen`, nav "Character Generator". Code: `tools/data/careers.js` (CAREERS), `tools/data/rules.js` (life events, injury, ageing, benefits, education, draft, skill packages), `tools/data/chargen.js` (UI + flow). `assemble.py` injects all three into `__CHARGEN__` in a script block before the main script. Avoid top-level names that clash with template.html (the dice roller owns `roll`; chargen uses `cgr`).

## Data shape (CAREERS)
`{id,name,p,desc,qual:[char,target]|["DEX|INT",n]|null, ageDM:[age,dm], comm:[char,target], autoQual, basicFromAssign, forced, needPsi, mStay:[mishap numbers that don't eject], assign:[{id,n,d,surv,adv}], cash[7], ben[7], pd[6], ss[6], ae[6]|null, aeMin, off[6], at:{assign:[6]}, ranks:{assign|all:[[title,bonus]x7]}, oranks:[null,[title,bonus]x6], mishap[6], events[11 for 2..12]}`. Text is summarised where easier; `p` is the source page (only shown in the source line).

## Flow
runGen phases: characteristics (order / assign / manual, optional 3D dice) → background skills (EDU DM+3) → optional education (University or Academy, terms 1-3) → career loop (qualify, draft/drifter, basic training, skill roll, survival, event/mishap, commission/advancement, age, ageing from term 4) → continue / change assignment / new career / muster out → skill package (solo: 2 skills at 1) → final sheet saved to the roster.

- Events, mishaps and life events go through `resolveText`, which turns text into effect buttons via `fxButtons` regexes (skills "X 1", characteristic changes, associates, DMs to advancement/benefit/qualification, extra/lost benefit rolls, Prisoner/Drifter next term, leave career, parole changes, skill checks "Roll X 8+", injury rolls, mishap, life event, auto promotion). Anything not covered uses the sheet tools (+Skill, ±Characteristic, +Associate, +Item/Note, ±Cash).
- Nested prompts raised while an event panel is open render in the `#cgm2` overlay (cgDepth counter) so the outer Continue still works. `pick()` uses the `#cgm` overlay on top.
- Saves: roster `trav_cg_roster` (max 40), unfinished checkpoint `trav_cg_ckpt` saved at phase boundaries (resume restarts the current step), 3D pref `trav_cg_3d` (on unless set to 0). cgr awaits the overlay onClose so every roll is shown; cgHud builds the "Rolling for / Need X+" header.

## Simplifications
- Connections rule not modelled (solo). Skill package: two skills at level 1.
- Changing assignment supported for Army, Marine, Navy, Noble, Rogue, Scholar, Scout; for Agent, Citizen, Entertainer, Merchant leave and pick a new career instead.
- Psion: PSI is rolled (2D minus terms) when trying the career; talent learning rolls are left to the player via sheet tools.
- Anagathics, Gambler wagers and similar optional choices are manual.

## Testing
Random-click Playwright bot (`/tmp/cgt/bot.js` pattern): 40 full lives, 0 page errors, none stuck.
- cgr(n,label,dm,tg,res): res(tot,ok,raw) returns the result line shown in the 3D overlay and the log. nextRankTxt(c) describes the next promotion.
- Persistence: `trav_cg_view` holds the saved id of the last finished Traveller shown; the first showChargen after page load resumes `trav_cg_ckpt` or reopens that Traveller. renderSheet re-saves finished Travellers.
- JSON: cgExport writes {app:'traveller-chargen',v:1,character}. cgImport validates characteristics and career ids, strips angle brackets from strings and filters log HTML to span/b/i/div/small/em/strong/br with class only.
- Print history: cgPrintHistory fills #cghist and adds body.phist so print CSS hides everything else.
- Ships: SHIPS and QUIRKS in rules.js. S.ships = [{base,name,paid,quirks}]. Mortgage ships (Free Trader/Far Trader, Yacht/Safari Ship, Lab Ship) start 25% paid, +25% per repeat, and roll 1D quirks. Scout Ship repeats re-roll the benefit (benefit returns 'reroll'). Ship's Boat repeat gives Pilot (small craft) or a Ship Share. Purchase prices are derived from maintenance x 12000.

## Equipment shop (1.4.0)
- EQUIP in data/equipment.js: [{id,cat,skill,cols,note,src,rows:[{n,tl,kg,cost,v,d}]}], generated from tools/eqsrc/*.txt by tools/eqbuild.py. LIVING holds standards of living.
- showShop(): shopCat, shopTL (default 12), shopQ. Bought items go to S.gear {n,tl,kg,cost,cat}. carryLimit() = STR+END+Athletics levels; gearKg() counts armour at 25%.
