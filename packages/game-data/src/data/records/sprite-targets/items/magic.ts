/* @layer shared-game @kind data */
import type { ItemTargetSpec } from '../../../sprite-targets/item-target';

const MAGIC_ITEMS: readonly ItemTargetSpec[] = [
  {
    id: 'fire-rod', name: 'Fire Rod', item: 'item-008',
    held: { row: 1, narrow: true, receipts: [7], files: ['hud-fire-rod', 'receipt-fire-rod'] },
  },
  {
    id: 'ice-rod', name: 'Ice Rod', item: 'item-009',
    held: { row: 2, narrow: true, receipts: [8], files: ['hud-ice-rod', 'receipt-ice-rod'] },
  },
  {
    id: 'cane-of-somaria', name: 'Cane of Somaria', item: 'item-022',
    held: { row: 1, narrow: true, receipts: [21], files: ['hud-cane-of-somaria', 'receipt-cane-of-somaria'] },
  },
  {
    id: 'cane-of-byrna', name: 'Cane of Byrna', item: 'item-025',
    held: { row: 2, narrow: true, receipts: [24], files: ['hud-cane-of-byrna', 'receipt-cane-of-byrna'] },
  },
  {
    id: 'bombos', name: 'Bombos', item: 'item-016',
    held: { row: 4, receipts: [15], files: ['hud-bombos', 'receipt-bombos'] },
  },
  {
    id: 'ether', name: 'Ether', item: 'item-017',
    held: { row: 4, receipts: [16], files: ['hud-ether', 'receipt-ether'] },
  },
  {
    id: 'quake', name: 'Quake', item: 'item-018',
    held: { row: 4, receipts: [17], files: ['hud-quake', 'receipt-quake'], tiles: [0x24] },
    cast: [{ by: 'sprite', spriteType: 0xc0, when: { screen: ['screen-231'] } }],
  },
  {
    id: 'magic-powder', name: 'Magic Powder', item: 'item-014',
    held: { row: 2, receipts: [13], files: ['hud-magic-powder', 'receipt-magic-powder'] },
  },
  {
    id: 'mushroom', name: 'Mushroom', item: 'item-042',
    held: { row: 4, receipts: [41], files: ['hud-mushroom', 'receipt-mushroom'], tiles: [0x24] },
    cast: [{ by: 'sprite', spriteType: 0xe7 }],
  },
  {
    id: 'magic-cape', name: 'Cape', item: 'item-026',
    held: { row: 1, receipts: [25], files: ['hud-cape', 'receipt-magic-cape'] },
  },
  {
    id: 'magic-mirror', name: 'Magic Mirror', item: 'item-027',
    held: { row: 2, receipts: [26], files: ['hud-magic-mirror', 'receipt-magic-mirror'] },
  },
];

export { MAGIC_ITEMS };
