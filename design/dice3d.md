# 3D Dice

Source: `tools/dice3d.js`, injected into index.html at `__DICE3D__`. Ported from Mantic Portal's `R3` roller (physics, line-up, rings, Web Audio sfx), reworked for D6.

- three.js r128 loads from `assets/js/three.min.js`, falling back to cdnjs. If both fail, or 3D is off, or the OS asks for reduced motion, `roll3D` returns false and calls `onClose` immediately so callers show flat results.
- Prefs in localStorage `trav_dice3d` `{on, sound}`; toggles on the Dice Roller page.
- `roll3D({waves:[{label, dice:[{v, dim, alt}]}], sum, good, hud, again, onClose})`. `v` is the face 1-6, `dim` shrinks the die and leaves it unlit (dropped Boon/Bane die), `alt` uses dark dice (D66 tens die). `good` true/false/undefined sets ring hue (cyan/red/cyan) and chime.
- D6 faces: BoxGeometry material order +x,-x,+y,-y,+z,-z = 1,6,2,5,3,4 (`D6VALS`). Pips drawn on canvas with cyan glow; the 1 pip is orange.
- Scene: starfield + nebula canvas background, deck-plate floor canvas (riveted 256px panels, faint cyan hex grid, glowing seam lines, status LEDs, caution stripes, stencil text) used as map and emissive map; orbiting cyan and orange point lights; scanline vignette overlay; monospace HUD line.
- Keys: Space/Esc skips the throw, Enter/Esc confirms, R rolls again. Tap skips.
