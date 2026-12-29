/* @layer shared-hud @kind constants */
const ITEM_VARIABLES: readonly (readonly [string, number])[] = [
  ['item_bow', 0],
  ['item_boomerang', 1],
  ['item_hookshot', 2],
  ['item_bombs', 3],
  ['item_mushroom', 4],
  ['item_fire_rod', 5],
  ['item_ice_rod', 6],
  ['item_bombos', 7],
  ['item_ether', 8],
  ['item_quake', 9],
  ['item_lamp', 10],
  ['item_hammer', 11],
  ['item_flute', 12],
  ['item_bug_net', 13],
  ['item_book', 14],
  ['item_somaria', 16],
  ['item_byrna', 17],
  ['item_cape', 18],
  ['item_mirror', 19],
];

const GEAR_VARIABLES = [
  ['item_boots', 'boots'],
  ['item_flippers', 'flippers'],
  ['item_gloves', 'gloves'],
  ['item_moon_pearl', 'moonPearl'],
] as const;

const BOTTLE_VARIABLES = ['bottle_1', 'bottle_2', 'bottle_3', 'bottle_4'] as const;

const PENDANT_VARIABLES: readonly (readonly [string, number])[] = [
  ['pendant_green', 4],
  ['pendant_blue', 2],
  ['pendant_red', 1],
];

const CRYSTAL_VARIABLES = [
  'crystal_1', 'crystal_2', 'crystal_3', 'crystal_4', 'crystal_5', 'crystal_6', 'crystal_7',
] as const;

const SWORD_PART_VARIABLES: readonly (readonly [string, number])[] = [
  ['sword_part_green', 1],
  ['sword_part_red', 2],
  ['sword_part_blue', 4],
  ['sword_part_purple', 8],
];

export { BOTTLE_VARIABLES, CRYSTAL_VARIABLES, GEAR_VARIABLES, ITEM_VARIABLES, PENDANT_VARIABLES, SWORD_PART_VARIABLES };
