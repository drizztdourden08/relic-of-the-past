/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const PIKITS_LOOT: CharacterTargetSpec = {
  id: 'target-pikits-loot',
  name: 'Things Pikit Steals',
  kind: 'object',
  partOf: ['target-pikit'],
  cast: [
    { by: 'sprite', spriteType: 0xaa },
  ],
  cells: [
    { from: 'streamed', sheet: 10, high: true, palette: 'row2', tiles: [0x23, 0x2e, 0x2f, 0x33, 0x3e, 0x3f] },
    { from: 'streamed', sheet: 92, high: true, palette: 'row4', tiles: [0x00, 0x01, 0x02, 0x10, 0x11, 0x12] },
    { from: 'sheet', sheet: 27, palette: 'row7', tiles: [0x2a, 0x2b, 0x3a, 0x3b] },
    { from: 'sheet', sheet: 27, palette: 'row4', tiles: [0x2c, 0x3c] },
  ],
  palettes: [
    { id: 'row2', row: 2, label: 'Row 2', followsGame: true, source: { table: 'spriteMain', first: 75, count: 15, at: 1 } },
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
    { id: 'row7', row: 7, label: 'Row 7', followsGame: true, source: { table: 'armor', first: 0, count: 15, at: 1 } },
  ],
  poses: [
    [['h10-3f', 8, 7, 8], ['h10-3e', 0, 7, 8], ['h10-2f', 8, -1, 8], ['h10-2e', 0, -1, 8]],
    [['h92-10', 4, 7, 8], ['h92-00', 4, -1, 8]],
    [['h10-33', 4, 7, 8], ['h10-23', 4, -1, 8]],
    [['s27-3b', 8, 7, 8], ['s27-3a', 0, 7, 8], ['s27-2b', 8, -1, 8], ['s27-2a', 0, -1, 8]],
    [['h92-12', 4, 7, 8], ['h92-02', 4, -1, 8]],
    [['s27-3c', 4, 7, 8], ['s27-2c', 4, -1, 8]],
    [['h92-11', 4, 7, 8], ['h92-01', 4, -1, 8]],
  ],
  animations: [
    [[1, 14], [6, 6], [4, 7]],
  ],
  screens: ['screen-291', 'screen-244', 'screen-283', 'screen-299', 'screen-284', 'screen-316'],
};

export { PIKITS_LOOT };
