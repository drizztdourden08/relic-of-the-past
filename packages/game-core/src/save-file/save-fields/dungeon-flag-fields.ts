/* @layer bridge-wasm @kind logic */
import { gameField } from './game-field';
import { DUNGEON_COUNT, TOP_DUNGEON_BIT } from './save-fields.constants';
import type { SaveField } from './save-field.type';

const dungeonFlagFields = (id: string, offset: number, nameKey: string, count = DUNGEON_COUNT): SaveField[] => (
  Array.from({ length: count }, (_, dungeon) => gameField({
    id: `dungeon.${dungeon}.${id}`, group: 'dungeon', kind: 'flag', offset, mask: TOP_DUNGEON_BIT >> dungeon, wide: true, nameKey, palaceIndex: dungeon * 2,
  }))
);

export { dungeonFlagFields };
