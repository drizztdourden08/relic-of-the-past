/* @layer shared-asset-extraction @kind constants */
const SHOP_ROOMS = 0x0817d020;
const SHIELD_SHOP = 1;
const SHIELD_SHOP_STOCK_MOVES = [0x0810f12a, 0x0810f13c, 0x0810f146];
const SHOP_RECEIPT_TEXTS = 0x0817d0cc;
const SHOP_ITEM_PARTS = 0x0817d0e4;
const SHOP_ITEM_PART_COUNT = 5;
const FIRST_PRICED_ITEM = 7;
const TEXT_WORD_BYTES = 2;

const SHIELD_SALES = [
  {
    place: 2,
    priceMove: 0x0810eb08,
    shieldCompare: 0x0810ead0,
    itemMove: 0x0810eb22,
    refuseCode: 0x0810eae0,
    shortCode: 0x0810eb04,
  },
  {
    place: 1,
    priceMove: 0x0810f3ce,
    shieldCompare: 0x0810e9b4,
    itemMove: 0x0810ea04,
    refuseCode: 0x0810e9c4,
    shortCode: 0x0810e9ec,
  },
];

export {
  FIRST_PRICED_ITEM,
  SHIELD_SALES,
  SHIELD_SHOP,
  SHIELD_SHOP_STOCK_MOVES,
  SHOP_ITEM_PARTS,
  SHOP_ITEM_PART_COUNT,
  SHOP_RECEIPT_TEXTS,
  SHOP_ROOMS,
  TEXT_WORD_BYTES,
};
