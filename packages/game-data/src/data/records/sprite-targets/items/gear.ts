/* @layer shared-game @kind data */
import type { ItemTargetSpec } from '../../../sprite-targets/item-target';

const GEAR_ITEMS: readonly ItemTargetSpec[] = [
  {
    id: 'fighter-shield', name: 'Blue Shield', item: 'item-005',
    held: { row: 5, narrow: true, receipts: [4], files: ['hud-fighters-shield', 'receipt-fighters-shield'] },
    gear: { sword: 0, shield: 0 },
  },
  {
    id: 'fire-shield', name: 'Red Shield', item: 'item-006',
    held: { row: 5, receipts: [5], files: ['hud-fire-shield', 'receipt-fire-shield'], shopTile: 0x0c },
    cast: [{ by: 'sprite', spriteType: 0xbb }],
    gear: { sword: 0, shield: 1 },
  },
  {
    id: 'mirror-shield', name: 'Mirror Shield', item: 'item-007',
    held: { row: 5, receipts: [6], files: ['hud-mirror-shield', 'receipt-mirror-shield'] },
    gear: { sword: 0, shield: 2 },
  },
  {
    id: 'blue-mail', name: 'Blue Mail', item: 'item-035',
    held: { row: 2, receipts: [34], files: ['hud-blue-mail', 'receipt-blue-mail'] },
  },
  {
    id: 'red-mail', name: 'Red Mail', item: 'item-036',
    held: { row: 1, receipts: [35], files: ['hud-red-mail', 'receipt-red-mail'] },
  },
  {
    id: 'pegasus-boots', name: 'Pegasus Boots', item: 'item-076',
    held: { row: 1, receipts: [75], files: ['hud-pegasus-boots', 'receipt-pegasus-boots'] },
  },
  {
    id: 'power-glove', name: 'Power Glove', item: 'item-028',
    held: { row: 1, receipts: [27], files: ['hud-power-glove', 'receipt-power-glove'] },
  },
  {
    id: 'titans-mitts', name: 'Titans Mitts', item: 'item-029',
    held: { row: 4, receipts: [28], files: ['hud-titans-mitts', 'receipt-titans-mitt'] },
  },
  {
    id: 'flippers', name: 'Flippers', item: 'item-031',
    held: { row: 2, receipts: [30], files: ['hud-flippers', 'receipt-flippers'], tiles: [0x24] },
    cast: [{ by: 'sprite', spriteType: 0xc0, when: { screen: ['screen-023'] } }],
  },
  {
    id: 'moon-pearl', name: 'Moon Pearl', item: 'item-032',
    held: { row: 1, receipts: [31], files: ['hud-moon-pearl', 'receipt-moon-pearl'] },
  },
];

export { GEAR_ITEMS };
