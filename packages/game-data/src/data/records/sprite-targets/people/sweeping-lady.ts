/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const SWEEPING_LADY: CharacterTargetSpec = {
  id: 'target-sweeping-lady',
  name: 'Sweeping Lady',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x2a },
    { by: 'scene', scene: 'credits', entry: 12 },
  ],
  cells: [
    { from: 'sheet', sheet: 74, palette: 'row7', tiles: [
      0x0a, 0x0b, 0x0c, 0x0d, 0x0e, 0x0f, 0x1a, 0x1b, 0x1c, 0x1d, 0x1e, 0x1f,
    ] },
  ],
  palettes: [
    { id: 'row3', row: 3, label: 'Row 3', followsGame: true, source: { table: 'spriteMain', first: 30, count: 15, at: 1 } },
    { id: 'row7', row: 7, label: 'Row 7', followsGame: true, source: { table: 'armor', first: 0, count: 15, at: 1 } },
  ],
  poses: [
    [['s74-0e', 0, -8, 16], ['s74-0c', 0, 4, 16]],
    [['s74-0e', 0, -7, 16], ['s74-0a', 0, 5, 16]],
  ],
  animations: [
    [[1, 16], [0, 16]],
  ],
  screens: ['screen-031'],
};

export { SWEEPING_LADY };
