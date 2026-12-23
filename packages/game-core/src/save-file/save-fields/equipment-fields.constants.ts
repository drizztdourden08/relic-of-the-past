/* @layer bridge-wasm @kind constants */
import { ARMOR_TIERS, GLOVE_TIERS, OWNED, SHIELD_TIERS, SWORD_TIERS } from './field-choices.constants';
import { fieldKey } from './field-key';
import { gameField } from './game-field';
import { inventoryOffset } from './inventory-offset';
import type { INVENTORY_SLOT } from './inventory-slot.constants';
import { ABILITY_OFFSET } from './save-field-offsets.constants';
import type { SaveField, SaveFieldChoice } from './save-field.type';

const ABILITY_BITS: ReadonlyArray<readonly [string, number, string]> = [
  ['lift', 0x80, fieldKey('save-fields:ability.lift')],
  ['read', 0x40, fieldKey('save-fields:ability.read')],
  ['talk', 0x20, fieldKey('save-fields:ability.talk')],
  ['pray', 0x10, fieldKey('save-fields:ability.pray')],
  ['pull', 0x08, fieldKey('save-fields:ability.pull')],
  ['run', 0x04, fieldKey('save-fields:ability.run')],
  ['swim', 0x02, fieldKey('save-fields:ability.swim')],
];

const gear = (slot: keyof typeof INVENTORY_SLOT, id: string, nameKey: string, choices: readonly SaveFieldChoice[] = OWNED): SaveField => (
  gameField({ id: `equip.${id}`, group: 'equipment', kind: 'choice', offset: inventoryOffset(slot), nameKey, choices })
);

const EQUIPMENT_FIELDS: readonly SaveField[] = [
  gear('gloves', 'gloves', fieldKey('game-labels:inv.name.gloves'), GLOVE_TIERS),
  gear('boots', 'boots', fieldKey('game-labels:inv.name.boots')),
  gear('flippers', 'flippers', fieldKey('game-labels:inv.name.flippers')),
  gear('moonPearl', 'moon-pearl', fieldKey('game-labels:inv.name.moonPearl')),
  gear('sword', 'sword', fieldKey('game-labels:inv.name.sword'), SWORD_TIERS),
  gear('shield', 'shield', fieldKey('game-labels:inv.name.shield'), SHIELD_TIERS),
  gear('armor', 'armor', fieldKey('game-labels:inv.name.armor'), ARMOR_TIERS),
  ...ABILITY_BITS.map(([id, mask, nameKey]) => gameField({ id: `ability.${id}`, group: 'equipment', kind: 'flag', offset: ABILITY_OFFSET, mask, nameKey })),
];

export { EQUIPMENT_FIELDS };
