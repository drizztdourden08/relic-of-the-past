/* @layer shared-storage @kind logic */
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'fs';
import { dirname, join, resolve } from 'path';
import { loadRom } from '@rotp/asset-extraction/node';
import type { RomData } from '@rotp/asset-extraction';
import { READY_LANGUAGES, ROM_FILE_RE } from './build-ready-sets.constants';
import { readySetFile } from './ready-set-file';
import type { FoundRom, ReadySetsParams, ReadySetsResult } from './ready-sets.type';

const assertOutsideRepository = (outDir: string): void => {
  let dir = resolve(outDir);
  for (;;) {
    if (existsSync(join(dir, '.git'))) throw new Error(`The output folder "${outDir}" is inside a repository. Pick a folder outside it.`);
    const parent = dirname(dir);
    if (parent === dir) return;
    dir = parent;
  }
};

const readRom = (path: string): RomData | null => {
  try {
    return loadRom(path, true);
  } catch {
    return null;
  }
};

const lastRevisions = (romDir: string, names: readonly string[], languages: readonly string[]): Map<string, FoundRom> => {
  const best = new Map<string, FoundRom>();
  for (const name of names) {
    const rom = readRom(join(romDir, name));
    if (!rom || !languages.includes(rom.language)) continue;
    const held = best.get(rom.language);
    if (!held || rom.revision > held.rom.revision) best.set(rom.language, { name, rom });
  }
  return best;
};

const buildReadySets = async ({ romDir, outDir, languages = READY_LANGUAGES }: ReadySetsParams): Promise<ReadySetsResult> => {
  assertOutsideRepository(outDir);
  const names = readdirSync(romDir).filter((one) => ROM_FILE_RE.test(one)).sort();
  const picked = [...lastRevisions(romDir, names, languages).values()];
  const used = new Set(picked.map((one) => one.name));
  const written: string[] = [];

  for (const { rom } of picked) {
    const file = await readySetFile(rom);
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, file.name), file.bytes);
    written.push(file.name);
  }
  return { written, skipped: names.filter((name) => !used.has(name)) };
};

export { buildReadySets };
