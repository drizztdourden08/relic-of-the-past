/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const ROPE: CharacterTargetSpec = {
  id: 'target-rope',
  name: 'Rope',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x6e },
  ],
  cells: [
    { from: 'sheet', sheet: 28, palette: 'row6', tiles: [
      0x24, 0x25, 0x26, 0x27, 0x28, 0x29, 0x2a, 0x2b, 0x34, 0x35, 0x36, 0x37, 0x38, 0x39, 0x3a, 0x3b,
    ] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 7, count: 7, at: 1 } },
  ],
  poses: [
    [['s28-28', 0, 0, 16]],
    [['s28-2a', 0, 0, 16]],
    [['s28-2a', 0, 0, 16, 'x']],
    [['s28-28', 0, 0, 16, 'x']],
    [['s28-26', 0, 0, 16, 'x']],
    [['s28-26', 0, 0, 16]],
    [['s28-24', 0, 0, 16]],
    [['s28-24', 0, 0, 16, 'x']],
  ],
  animations: [
    [[0, 2], [1, 2]],
    [[3, 2], [2, 2]],
    [[5, 4], [4, 4]],
    [[6, 4], [7, 4]],
  ],
  screens: ['screen-112', 'screen-116'],
};

export { ROPE };
