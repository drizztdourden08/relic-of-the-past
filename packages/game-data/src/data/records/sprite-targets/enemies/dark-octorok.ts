/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const DARK_OCTOROK: CharacterTargetSpec = {
  id: 'target-dark-octorok',
  name: 'Dark World Octorok',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x08 },
  ],
  cells: [
    { from: 'sheet', sheet: 24, palette: 'row6', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x10, 0x11, 0x12, 0x13, 0x20, 0x21, 0x22, 0x23, 0x29, 0x2a, 0x2b, 0x30, 0x31, 0x32, 0x33, 0x39,
      0x3a, 0x3b,
    ] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 35, count: 7, at: 1 } },
  ],
  poses: [
    [['s24-3a', 4, 9, 8], ['s24-00', 0, 0, 16]],
    [['s24-3b', 8, 6, 8, 'x'], ['s24-20', 0, 0, 16, 'x']],
    [['s24-3b', 0, 6, 8], ['s24-22', 0, 0, 16]],
    [['s24-3b', 0, 6, 8], ['s24-20', 0, 0, 16]],
    [['s24-3b', 8, 6, 8, 'x'], ['s24-22', 0, 0, 16, 'x']],
    [['s24-3a', 4, 9, 8], ['s24-02', 0, 0, 16]],
    [['s24-3a', 4, 9, 8, 'x'], ['s24-02', 0, 0, 16, 'x']],
    [['s24-2b', 0, 6, 8], ['s24-20', 0, 0, 16]],
    [['s24-2b', 0, 6, 8], ['s24-22', 0, 0, 16]],
    [['s24-29', -1, 6, 8], ['s24-22', 0, 0, 16]],
    [['s24-29', -1, 6, 8], ['s24-20', 0, 0, 16]],
    [['s24-2b', 8, 6, 8, 'x'], ['s24-20', 0, 0, 16, 'x']],
    [['s24-29', 9, 6, 8, 'x'], ['s24-20', 0, 0, 16, 'x']],
    [['s24-2b', 8, 6, 8, 'x'], ['s24-22', 0, 0, 16, 'x']],
    [['s24-2a', 4, 9, 8], ['s24-00', 0, 0, 16]],
    [['s24-39', 4, 9, 8], ['s24-00', 0, 0, 16]],
  ],
  animations: [
    [[1, 8], [4, 8]],
    [[3, 8], [2, 8]],
    [[0, 8], [6, 8], [0, 8], [5, 8]],
  ],
  screens: ['screen-311', 'screen-316', 'screen-299', 'screen-315'],
};

export { DARK_OCTOROK };
