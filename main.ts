// TWIN HARBOR — Spot 7 Differences
// Entry point for the make.fun grader: copies the static game and its
// screenshots into the output directory, then writes the dossier that
// describes them. Node 22, standard library only.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const entryDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The caps this bounty grades under. buildDossier refuses anything over
// them, so a local run fails the same way the grader would.
const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyEntryTree(name: string): void {
  const source = join(entryDir, name);
  const target = join(outputDir, name);
  if (!existsSync(source)) {
    throw new Error(`entry is missing its ${name}/ directory`);
  }
  cpSync(source, target, { recursive: true });
}

function main(): void {
  mkdirSync(outputDir, { recursive: true });
  copyEntryTree('game');
  copyEntryTree('screenshots');
  // buildDossier reads game/ and screenshots/ from the directory it is
  // given, so it runs against the output tree the grader will inspect.
  const dossier = buildDossier(outputDir, CAPS);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  console.log(`TWIN HARBOR: wrote ${dossier.byteLength} byte dossier to ${outputDir}`);
}

main();
