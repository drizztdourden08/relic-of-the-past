/* @layer shared-hud @kind constants */
import {
  BOTTLE_VARIABLES, CRYSTAL_VARIABLES, GEAR_VARIABLES, ITEM_VARIABLES, PENDANT_VARIABLES, SWORD_PART_VARIABLES,
} from './owned-variables.constants';
import type { HudVariableDef } from './variables.type';

const OWNED_VARIABLES: readonly HudVariableDef[] = [
  ...[...ITEM_VARIABLES, ...GEAR_VARIABLES].map(([name]) => ({ name, note: { key: 'hud:variable.item.note' } as const })),
  ...BOTTLE_VARIABLES.map((name) => ({ name, note: { key: 'hud:variable.bottle.note' } as const })),
  ...PENDANT_VARIABLES.map(([name]) => ({ name, note: { key: 'hud:variable.pendant.note' } as const })),
  ...CRYSTAL_VARIABLES.map((name) => ({ name, note: { key: 'hud:variable.crystal.note' } as const })),
  ...SWORD_PART_VARIABLES.map(([name]) => ({ name, note: { key: 'hud:variable.sword-part.note' } as const })),
  { name: 'in_four_sword', note: { key: 'hud:variable.in-four-sword.note' } },
];

const NOTHING_OWNED: Readonly<Record<string, number>> = Object.fromEntries(OWNED_VARIABLES.map(({ name }) => [name, 0]));

export { NOTHING_OWNED, OWNED_VARIABLES };
