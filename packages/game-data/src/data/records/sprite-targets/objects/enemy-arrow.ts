/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const ENEMY_ARROW: CharacterTargetSpec = {
  id: 'target-enemy-arrow',
  name: 'Enemy Arrow',
  kind: 'object',
  partOf: ['target-blue-archer', 'target-bush-archer'],
  cast: [
    { by: 'sprite', spriteType: 0x1b },
    { by: 'sprite', spriteType: 0x46 },
    { by: 'sprite', spriteType: 0x47 },
  ],
  cells: [
    { from: 'streamed', sheet: 0, high: true, palette: 'row4', tiles: [0x2a, 0x2b, 0x3a, 0x3b, 0x3c, 0x3d] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['h0-2b', 0, 0, 8], ['h0-2a', 0, -8, 8]],
    [['h0-2a', 0, 8, 8, 'y'], ['h0-2b', 0, 0, 8, 'y']],
    [['h0-3a', 8, 0, 8, 'x'], ['h0-3d', 0, 0, 8, 'x']],
    [['h0-3a', 10, 2, 8], ['h0-3d', 18, 2, 8]],
    [['h0-3b', 0, 0, 8, 'y'], ['h0-3a', -8, 0, 8]],
    [['h0-2a', 0, 8, 8, 'y'], ['h0-3c', 0, 0, 8, 'y']],
    [['h0-3c', 0, 0, 8], ['h0-2a', 0, -8, 8]],
    [['h0-3a', 8, 0, 8, 'x'], ['h0-3b', 0, 0, 8, 'xy']],
    [['h0-3d', 0, 0, 8], ['h0-3a', -8, 0, 8]],
    [['h0-3a', 10, 2, 8], ['h0-3d', -494, 2, 8]],
  ],
  animations: [
    [[7, 46], [2, 51]],
    [[0, 52], [6, 46]],
    [[4, 42], [8, 40]],
  ],
  screens: ['screen-150', 'screen-078', 'screen-080', 'screen-065', 'screen-073', 'screen-081', 'screen-066', 'screen-074'],
};

export { ENEMY_ARROW };
