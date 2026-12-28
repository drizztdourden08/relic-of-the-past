/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const MAZE_MAN: CharacterTargetSpec = {
  id: 'target-maze-man',
  name: 'Maze Race Man',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x30 },
  ],
  cells: [
    { from: 'sheet', sheet: 79, palette: 'row4', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x10, 0x11, 0x12, 0x13, 0x20, 0x21, 0x30, 0x31,
    ] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s79-00', 0, -10, 16], ['s79-20', 0, 0, 16]],
    [['s79-02', 0, -10, 16], ['s79-20', 0, 0, 16]],
  ],
  animations: [],
  screens: ['screen-033'],
};

export { MAZE_MAN };
