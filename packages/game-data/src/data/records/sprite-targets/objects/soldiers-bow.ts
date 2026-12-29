/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const SOLDIERS_BOW: CharacterTargetSpec = {
  id: 'target-soldiers-bow',
  name: 'Soldiers\' Bow',
  kind: 'object',
  partOf: ['target-blue-archer', 'target-bush-archer'],
  cast: [
    { by: 'sprite', spriteType: 0x46 },
    { by: 'sprite', spriteType: 0x47 },
  ],
  cells: [
    { from: 'sheet', sheet: 72, palette: 'row6', tiles: [0x0a, 0x0b, 0x1a, 0x1b] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 7, count: 7, at: 1 } },
  ],
  poses: [
    [['s72-0b', 11, -2, 8, 'x'], ['s72-0a', 14, -6, 8, 'xy'], ['s72-0a', 6, -6, 8, 'y']],
    [['s72-0a', 7, 7, 8, 'x'], ['s72-0a', -1, 7, 8]],
    [['s72-0b', 11, 6, 8, 'xy'], ['s72-0b', 11, -2, 8, 'x']],
    [['s72-0b', -5, 6, 8, 'y'], ['s72-0b', -5, -2, 8]],
    [['s72-1a', 7, 6, 8, 'x'], ['s72-1a', -1, 6, 8]],
    [['s72-1b', 12, 6, 8, 'xy'], ['s72-1b', 12, -2, 8, 'x']],
    [['s72-1b', -4, 6, 8, 'y'], ['s72-1b', -4, -2, 8]],
  ],
  animations: [
    [[2, 65], [5, 8]],
    [[3, 72], [6, 8]],
    [[1, 75], [4, 8]],
  ],
  screens: ['screen-150', 'screen-078', 'screen-080', 'screen-065', 'screen-073', 'screen-081', 'screen-066', 'screen-074'],
};

export { SOLDIERS_BOW };
