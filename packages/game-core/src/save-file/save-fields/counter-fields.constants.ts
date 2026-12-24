/* @layer bridge-wasm @kind constants */
import { MAGIC_USE } from './field-choices.constants';
import { fieldKey } from './field-key';
import { gameField } from './game-field';
import { inventoryOffset } from './inventory-offset';
import {
  ARROWS_OFFSET, ARROW_FILLER_OFFSET, ARROW_UPGRADES_OFFSET, BOMB_FILLER_OFFSET, BOMB_UPGRADES_OFFSET, DEATH_SAVE_OFFSET, FINAL_DEATHS_OFFSET,
  HEALTH_OFFSET, HEARTS_FILLER_OFFSET, KEYS_HELD_OFFSET, MAGIC_FILLER_OFFSET, MAGIC_OFFSET, MAGIC_USE_OFFSET, POND_RUPEES_OFFSET, RUPEES_OFFSET,
  RUPEES_SHOWN_OFFSET,
} from './save-field-offsets.constants';
import type { SaveField } from './save-field.type';

const MAX_RUPEES = 9999;
const MAX_HEART_PIECES = 3;
const MIN_HEALTH_CAPACITY = 0x18;
const MAX_HEALTH = 0xa0;
const MAX_MAGIC = 0x80;
const MAX_ARROWS = 70;
const MAX_UPGRADES = 7;

const COUNTER_FIELDS: readonly SaveField[] = [
  gameField({ id: 'counter.rupees', group: 'counter', kind: 'u16', offset: RUPEES_OFFSET, nameKey: fieldKey('views-cheats:counter.rupees'), range: { min: 0, max: MAX_RUPEES } }),
  gameField({ id: 'counter.rupees-shown', group: 'counter', kind: 'u16', offset: RUPEES_SHOWN_OFFSET, nameKey: fieldKey('save-fields:counter.rupees-shown'), range: { min: 0, max: MAX_RUPEES } }),
  gameField({ id: 'counter.pond-rupees', group: 'counter', offset: POND_RUPEES_OFFSET, nameKey: fieldKey('save-fields:counter.pond-rupees') }),
  gameField({ id: 'counter.heart-pieces', group: 'counter', offset: inventoryOffset('heartPieces'), nameKey: fieldKey('save-fields:counter.heart-pieces'), range: { min: 0, max: MAX_HEART_PIECES } }),
  gameField({ id: 'counter.health-capacity', group: 'counter', offset: inventoryOffset('healthCapacity'), nameKey: fieldKey('save-fields:counter.health-capacity'), range: { min: MIN_HEALTH_CAPACITY, max: MAX_HEALTH } }),
  gameField({ id: 'counter.health', group: 'counter', offset: HEALTH_OFFSET, nameKey: fieldKey('save-fields:counter.health'), range: { min: 0, max: MAX_HEALTH } }),
  gameField({ id: 'counter.magic', group: 'counter', offset: MAGIC_OFFSET, nameKey: fieldKey('views-cheats:title.magic'), range: { min: 0, max: MAX_MAGIC } }),
  gameField({ id: 'counter.keys-held', group: 'counter', offset: KEYS_HELD_OFFSET, nameKey: fieldKey('save-fields:counter.keys-held') }),
  gameField({ id: 'counter.bomb-upgrades', group: 'counter', offset: BOMB_UPGRADES_OFFSET, nameKey: fieldKey('save-fields:counter.bomb-upgrades'), range: { min: 0, max: MAX_UPGRADES } }),
  gameField({ id: 'counter.arrow-upgrades', group: 'counter', offset: ARROW_UPGRADES_OFFSET, nameKey: fieldKey('save-fields:counter.arrow-upgrades'), range: { min: 0, max: MAX_UPGRADES } }),
  gameField({ id: 'counter.hearts-filler', group: 'counter', offset: HEARTS_FILLER_OFFSET, nameKey: fieldKey('save-fields:counter.hearts-filler') }),
  gameField({ id: 'counter.magic-filler', group: 'counter', offset: MAGIC_FILLER_OFFSET, nameKey: fieldKey('save-fields:counter.magic-filler') }),
  gameField({ id: 'counter.bomb-filler', group: 'counter', offset: BOMB_FILLER_OFFSET, nameKey: fieldKey('save-fields:counter.bomb-filler') }),
  gameField({ id: 'counter.arrow-filler', group: 'counter', offset: ARROW_FILLER_OFFSET, nameKey: fieldKey('save-fields:counter.arrow-filler') }),
  gameField({ id: 'counter.arrows', group: 'counter', offset: ARROWS_OFFSET, nameKey: fieldKey('views-cheats:counter.arrows'), range: { min: 0, max: MAX_ARROWS } }),
  gameField({ id: 'counter.magic-use', group: 'counter', kind: 'choice', offset: MAGIC_USE_OFFSET, nameKey: fieldKey('save-fields:counter.magic-use'), choices: MAGIC_USE }),
  gameField({ id: 'counter.saves-and-deaths', group: 'counter', kind: 'u16', offset: DEATH_SAVE_OFFSET, nameKey: fieldKey('save-fields:counter.saves-and-deaths') }),
  gameField({ id: 'counter.final-deaths', group: 'counter', kind: 'u16', offset: FINAL_DEATHS_OFFSET, nameKey: fieldKey('save-fields:counter.final-deaths') }),
];

export { COUNTER_FIELDS };
