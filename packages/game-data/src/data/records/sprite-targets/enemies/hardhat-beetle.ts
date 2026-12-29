/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const HARDHAT_BEETLE: CharacterTargetSpec = {
  id: 'target-hardhat-beetle',
  name: 'Hardhat Beetle',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x26 },
  ],
  cells: [
    { from: 'sheet', sheet: 30, palette: 'row4', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x08, 0x09, 0x0a, 0x0b, 0x0c, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15, 0x16,
      0x17, 0x18, 0x19, 0x1a, 0x1b,
    ] },
  ],
  palettes: [
    { id: 'row3', row: 3, label: 'Row 3', followsGame: true, source: { table: 'spriteMain', first: 30, count: 15, at: 1 } },
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s30-00', 0, -4, 16], ['s30-02', 0, 2, 16]],
    [['s30-00', 0, -5, 16], ['s30-04', 0, 2, 16]],
    [['s30-06', 0, 0, 16]],
    [['s30-0c', 4, 4, 8]],
    [['s30-08', 0, 0, 16]],
    [['s30-0a', 0, 0, 16]],
  ],
  animations: [
    [[0, 4], [1, 4]],
  ],
  screens: [
    'screen-104', 'screen-343', 'screen-111', 'screen-351', 'screen-464', 'screen-369', 'screen-371', 'screen-382',
    'screen-390', 'screen-391', 'screen-392', 'screen-407',
  ],
};

export { HARDHAT_BEETLE };
