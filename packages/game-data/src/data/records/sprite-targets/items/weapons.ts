/* @layer shared-game @kind data */
import type { ItemTargetSpec } from '../../../sprite-targets/item-target';

const WEAPON_ITEMS: readonly ItemTargetSpec[] = [
  {
    id: 'fighter-sword', name: 'Fighter Sword', item: 'item-074',
    held: { row: 5, narrow: true, receipts: [0, 73], files: ['hud-fighter-sword', 'receipt-fighter-sword', 'receipt-fighter-sword-uncle'] },
    gear: { sword: 0, shield: 0 },
  },
  {
    id: 'master-sword', name: 'Master Sword', item: 'item-002',
    held: { row: 5, narrow: true, receipts: [1], files: ['hud-master-sword', 'receipt-master-sword'] },
    gear: { sword: 1, shield: 0 },
  },
  {
    id: 'tempered-sword', name: 'Tempered Sword', item: 'item-003',
    held: { row: 5, narrow: true, receipts: [2], files: ['hud-tempered-sword', 'receipt-tempered-sword'] },
    gear: { sword: 2, shield: 0 },
  },
  {
    id: 'golden-sword', name: 'Golden Sword', item: 'item-004',
    held: { row: 5, narrow: true, receipts: [3], files: ['hud-golden-sword', 'receipt-golden-sword'] },
    gear: { sword: 3, shield: 0 },
  },
  {
    id: 'bow', name: 'Bow', item: 'item-012',
    held: { row: 1, narrow: true, receipts: [11], files: ['hud-bow-no-arrows', 'receipt-bow-no-arrows'] },
  },
  {
    id: 'bow-and-arrows', name: 'Bow and Arrows', item: 'item-059',
    held: { row: 2, receipts: [58], files: ['hud-bow', 'receipt-bow'] },
  },
  {
    id: 'silver-bow', name: 'Silver Bow', item: 'item-060',
    held: { row: 1, receipts: [59], files: ['hud-silver-bow', 'receipt-silver-bow'] },
  },
  {
    id: 'blue-boomerang', name: 'Blue Boomerang', item: 'item-013',
    held: { row: 2, narrow: true, receipts: [12], files: ['hud-blue-boomerang', 'receipt-blue-boomerang'] },
  },
  {
    id: 'red-boomerang', name: 'Red Boomerang', item: 'item-043',
    held: { row: 1, narrow: true, receipts: [42], files: ['hud-red-boomerang', 'receipt-red-boomerang'] },
  },
  {
    id: 'hookshot', name: 'Hookshot', item: 'item-011',
    held: { row: 1, narrow: true, receipts: [10], files: ['hud-hookshot', 'receipt-hookshot'] },
  },
  {
    id: 'hammer', name: 'Hammer', item: 'item-010',
    held: { row: 1, narrow: true, receipts: [9], files: ['hud-hammer', 'receipt-hammer'] },
  },
];

export { WEAPON_ITEMS };
