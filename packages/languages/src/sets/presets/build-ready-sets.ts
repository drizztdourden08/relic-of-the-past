/* @layer shared-storage @kind logic */
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'fs';
import { dirname, join, resolve } from 'path';
import { loadRom } from '@rotp/asset-extraction/node';
import type { RomData } from '@rotp/asset-extraction';
import { readySetFiles } from './ready-set-files';
import type { ReadySetsParams, ReadySetsResult } from './ready-sets.type';

const READY_LANGUAGES: readonly string[] = ['us', 'en'];
const ROM_FILE_RE = /\.(sfc|smc)$/i;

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
    return loadRom(path);
  } catch {
    return null;
  }
};

const buildReadySets = async ({ romDir, outDir, languages = READY_LANGUAGES }: ReadySetsParams): Promise<ReadySetsResult> => {
  assertOutsideRepository(outDir);
  const result: ReadySetsResult = { written: [], skipped: [] };
  const done = new Set<string>();

  for (const name of readdirSync(romDir).filter((one) => ROM_FILE_RE.test(one)).sort()) {
    const rom = readRom(join(romDir, name));
    if (!rom || !languages.includes(rom.language) || done.has(rom.language)) {
      result.skipped.push(name);
      continue;
    }
    done.add(rom.language);
    mkdirSync(outDir, { recursive: true });
    for (const file of await readySetFiles(rom)) {
      writeFileSync(join(outDir, file.name), file.bytes);
      result.written.push(file.name);
    }
  }
  return result;
};

export { buildReadySets };
