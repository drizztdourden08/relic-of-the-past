/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import {
  ACTION_LIST, ACTION_PLACES, ACTION_WORDS, HEADING_LISTS, HEADING_WORDS, LIFT_MARK, LIFT_MARKS, NAME_TABLES, NAME_WORDS, TILE_MASK,
} from './menu-words-source.constants';
import type { MenuLanguage } from './menu-words-source.type';
import { POINTER_BYTES } from './read-menu-words.constants';

const readMenuWords = (rom: GbaRomReader, { index, items, actions }: MenuLanguage): number[] => {
  const tilesAt = (address: number, count: number): number[] => {
    const bytes = rom.romSlice(address, count * 2);
    return Array.from({ length: count }, (_, i) => bytes.readUInt16LE(i * 2) & TILE_MASK);
  };
  const tableOf = (list: number): number => rom.romSlice(list + index * POINTER_BYTES, POINTER_BYTES).readUInt32LE(0);
  const padded = (tiles: readonly number[]): number[] => [...tiles, ...Array.from({ length: HEADING_WORDS - tiles.length }, () => -1)];

  const names = NAME_TABLES.flatMap(({ list, names: count }) => tilesAt(tableOf(list), count * NAME_WORDS));
  const actionTable = tableOf(ACTION_LIST);
  const acts = ACTION_PLACES.map((place) => tilesAt(actionTable + place * 2, ACTION_WORDS));
  const lifts = LIFT_MARKS.map((mark) => (acts[0] ?? []).map((tile) => (tile === LIFT_MARK ? mark : tile)));
  const headings = HEADING_LISTS.map((list) => tilesAt(tableOf(list), HEADING_WORDS));
  return [names, ...acts, ...lifts, ...headings, padded(items), padded(actions)].flat();
};

export { readMenuWords };
