/* @layer bridge-wasm @kind logic */
import { FIRST_PALACE_BIT, PALACE_STEP } from './dungeon-notices.constants';
import { wordAt } from './word-at';
import type { DungeonSave } from './dungeon-notices.type';

const holdsPalaceItem = ({ byteAt }: DungeonSave, offset: number, palaceIndex: number): boolean =>
  (wordAt(byteAt, offset) & (FIRST_PALACE_BIT >> (palaceIndex / PALACE_STEP))) !== 0;

export { holdsPalaceItem };
