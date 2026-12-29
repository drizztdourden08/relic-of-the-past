/* @layer bridge-wasm @kind constants */
import { dungeonCountFields } from './dungeon-count-fields';
import { dungeonFlagFields } from './dungeon-flag-fields';
import { fieldKey } from './field-key';
import { gameField } from './game-field';
import { inventoryOffset } from './inventory-offset';
import { BIG_KEY_OFFSET, COMPASS_OFFSET, DUNGEON_KEYS_OFFSET, MAP_OFFSET, PALACE_DEATHS_OFFSET } from './save-field-offsets.constants';
import { MAPPED_DUNGEON_COUNT } from './save-fields.constants';
import type { SaveField } from './save-field.type';

const PENDANT_BITS: ReadonlyArray<readonly [string, number, string]> = [
  ['courage', 0x04, fieldKey('views-cheats:item.pendant-courage')],
  ['power', 0x02, fieldKey('views-cheats:item.pendant-power')],
  ['wisdom', 0x01, fieldKey('views-cheats:item.pendant-wisdom')],
];

const CRYSTAL_BITS: ReadonlyArray<readonly [number, number]> = [
  [0x02, 12], [0x10, 10], [0x40, 16], [0x20, 22], [0x04, 18], [0x01, 14], [0x08, 24],
];

const DUNGEON_FIELDS: readonly SaveField[] = [
  ...dungeonFlagFields('compass', COMPASS_OFFSET, fieldKey('save-fields:dungeon.compass'), MAPPED_DUNGEON_COUNT),
  ...dungeonFlagFields('big-key', BIG_KEY_OFFSET, fieldKey('save-fields:dungeon.big-key')),
  ...dungeonFlagFields('map', MAP_OFFSET, fieldKey('save-fields:dungeon.map'), MAPPED_DUNGEON_COUNT),
  ...PENDANT_BITS.map(([id, mask, nameKey]) => gameField({ id: `pendant.${id}`, group: 'dungeon', kind: 'flag', offset: inventoryOffset('pendants'), mask, nameKey })),
  ...CRYSTAL_BITS.map(([mask, palaceIndex], index) => gameField({
    id: `crystal.${index + 1}`, group: 'dungeon', kind: 'flag', offset: inventoryOffset('crystals'), mask,
    nameKey: fieldKey('save-fields:dungeon.crystal'), nameArgs: { n: index + 1 }, palaceIndex,
  })),
  ...dungeonCountFields('small-keys', DUNGEON_KEYS_OFFSET, fieldKey('save-fields:dungeon.small-keys')),
  ...dungeonCountFields('deaths', PALACE_DEATHS_OFFSET, fieldKey('save-fields:dungeon.deaths'), true),
];

export { DUNGEON_FIELDS };
