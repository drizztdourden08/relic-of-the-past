/* @layer renderer-components @kind logic */
import { readField } from '@rotp/game-core';
import type { FlagBlocks, FlagMode, FlagRow } from '../FlagsTab.type';

const inMode = ({ field }: FlagRow, mode: FlagMode, { block, base }: FlagBlocks): boolean => {
  const value = readField(block, field);
  if (mode === 'set') return value !== 0;
  return mode === 'all' || value !== readField(base, field);
};

/** The lines a filter keeps: those of its mode whose id, name, dungeon or record names hold the typed text. */
const visibleRows = (rows: readonly FlagRow[], text: string, mode: FlagMode, blocks: FlagBlocks): readonly FlagRow[] => {
  const needle = text.trim().toLowerCase();
  if (needle === '' && mode === 'all') return rows;
  return rows.filter((row) => inMode(row, mode, blocks) && row.search.includes(needle));
};

export { visibleRows };
