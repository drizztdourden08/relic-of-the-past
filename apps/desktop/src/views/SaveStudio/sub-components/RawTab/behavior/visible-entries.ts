/* @layer renderer-components @kind logic */
import type { RawBlocks, RawEntry, RawFilter, RawMode } from '../RawTab.type';
import { rowChanged } from './row-changed';

const inMode = (entry: RawEntry, mode: RawMode, blocks: RawBlocks): boolean => {
  if (mode === 'named') return entry.field !== null;
  if (mode === 'unnamed') return entry.field === null;
  return mode === 'all' || rowChanged(entry, blocks);
};

/** The entries a filter keeps: those of its mode whose name, group or offset holds the typed text. */
const visibleEntries = (entries: readonly RawEntry[], { text, mode }: RawFilter, blocks: RawBlocks): readonly RawEntry[] => {
  const needle = text.trim().toLowerCase();
  if (needle === '' && mode === 'all') return entries;
  return entries.filter((entry) => inMode(entry, mode, blocks) && entry.search.includes(needle));
};

export { visibleEntries };
