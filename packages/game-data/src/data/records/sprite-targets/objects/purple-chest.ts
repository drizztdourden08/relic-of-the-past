/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const PURPLE_CHEST: CharacterTargetSpec = {
  id: 'target-purple-chest',
  name: 'Purple Chest',
  kind: 'object',
  cast: [
    { by: 'sprite', spriteType: 0xb4 },
    { by: 'follower', follower: 12 },
  ],
  cells: [
    { from: 'sheet', sheet: 21, palette: 'row4', tiles: [0x2e, 0x2f, 0x3e, 0x3f] },
    { from: 'streamed', sheet: 21, palette: 'row4', tiles: [0x2e, 0x2f, 0x3e, 0x3f] },
    { from: 'streamed', sheet: 88, palette: 'row4', tiles: [0x0a, 0x0b, 0x1a, 0x1b] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s21-2e', 0, 0, 16]],
    [['v21-2e', 0, 0, 16]],
    [['v88-0a', 0, 0, 16, 'x']],
    [['v21-2e', 0, 0, 16, 'x']],
    [['v88-0a', 0, 0, 16]],
  ],
  animations: [
    [[4, 6], [2, 8]],
    [[1, 120], [3, 91]],
  ],
  screens: ['screen-273'],
};

export { PURPLE_CHEST };
