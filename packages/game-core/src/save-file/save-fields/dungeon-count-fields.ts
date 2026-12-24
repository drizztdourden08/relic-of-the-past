/* @layer bridge-wasm @kind logic */
import { gameField } from './game-field';
import { BYTE_WIDTH, DUNGEON_COUNT, WORD_WIDTH } from './save-fields.constants';
import type { SaveField } from './save-field.type';

const dungeonCountFields = (id: string, base: number, nameKey: string, wide = false): SaveField[] => (
  Array.from({ length: DUNGEON_COUNT }, (_, dungeon) => gameField({
    id: `dungeon.${dungeon}.${id}`, group: 'dungeon', kind: wide ? 'u16' : 'u8', offset: base + dungeon * (wide ? WORD_WIDTH : BYTE_WIDTH),
    nameKey, palaceIndex: dungeon * 2,
  }))
);

export { dungeonCountFields };
