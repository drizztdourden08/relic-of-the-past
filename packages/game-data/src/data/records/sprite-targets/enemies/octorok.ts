/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const OCTOROK: CharacterTargetSpec = {
  id: 'target-octorok',
  name: 'Octorok',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x08 },
  ],
  cells: [
    { from: 'sheet', sheet: 12, palette: 'row6', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x10, 0x11, 0x12, 0x13, 0x20, 0x21, 0x22, 0x23, 0x29, 0x2a, 0x2b, 0x30, 0x31, 0x32, 0x33, 0x39,
      0x3a, 0x3b,
    ] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 7, count: 7, at: 1 } },
  ],
  poses: [
    [['s12-3a', 4, 9, 8], ['s12-00', 0, 0, 16]],
    [['s12-3b', 8, 6, 8, 'x'], ['s12-20', 0, 0, 16, 'x']],
    [['s12-3b', 8, 6, 8, 'x'], ['s12-22', 0, 0, 16, 'x']],
    [['s12-3b', 0, 6, 8], ['s12-20', 0, 0, 16]],
    [['s12-3b', 0, 6, 8], ['s12-22', 0, 0, 16]],
    [['s12-3a', 4, 9, 8, 'x'], ['s12-02', 0, 0, 16, 'x']],
    [['s12-3a', 4, 9, 8], ['s12-02', 0, 0, 16]],
    [['s12-2b', 8, 6, 8, 'x'], ['s12-20', 0, 0, 16, 'x']],
    [['s12-29', 9, 6, 8, 'x'], ['s12-20', 0, 0, 16, 'x']],
    [['s12-2b', 0, 6, 8], ['s12-20', 0, 0, 16]],
    [['s12-2b', 8, 6, 8, 'x'], ['s12-22', 0, 0, 16, 'x']],
    [['s12-29', -1, 6, 8], ['s12-20', 0, 0, 16]],
    [['s12-29', 9, 6, 8, 'x'], ['s12-22', 0, 0, 16, 'x']],
    [['s12-2b', 0, 6, 8], ['s12-22', 0, 0, 16]],
    [['s12-2a', 4, 9, 8], ['s12-00', 0, 0, 16]],
    [['s12-39', 4, 9, 8], ['s12-00', 0, 0, 16]],
  ],
  animations: [
    [[1, 8], [2, 8]],
    [[3, 8], [4, 8]],
    [[0, 8], [5, 8], [0, 8], [6, 8]],
  ],
  screens: [
    'screen-079', 'screen-086', 'screen-088', 'screen-065', 'screen-081', 'screen-074', 'screen-098', 'screen-073',
    'screen-066',
  ],
};

export { OCTOROK };
