/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const TOPPOS_GRASS: CharacterTargetSpec = {
  id: 'target-toppos-grass',
  name: 'Toppo\'s Grass',
  kind: 'object',
  partOf: ['target-toppo'],
  cast: [
    { by: 'sprite', spriteType: 0x4d },
  ],
  cells: [
    { from: 'common', palette: 'row1', tiles: [0xc8, 0xca] },
  ],
  palettes: [
    { id: 'row1', row: 1, label: 'Row 1', followsGame: true, source: { table: 'spriteMain', first: 0, count: 15, at: 1 } },
  ],
  poses: [
    [['c-c8', 8, 8, 8, 'x'], ['c-c8', 0, 8, 8]],
    [['c-ca', 8, 8, 8, 'x'], ['c-ca', 0, 8, 8]],
  ],
  animations: [
    [[0, 4], [1, 4]],
  ],
  screens: ['screen-073', 'screen-066'],
};

export { TOPPOS_GRASS };
