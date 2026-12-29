/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const FROG: CharacterTargetSpec = {
  id: 'target-frog',
  name: 'Frog',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x1a },
    { by: 'follower', follower: 7 },
  ],
  cells: [
    { from: 'sheet', sheet: 21, palette: 'row4', tiles: [0x08, 0x09, 0x18, 0x19] },
    { from: 'streamed', sheet: 102, palette: 'row4', tiles: [
      0x26, 0x27, 0x28, 0x29, 0x2a, 0x2b, 0x2c, 0x2d, 0x36, 0x37, 0x38, 0x39, 0x3a, 0x3b, 0x3c, 0x3d,
    ] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s21-08', 0, 0, 16]],
    [['v102-2c', 0, 0, 16, 'x']],
    [['v102-28', 0, 0, 16, 'x']],
    [['v102-28', 0, 0, 16]],
    [['v102-2a', 0, 0, 16, 'x']],
    [['v102-2c', 0, 0, 16]],
    [['v102-26', 0, 0, 16]],
    [['v102-2a', 0, 0, 16]],
    [['v102-26', 0, 0, 16, 'x']],
  ],
  animations: [
    [[5, 6], [1, 8]],
    [[6, 6], [3, 8]],
    [[7, 5], [4, 8]],
    [[8, 5], [2, 8]],
  ],
  screens: ['screen-266', 'screen-223'],
};

export { FROG };
