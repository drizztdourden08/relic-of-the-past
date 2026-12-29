/* @layer renderer-components @kind logic */
import type { StudioEntry } from '../SpriteStudio.type';
import { placeNames } from './place-names';

const entryMatches = (entry: StudioEntry, query: string): boolean => {
  const wanted = query.trim().toLowerCase();
  if (wanted === '') return true;
  return [entry.name, ...placeNames(entry.screens)].some((text) => text.toLowerCase().includes(wanted));
};

export { entryMatches };
