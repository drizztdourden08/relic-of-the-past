/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const CROW: CharacterTargetSpec = {
  id: 'target-crow',
  name: 'Crow',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x00 },
    { by: 'scene', scene: 'credits', entry: 14 },
  ],
  cells: [
    { from: 'sheet', sheet: 17, palette: 'row4', tiles: [
      0x04, 0x05, 0x06, 0x07, 0x08, 0x09, 0x14, 0x15, 0x16, 0x17, 0x18, 0x19,
    ] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
    { id: 'row7', row: 7, label: 'Row 7', followsGame: true, source: { table: 'armor', first: 0, count: 15, at: 1 } },
  ],
  poses: [
    [['s17-08', 0, 0, 16]],
    [['s17-08', 0, 0, 16, 'x']],
    [['s17-04', 0, 0, 16]],
    [['s17-06', 0, 0, 16]],
    [['s17-04', 0, 0, 16, 'x']],
    [['s17-06', 0, 0, 16, 'x']],
  ],
  animations: [
    [[2, 2], [3, 2]],
    [[4, 2], [5, 2]],
    [[0, 1], [1, 120]],
  ],
  screens: [
    'screen-028', 'screen-052', 'screen-092', 'screen-073', 'screen-081', 'screen-097', 'screen-058', 'screen-066',
    'screen-074',
  ],
};

export { CROW };
