/* @layer bridge-wasm @kind constants */
import { BOOMERANG_TIERS, BOTTLE_CONTENTS, BOW_TIERS, FLUTE_TIERS, MIRROR_TIERS, MUSHROOM_TIERS, OWNED } from './field-choices.constants';
import { fieldKey } from './field-key';
import { gameField } from './game-field';
import { inventoryOffset } from './inventory-offset';
import type { INVENTORY_SLOT } from './inventory-slot.constants';
import { BOTTLE_INDEX_OFFSET } from './save-field-offsets.constants';
import type { SaveField, SaveFieldChoice } from './save-field.type';

const MAX_BOMBS = 50;
const BOTTLE_COUNT = 4;
const BOTTLE_SLOTS = ['bottle1', 'bottle2', 'bottle3', 'bottle4'] as const;

const item = (slot: keyof typeof INVENTORY_SLOT, id: string, nameKey: string, choices: readonly SaveFieldChoice[] = OWNED): SaveField => (
  gameField({ id: `item.${id}`, group: 'inventory', kind: 'choice', offset: inventoryOffset(slot), nameKey, choices })
);

const INVENTORY_FIELDS: readonly SaveField[] = [
  item('bow', 'bow', fieldKey('game-labels:inv.name.bow'), BOW_TIERS),
  item('boomerang', 'boomerang', fieldKey('game-labels:inv.name.boomerang'), BOOMERANG_TIERS),
  item('hookshot', 'hookshot', fieldKey('game-labels:inv.name.hookshot')),
  gameField({
    id: 'item.bombs', group: 'inventory', offset: inventoryOffset('bombs'), nameKey: fieldKey('game-labels:inv.name.bombs'),
    range: { min: 0, max: MAX_BOMBS },
  }),
  item('mushroom', 'mushroom', fieldKey('game-labels:inv.name.mushroom'), MUSHROOM_TIERS),
  item('fireRod', 'fire-rod', fieldKey('game-labels:inv.name.fireRod')),
  item('iceRod', 'ice-rod', fieldKey('game-labels:inv.name.iceRod')),
  item('bombos', 'bombos', fieldKey('game-labels:inv.name.bombos')),
  item('ether', 'ether', fieldKey('game-labels:inv.name.ether')),
  item('quake', 'quake', fieldKey('game-labels:inv.name.quake')),
  item('lamp', 'lamp', fieldKey('game-labels:inv.name.lamp')),
  item('hammer', 'hammer', fieldKey('game-labels:inv.name.hammer')),
  item('flute', 'flute', fieldKey('game-labels:inv.name.flute'), FLUTE_TIERS),
  item('bugNet', 'bug-net', fieldKey('game-labels:inv.name.bugNet')),
  item('book', 'book', fieldKey('game-labels:inv.name.book')),
  gameField({
    id: 'item.bottle-index', group: 'inventory', offset: BOTTLE_INDEX_OFFSET, nameKey: fieldKey('save-fields:item.bottle-index'),
    range: { min: 0, max: BOTTLE_COUNT },
  }),
  item('somaria', 'somaria', fieldKey('game-labels:inv.name.caneSomaria')),
  item('byrna', 'byrna', fieldKey('game-labels:inv.name.caneByrna')),
  item('cape', 'cape', fieldKey('game-labels:inv.name.cape')),
  item('mirror', 'mirror', fieldKey('game-labels:inv.name.mirror'), MIRROR_TIERS),
  ...BOTTLE_SLOTS.map((slot, index) => gameField({
    id: `item.bottle.${index + 1}`, group: 'inventory', kind: 'choice', offset: inventoryOffset(slot),
    nameKey: fieldKey('views-cheats:bottle.popoverTitle'), nameArgs: { n: index + 1 }, choices: BOTTLE_CONTENTS,
  })),
];

export { INVENTORY_FIELDS };
