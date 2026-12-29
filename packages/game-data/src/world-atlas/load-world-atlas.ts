/* @layer shared-game @kind logic */
import type { AtlasFile } from './world-atlas.type';

const files = import.meta.glob<AtlasFile>('../../data/world-atlas/*.json', { import: 'default' });

const CHECKS_FILE = '../../data/world-atlas/checks.json';

const loadWorldAtlas = (): Promise<AtlasFile[]> => Promise.all(Object.values(files).map((load) => load()));

const loadAtlasChecks = async (): Promise<NonNullable<AtlasFile['checks']>> => {
  const file = await files[CHECKS_FILE]?.();
  return file?.checks ?? {};
};

export { loadAtlasChecks, loadWorldAtlas };
