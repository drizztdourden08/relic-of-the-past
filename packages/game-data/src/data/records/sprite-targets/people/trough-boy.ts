/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const TROUGH_BOY: CharacterTargetSpec = {
  id: 'target-trough-boy',
  name: 'Boy by the Trough',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x3c },
    { by: 'scene', scene: 'credits', entry: 2 },
  ],
  cells: [
    { from: 'sheet', sheet: 52, palette: 'row5', tiles: [0x0e, 0x0f, 0x1e, 0x1f] },
    { from: 'sheet', sheet: 74, palette: 'row4', tiles: [0x00, 0x01, 0x02, 0x03, 0x10, 0x11, 0x12, 0x13] },
    { from: 'sheet', sheet: 74, palette: 'row5', tiles: [0x2a, 0x2b, 0x3a, 0x3b] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 21, count: 7, at: 1 } },
  ],
  poses: [
    [['s74-02', 0, -8, 16], ['s74-2a', 0, 0, 16]],
    [['s74-00', 0, -8, 16], ['s74-2a', 0, 0, 16]],
    [['s74-00', 0, -8, 16, 'x'], ['s74-2a', 0, 0, 16]],
    [['s74-00', 0, 0, 16, 'x'], ['s52-0e', 0, 7, 16]],
    [['s74-00', 0, 0, 16], ['s52-0e', 0, 7, 16]],
    [['s74-02', 0, 0, 16], ['s52-0e', 0, 7, 16]],
  ],
  animations: [
    [[2, 64], [0, 96]],
  ],
  screens: ['screen-031'],
};

export { TROUGH_BOY };
