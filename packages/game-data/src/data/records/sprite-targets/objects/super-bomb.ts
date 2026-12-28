/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const SUPER_BOMB: CharacterTargetSpec = {
  id: 'target-super-bomb',
  name: 'Super Bomb',
  kind: 'object',
  cast: [
    { by: 'sprite', spriteType: 0xb5 },
    { by: 'follower', follower: 13 },
  ],
  cells: [
    { from: 'sheet', sheet: 77, palette: 'row4', tiles: [0x0e, 0x0f, 0x1e, 0x1f] },
    { from: 'streamed', sheet: 77, palette: 'row4', tiles: [0x0e, 0x0f, 0x1e, 0x1f] },
    { from: 'streamed', sheet: 88, palette: 'row4', tiles: [
      0x28, 0x29, 0x2a, 0x2b, 0x2c, 0x2d, 0x38, 0x39, 0x3a, 0x3b, 0x3c, 0x3d,
    ] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s77-0e', 0, 0, 16]],
    [['v88-28', 0, 0, 16]],
    [['v88-2a', 0, 0, 16, 'x']],
    [['v88-2c', 0, 0, 16, 'x']],
    [['v88-2c', 0, 0, 16]],
    [['v77-0e', 0, 0, 16]],
    [['v88-28', 0, 0, 16, 'x']],
    [['v88-2a', 0, 0, 16]],
    [['v77-0e', 0, 0, 16, 'x']],
  ],
  animations: [],
  screens: ['screen-466'],
};

export { SUPER_BOMB };
