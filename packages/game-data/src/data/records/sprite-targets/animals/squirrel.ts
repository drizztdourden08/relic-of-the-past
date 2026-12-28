/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const SQUIRREL: CharacterTargetSpec = {
  id: 'target-squirrel',
  name: 'Squirrel',
  kind: 'animal',
  cast: [
    { by: 'sprite', spriteType: 0x5a },
    { by: 'scene', scene: 'credits', entry: 15 },
  ],
  cells: [
    { from: 'sheet', sheet: 17, palette: 'row6', tiles: [0x05, 0x06, 0x15, 0x16] },
    { from: 'sheet', sheet: 53, palette: 'row6', tiles: [0x0a, 0x0b, 0x0c, 0x0d, 0x1a, 0x1b, 0x1c, 0x1d] },
    { from: 'sheet', sheet: 54, palette: 'row6', tiles: [0x05, 0x06, 0x15, 0x16, 0x21, 0x22, 0x31, 0x32] },
    { from: 'streamed', sheet: 17, palette: 'row6', tiles: [0x05, 0x06, 0x15, 0x16] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 84, count: 7, at: 1 } },
  ],
  poses: [
    [['s54-21', 0, 0, 16]],
    [['s54-21', 0, 0, 16, 'x']],
    [['s54-05', 0, 0, 16]],
    [['s54-05', 0, 0, 16, 'x']],
    [['s53-0c', 0, 0, 16]],
    [['s53-0c', 0, 0, 16, 'x']],
    [['s53-0a', 0, 0, 16]],
    [['s53-0a', 0, 0, 16, 'x']],
    [['v17-05', 0, 0, 16]],
    [['v17-05', 0, 0, 16, 'x']],
    [['s17-05', 0, 0, 16]],
    [['s54-05', 0, 0, 8], ['s54-06', 8, 0, 8], ['v17-15', 0, 8, 8], ['v17-16', 8, 8, 8]],
    [['s17-05', 0, 0, 16, 'x']],
    [['s54-05', 8, 0, 8, 'x'], ['s54-06', 0, 0, 8, 'x'], ['v17-15', 8, 8, 8, 'x'], ['v17-16', 0, 8, 8, 'x']],
  ],
  animations: [
    [[2, 6], [0, 12]],
    [[3, 6], [1, 12]],
  ],
  screens: ['screen-036'],
};

export { SQUIRREL };
