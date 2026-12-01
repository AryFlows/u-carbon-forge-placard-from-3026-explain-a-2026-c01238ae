// Placard from 3026 — one museum wall card for a 2026 household object.
// The program writes exactly one sentence to entry.txt: a year-3026
// curator's label for the microwave oven, recovered with its clock
// still flashing 12:00 after a decade of daily use in thirty-second
// increments, its numerals solemnly concluded to have been ceremonial.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Kitchen timepiece and food heater (c. 2026), recovered still flashing 12:00: its owners heated food in it daily, thirty seconds at a time, for a decade without once setting the clock, from which curators conclude the numerals were ceremonial.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
