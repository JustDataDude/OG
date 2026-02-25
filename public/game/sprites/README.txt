Walk animation (preferred): add 6 PNG frames for the walk cycle:
  og_walk_0.png, og_walk_1.png, og_walk_2.png, og_walk_3.png, og_walk_4.png, og_walk_5.png
  (e.g. rename frame_000.png -> og_walk_0.png, frame_001 -> og_walk_1, ...)
  Feet should be at the bottom of each image so the game can align them to the ground.

Single image fallback:
  og-walk-east.png (or the GIF) – used if the 6 PNGs are not present.
  Recommended: 64x64 canvas, character ~49x56 (16-bit SNES style).
  If no walk assets exist, the game uses the procedural OG sprite.
