/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const STUMPY: CharacterTargetSpec = {
  id: 'target-stumpy',
  name: 'Stumpy',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x2e },
  ],
  cells: [
    { from: 'sheet', sheet: 76, palette: 'row3', tiles: [
      0x08, 0x09, 0x0a, 0x0b, 0x18, 0x19, 0x1a, 0x1b, 0x26, 0x27, 0x28, 0x29, 0x36, 0x37, 0x38, 0x39,
    ] },
    { from: 'sheet', sheet: 76, palette: 'row0', tiles: [0x0c, 0x0d, 0x1c, 0x1d, 0x2c, 0x2d] },
  ],
  palettes: [
    { id: 'row0', row: 0, label: 'Row 0', followsGame: true, source: { table: 'spriteAux3', first: 21, count: 7, at: 1 } },
    { id: 'row3', row: 3, label: 'Row 3', followsGame: true, source: { table: 'spriteMain', first: 90, count: 15, at: 1 } },
  ],
  poses: [
    [['s76-26', 0, -16, 16], ['s76-08', 0, -8, 16]],
    [['s76-26', 0, -16, 16], ['s76-0a', 0, -8, 16]],
    [['s76-28', 0, -16, 16], ['s76-0a', 0, -8, 16]],
    [['s76-0c', 0, -16, 16], ['s76-1c', 0, -8, 16]],
  ],
  animations: [],
  screens: ['screen-274'],
};

export { STUMPY };
