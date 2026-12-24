/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { kLanguages } from '@rotp/asset-extraction';
import { getRomFont } from './get-rom-font';
import { list } from './list';

const missingRomFonts = async (files: FileStore): Promise<string[]> => {
  const compiled = (await list(files)).filter((set) => set.script !== 'japanese' && Object.hasOwn(kLanguages, set.base));
  const bases = new Set(compiled.map((set) => set.base));
  const missing: string[] = [];
  for (const base of bases) if (!(await getRomFont(files, base))) missing.push(base);
  return missing;
};

export { missingRomFonts };
