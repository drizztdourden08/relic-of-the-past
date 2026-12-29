/* @layer bridge-wasm @kind constants */
const BOTTLE_FIELDS = ['item.bottle-index', 'item.bottle.1', 'item.bottle.2', 'item.bottle.3', 'item.bottle.4'] as const;

const FIELDS_OF_ITEM = {
  'bow': ['item.bow'],
  'boomerang': ['item.boomerang'],
  'hookshot': ['item.hookshot'],
  'bombs': ['item.bombs'],
  'powder': ['item.mushroom'],
  'fire-rod': ['item.fire-rod'],
  'ice-rod': ['item.ice-rod'],
  'bombos': ['item.bombos'],
  'ether': ['item.ether'],
  'quake': ['item.quake'],
  'lamp': ['item.lamp'],
  'hammer': ['item.hammer'],
  'flute': ['item.flute'],
  'net': ['item.bug-net'],
  'book': ['item.book'],
  'bottles': BOTTLE_FIELDS,
  'somaria': ['item.somaria'],
  'byrna': ['item.byrna'],
  'cape': ['item.cape'],
  'mirror': ['item.mirror'],
} as const satisfies Record<string, readonly string[]>;

type RoundItem = keyof typeof FIELDS_OF_ITEM;

const ROUND_ITEMS = Object.keys(FIELDS_OF_ITEM) as readonly RoundItem[];

export { FIELDS_OF_ITEM, ROUND_ITEMS };
export type { RoundItem };
