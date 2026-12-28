/* @layer shared-game @kind data */
import type { ItemTargetSpec } from '../../../sprite-targets/item-target';

const PICKUP_ITEMS: readonly ItemTargetSpec[] = [
  {
    id: 'small-heart', name: 'Small Heart', item: 'item-125',
    drops: [
      { size: 8, tiles: [0x29, 0x39], row: 1, files: ['drop-heart-refill'] },
    ],
    cast: [{ by: 'sprite', spriteType: 0xd8 }, { by: 'sprite', spriteType: 0xbb }],
  },
  {
    id: 'heart-refill', name: 'Heart Refill', item: 'item-067',
    held: { row: 1, narrow: true, receipts: [66], files: ['receipt-heart-refill'] },
  },
  {
    id: 'rupee-1', name: 'Rupee (1)', item: 'item-053',
    held: { row: 4, narrow: true, receipts: [52], files: ['receipt-rupee-1', 'drop-rupee-1'], tiles: [0xb] },
    cast: [{ by: 'sprite', spriteType: 0xd9 }],
  },
  {
    id: 'rupee-5', name: 'Rupees (5)', item: 'item-054',
    held: { row: 2, narrow: true, receipts: [53], files: ['receipt-rupee-5', 'drop-rupee-5'], tiles: [0xb] },
    cast: [{ by: 'sprite', spriteType: 0xda }],
  },
  {
    id: 'rupee-20', name: 'Rupees (20)', item: 'item-055',
    held: { row: 1, narrow: true, receipts: [54], files: ['receipt-rupee-20', 'drop-rupee-20'], tiles: [0xb] },
    cast: [{ by: 'sprite', spriteType: 0xdb }],
  },
  {
    id: 'rupee-50', name: 'Rupees (50)', item: 'item-066',
    held: { row: 4, receipts: [65], files: ['receipt-rupee-50'] },
  },
  {
    id: 'rupee-100', name: 'Rupees (100)', item: 'item-065',
    held: { row: 4, receipts: [64], files: ['receipt-rupee-100'] },
  },
  {
    id: 'rupee-300', name: 'Rupees (300)', item: 'item-071',
    held: { row: 4, receipts: [70], files: ['receipt-rupee-300'] },
  },
  {
    id: 'bomb', name: 'Single Bomb', item: 'item-040',
    held: { row: 2, receipts: [39], files: ['hud-bombs', 'receipt-bomb-1', 'drop-bomb-1', 'drop-bomb-4', 'drop-bomb-8'], tiles: [0x6e] },
    cast: [{ by: 'sprite', spriteType: 0xdc }, { by: 'sprite', spriteType: 0xdd }, { by: 'sprite', spriteType: 0xde }],
  },
  {
    id: 'bombs-3', name: 'Bombs (3)', item: 'item-041',
    held: { row: 2, receipts: [40], files: ['receipt-bomb-3'] },
  },
  {
    id: 'bombs-10', name: 'Bombs (10)', item: 'item-050',
    held: { row: 2, receipts: [49], files: ['receipt-bomb-10'], shopTile: 0x28 },
    cast: [{ by: 'sprite', spriteType: 0xbb }],
  },
  {
    id: 'arrow', name: 'Single Arrow', item: 'item-068',
    held: { row: 2, narrow: true, receipts: [67], files: ['receipt-arrows', 'drop-arrow-5', 'drop-arrow-10'], tiles: [0x63] },
    cast: [{ by: 'sprite', spriteType: 0xe1 }, { by: 'sprite', spriteType: 0xe2 }],
  },
  {
    id: 'arrows-10', name: 'Arrows (10)', item: 'item-069',
    held: { row: 2, receipts: [68], files: ['receipt-arrow-10'], shopTile: 0x04 },
    cast: [{ by: 'sprite', spriteType: 0xbb }],
  },
  {
    id: 'small-magic', name: 'Small Magic Refill', item: 'item-070',
    held: { row: 4, narrow: true, receipts: [69], files: ['receipt-magic-small'] },
    drops: [
      { size: 8, tiles: [0x60], row: 4, files: ['drop-small-magic'] },
    ],
    cast: [{ by: 'sprite', spriteType: 0xdf }],
  },
  {
    id: 'magic-jar', name: 'Magic Jar', item: 'item-126',
    drops: [
      { size: 16, narrow: true, tiles: [0x62], row: 4, files: ['drop-full-magic'] },
    ],
    cast: [{ by: 'sprite', spriteType: 0xe0 }],
  },
];

export { PICKUP_ITEMS };
