/* @layer shared-game @kind data */
import type { ItemTargetSpec } from '../../../sprite-targets/item-target';

const TOOL_ITEMS: readonly ItemTargetSpec[] = [
  {
    id: 'lamp', name: 'Lamp', item: 'item-019',
    held: { row: 1, receipts: [18], files: ['hud-lamp', 'receipt-lamp'] },
  },
  {
    id: 'shovel', name: 'Shovel', item: 'item-020',
    held: { row: 1, narrow: true, receipts: [19], files: ['hud-shovel', 'receipt-shovel'] },
  },
  {
    id: 'flute', name: 'Flute', item: 'item-021',
    held: { row: 2, receipts: [20, 74], files: ['hud-flute', 'receipt-flute', 'receipt-activated-flute'] },
  },
  {
    id: 'bug-net', name: 'Bug Catching Net', item: 'item-034',
    held: { row: 1, receipts: [33], files: ['hud-bug-net', 'receipt-bug-net'] },
  },
  {
    id: 'book-of-mudora', name: 'Book of Mudora', item: 'item-030',
    held: { row: 4, receipts: [29], files: ['hud-book-of-mudora', 'receipt-book-of-mudora'], tiles: [0x24] },
    cast: [{ by: 'sprite', spriteType: 0x3b, when: { screen: ['screen-165'] } }],
  },
  {
    id: 'bottle', name: 'Bottle', item: 'item-023',
    held: { row: 1, receipts: [22], files: ['hud-bottle', 'receipt-bottle-empty'] },
  },
  {
    id: 'red-potion', name: 'Bottle (Red Potion)', item: 'item-044',
    held: { row: 1, receipts: [43, 46], files: ['hud-bottle-red', 'receipt-bottle-red-potion'], shopTile: 0x00 },
    cast: [{ by: 'sprite', spriteType: 0xbb }],
  },
  {
    id: 'green-potion', name: 'Bottle (Green Potion)', item: 'item-045',
    held: { row: 4, receipts: [44, 47], files: ['hud-bottle-green', 'receipt-bottle-green-potion'] },
  },
  {
    id: 'blue-potion', name: 'Bottle (Blue Potion)', item: 'item-046',
    held: { row: 2, receipts: [45, 48], files: ['hud-bottle-blue', 'receipt-bottle-blue-potion'] },
  },
  {
    id: 'bottle-fairy', name: 'Bottle (Fairy)', item: 'item-062',
    held: { row: 2, receipts: [61], files: ['hud-bottle-fairy', 'receipt-bottle-fairy'] },
  },
  {
    id: 'bottle-bee', name: 'Bottle (Bee)', item: 'item-061',
    held: { row: 2, receipts: [60, 72, 14], files: ['hud-bottle-bee', 'receipt-bottle-bee', 'hud-bottle-good-bee', 'receipt-bottle-good-bee'] },
  },
];

export { TOOL_ITEMS };
