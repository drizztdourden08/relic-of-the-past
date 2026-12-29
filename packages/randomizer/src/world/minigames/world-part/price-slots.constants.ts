/* @layer shared-game @kind constants */
/** One slot for each thing a game can ask for. A game may ask for several of them, one after the other. */
const PRICE_SLOTS = [
  'rupees', 'bombs', 'arrows', 'hearts', 'item', 'bottle-fairy', 'bottle-bee', 'bottle-red-potion', 'bottle-blue-potion', 'bottle-green-potion',
] as const;

export { PRICE_SLOTS };
