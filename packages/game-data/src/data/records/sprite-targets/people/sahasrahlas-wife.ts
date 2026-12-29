/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const SAHASRAHLAS_WIFE: CharacterTargetSpec = {
  id: 'target-sahasrahlas-wife',
  name: 'Sahasrahla\'s Wife',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x78 },
    { by: 'scene', scene: 'credits', entry: 2 },
  ],
  cells: [
    { from: 'sheet', sheet: 52, palette: 'row3', tiles: [0x2e, 0x2f, 0x39, 0x3e, 0x3f] },
    { from: 'sheet', sheet: 74, palette: 'row3', tiles: [0x0e, 0x0f, 0x1e, 0x1f] },
    { from: 'sheet', sheet: 75, palette: 'row3', tiles: [0x28, 0x29, 0x38, 0x39] },
  ],
  palettes: [
    { id: 'row3', row: 3, label: 'Row 3', followsGame: true, source: { table: 'spriteMain', first: 30, count: 15, at: 1 } },
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s74-0e', 0, -4, 16], ['s75-28', 0, 5, 16, 'x']],
    [['s74-0e', 0, -5, 16], ['s75-28', 0, 5, 16]],
    [['s52-39', 8, 15, 8], ['s74-0e', 0, 0, 16], ['s52-2e', 0, 10, 16]],
  ],
  animations: [
    [[1, 16], [0, 16]],
  ],
  screens: ['screen-491'],
};

export { SAHASRAHLAS_WIFE };
