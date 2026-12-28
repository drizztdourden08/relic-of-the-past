/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const ZELDA: CharacterTargetSpec = {
  id: 'target-zelda',
  name: 'Princess Zelda',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x76 },
    { by: 'follower', follower: 1 },
    { by: 'sprite', spriteType: 0xab },
    { by: 'sprite', spriteType: 0xc1 },
    { by: 'scene', scene: 'credits', entry: 0 },
    { by: 'scene', scene: 'intro', entry: 3 },
  ],
  cells: [
    { from: 'sheet', sheet: 53, palette: 'row5', tiles: [0x04, 0x05, 0x14, 0x15] },
    { from: 'sheet', sheet: 53, palette: 'row4', tiles: [0x06, 0x07, 0x16, 0x17] },
    { from: 'sheet', sheet: 85, palette: 'row6', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15,
    ] },
    { from: 'sheet', sheet: 85, palette: 'row4', tiles: [0x28, 0x29, 0x2a, 0x2b, 0x38, 0x39, 0x3a, 0x3b] },
    { from: 'streamed', sheet: 100, palette: 'row4', tiles: [
      0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x08, 0x09, 0x0a, 0x0b, 0x0c, 0x0d, 0x12, 0x13, 0x14, 0x15, 0x16, 0x17, 0x18, 0x19,
      0x1a, 0x1b, 0x1c, 0x1d,
    ] },
    { from: 'streamed', sheet: 85, palette: 'row4', tiles: [0x28, 0x29, 0x38, 0x39] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 21, count: 7, at: 1 } },
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 126, count: 7, at: 1 } },
  ],
  poses: [
    [['s85-00', -4, 0, 16], ['s85-01', 4, 0, 16]],
    [['s85-03', -4, 0, 16], ['s85-04', 4, 0, 16]],
    [['v100-02', 0, 0, 16], ['v100-0c', 0, 10, 16, 'x']],
    [['v85-28', 1, -7, 16], ['v100-0a', 1, 3, 16]],
    [['v100-04', 1, -7, 16, 'x'], ['v100-08', 1, 3, 16, 'x']],
    [['v100-04', 1, -7, 16], ['v100-08', 1, 3, 16]],
    [['v100-02', 1, -7, 16], ['v100-0c', 1, 3, 16]],
    [['v85-28', 0, 0, 16], ['v100-0a', 0, 10, 16, 'x']],
    [['s85-28', 0, 0, 16], ['s85-2a', 0, 10, 16]],
    [['v100-04', 0, 0, 16], ['v100-06', 0, 10, 16]],
    [['v100-04', 0, 0, 16, 'x'], ['v100-06', 0, 10, 16, 'x']],
    [['s53-04', 8, 0, 16], ['s53-06', 0, 11, 16], ['s53-06', 16, 11, 16, 'x']],
  ],
  animations: [
    [[6, 5], [2, 8]],
    [[9, 6], [5, 8]],
    [[10, 5], [4, 8]],
    [[3, 7], [7, 8]],
    [[0, 120], [1, 120]],
  ],
  screens: ['screen-110', 'screen-133', 'screen-103'],
};

export { ZELDA };
