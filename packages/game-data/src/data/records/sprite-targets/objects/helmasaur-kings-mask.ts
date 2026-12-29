/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const HELMASAUR_KINGS_MASK: CharacterTargetSpec = {
  id: 'target-helmasaur-kings-mask',
  name: 'Helmasaur King\'s Mask',
  kind: 'object',
  partOf: ['target-helmasaur-king'],
  cast: [
    { by: 'sprite', spriteType: 0x92 },
    { by: 'sprite', spriteType: 0x70 },
  ],
  cells: [
    { from: 'sheet', sheet: 58, palette: 'row6', tiles: [0x2e, 0x2f, 0x3e, 0x3f] },
    { from: 'sheet', sheet: 62, palette: 'row6', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x08, 0x09, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15, 0x16, 0x17, 0x18, 0x19,
      0x20, 0x21, 0x22, 0x23, 0x30, 0x31, 0x32, 0x33,
    ] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 84, count: 7, at: 1 } },
  ],
  poses: [
    [
      ['s58-2e', -16, -5, 16], ['s62-00', 0, -5, 16], ['s58-2e', 16, -5, 16, 'x'], ['s62-02', -16, 11, 16],
      ['s62-04', 0, 11, 16], ['s62-02', 16, 11, 16, 'x'], ['s62-06', -8, 27, 16], ['s62-06', 8, 27, 16, 'x'],
    ],
    [
      ['s58-2e', -16, -5, 16], ['s62-00', 0, -5, 16], ['s58-2e', 16, -5, 16, 'x'], ['s62-08', -16, 11, 16],
      ['s62-04', 0, 11, 16], ['s62-02', 16, 11, 16, 'x'], ['s62-06', -8, 27, 16], ['s62-06', 8, 27, 16, 'x'],
    ],
    [['s62-20', 0, 0, 16, 'x']],
    [['s62-20', 0, 0, 16]],
    [['s62-08', 0, 0, 16, 'x']],
    [['s62-22', 0, 0, 16]],
    [['s62-00', 0, 0, 16, 'x']],
    [['s62-04', 0, 0, 16, 'x']],
    [['s62-22', 0, 0, 16, 'x']],
  ],
  animations: [],
  screens: ['screen-373'],
};

export { HELMASAUR_KINGS_MASK };
