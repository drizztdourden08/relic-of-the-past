/* @layer shared-game @kind logic */
import type { AtlasFile } from './world-atlas.type';

const files = import.meta.glob<AtlasFile>('../../data/world-atlas/*.json', { import: 'default' });

const loadWorldAtlas = (): Promise<AtlasFile[]> => Promise.all(Object.values(files).map((load) => load()));

export { loadWorldAtlas };
