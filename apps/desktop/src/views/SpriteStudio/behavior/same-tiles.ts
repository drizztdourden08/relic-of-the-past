/* @layer renderer-components @kind logic */
import type { StudioEntry } from '../SpriteStudio.type';
import { byName } from './by-name';
import { SHARED_SHARE } from './same-tiles.constants';

const tilesOf = ({ target }: StudioEntry): Set<string> =>
  new Set(target && !target.item ? target.cells.map(({ source }) => JSON.stringify(source)) : []);

const sameTiles = (entry: StudioEntry, entries: readonly StudioEntry[]): string[] => {
  const mine = tilesOf(entry);
  if (mine.size === 0) return [];
  return entries
    .filter((other) => other.id !== entry.id && [...tilesOf(other)].filter((tile) => mine.has(tile)).length >= mine.size * SHARED_SHARE)
    .sort(byName)
    .map(({ name }) => name);
};

export { sameTiles };
