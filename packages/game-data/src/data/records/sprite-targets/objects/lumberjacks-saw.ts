/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const LUMBERJACKS_SAW: CharacterTargetSpec = {
  id: 'target-lumberjacks-saw',
  name: 'Lumberjacks\' Saw',
  kind: 'object',
  partOf: ['target-lumberjacks'],
  cast: [
    { by: 'sprite', spriteType: 0x2c },
    { by: 'scene', scene: 'credits', entry: 8 },
  ],
  cells: [
    { from: 'sheet', sheet: 74, palette: 'row4', tiles: [0x3e, 0x3f] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [
      ['s74-3e', -19, 5, 8], ['s74-3f', -11, 5, 8], ['s74-3f', -3, 5, 8], ['s74-3f', 5, 5, 8], ['s74-3f', 13, 5, 8],
      ['s74-3f', 21, 5, 8], ['s74-3e', 29, 5, 8, 'x'],
    ],
  ],
  animations: [],
  screens: ['screen-051'],
};

export { LUMBERJACKS_SAW };
