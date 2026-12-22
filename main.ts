// main.ts — hands The Dawn Bakery in: copies game/ and screenshots/ to the
// output directory and writes dossier.json with the kit's vendored library.
// Node 22, standard library only, deterministic: two runs write identical bytes.
// Locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError } from "./vendor/makefun-game.ts";
import type { DossierCaps } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate's caps: game/ at most 993 entries and 48 MiB, index.html at most
// 1 MiB, at most 4 screenshots of 256 KiB, dossier text capped at 160 KiB.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, "dossier.json"), dossier);
  console.log(`dawn-bakery: wrote game/, screenshots/ and dossier.json (${dossier.length} bytes) to ${out}`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`dawn-bakery: dossier refused — ${err.message}`);
  process.exitCode = 1;
}
