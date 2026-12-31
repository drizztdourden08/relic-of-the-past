/* @layer packages @kind constants */
const TABLE_NAMES = ['enemies', 'prices', 'drops'] as const;
const TABLE_FILE_BYTES = 32 * 1024;
const MOST_RUPEES = 999;
const MOST_ENEMY_HEALTH = 240;
const PACK_PLACES = 8;
const LEAVE = 0xff;

const HOOK = { drop: 1 << 5, price: 1 << 6, shop: 1 << 16 } as const;

const SHOPKEEPER = 0xbb;
const SHELF_GOODS = { 'red-potion': 7, 'blue-shield': 8, 'red-shield': 9, heart: 10, arrows: 11, bombs: 12, bee: 13 } as const;
const SELLERS = { 'king-zora': 0, 'bottle-merchant': 1 } as const;

const PRIZES = [
  'heart', 'green-rupee', 'blue-rupee', 'red-rupee', 'bomb', 'four-bombs', 'eight-bombs', 'small-magic', 'big-magic', 'five-arrows', 'ten-arrows', 'fairy',
] as const;
const FIRST_PRIZE = 0xd8;

const ORDINARY_ENEMIES: ReadonlySet<number> = new Set([
  0x00, 0x01, 0x08, 0x0a, 0x0d, 0x0e, 0x11, 0x12, 0x13, 0x18, 0x19, 0x20, 0x22, 0x23, 0x24, 0x41, 0x42, 0x43, 0x44, 0x45, 0x46, 0x47, 0x48, 0x49, 0x4a,
  0x4b, 0x4c, 0x4d, 0x4e, 0x4f, 0x51, 0x55, 0x56, 0x58, 0x64, 0x6a, 0x6b, 0x6d, 0x6e, 0x6f, 0x71, 0x7c, 0x81, 0x83, 0x84, 0x85, 0x8b, 0x8e, 0x8f, 0x91,
  0x99, 0x9a, 0x9b, 0xa5, 0xa6, 0xa7, 0xa8, 0xa9, 0xaa, 0xc7, 0xc9, 0xd0, 0xd3,
]);

export {
  FIRST_PRIZE, HOOK, LEAVE, MOST_ENEMY_HEALTH, MOST_RUPEES, ORDINARY_ENEMIES, PACK_PLACES, PRIZES, SELLERS, SHELF_GOODS, SHOPKEEPER, TABLE_FILE_BYTES,
  TABLE_NAMES,
};
