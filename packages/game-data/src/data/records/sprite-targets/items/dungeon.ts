/* @layer shared-game @kind data */
import type { ItemTargetSpec } from '../../../sprite-targets/item-target';

const DUNGEON_ITEMS: readonly ItemTargetSpec[] = [
  {
    id: 'small-key', name: 'Small Key', item: 'item-037',
    held: { row: 2, narrow: true, receipts: [36], files: ['receipt-small-key', 'drop-small-key'], tiles: [0x6b] },
    cast: [{ by: 'sprite', spriteType: 0xe4 }],
  },
  {
    id: 'big-key', name: 'Big Key', item: 'item-051',
    held: { row: 4, receipts: [50], files: ['hud-big-key', 'hud-big-key-chest', 'receipt-big-key', 'drop-big-key'], tiles: [0x24] },
    cast: [{ by: 'sprite', spriteType: 0xe5 }],
  },
  {
    id: 'compass', name: 'Compass', item: 'item-038',
    held: { row: 2, receipts: [37], files: ['hud-compass', 'receipt-compass'] },
  },
  {
    id: 'map', name: 'Map', item: 'item-052',
    held: { row: 4, receipts: [51], files: ['hud-map', 'receipt-dungeon-map'] },
  },
  {
    id: 'green-pendant', name: 'Green Pendant', item: 'item-056',
    held: { row: 4, receipts: [55], files: ['hud-green-pendant', 'receipt-green-pendant'] },
  },
  {
    id: 'blue-pendant', name: 'Blue Pendant', item: 'item-058',
    held: { row: 2, receipts: [57], files: ['hud-blue-pendant', 'receipt-blue-pendant'] },
  },
  {
    id: 'red-pendant', name: 'Red Pendant', item: 'item-057',
    held: { row: 1, receipts: [56], files: ['hud-red-pendant', 'receipt-red-pendant'] },
  },
  {
    id: 'heart-container', name: 'Heart Container', item: 'item-039',
    held: { row: 1, receipts: [38, 62, 63], files: ['receipt-heart-container'], tiles: [0x24] },
    cast: [{ by: 'sprite', spriteType: 0xea }],
  },
  {
    id: 'heart-piece', name: 'Piece of Heart', item: 'item-024',
    held: { row: 1, receipts: [23], files: ['receipt-heart-piece'], tiles: [0xe0] },
    cast: [{ by: 'sprite', spriteType: 0xeb }],
  },
];

export { DUNGEON_ITEMS };
