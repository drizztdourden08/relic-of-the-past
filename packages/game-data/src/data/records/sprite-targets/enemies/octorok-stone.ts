/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const OCTOROK_STONE: CharacterTargetSpec = {
  id: 'target-octorok-stone',
  name: 'Octorok\'s Stone',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x0c },
  ],
  cells: [
    { from: 'sheet', sheet: 12, palette: 'row6', tiles: [0x04, 0x05, 0x14, 0x15, 0x3c] },
    { from: 'sheet', sheet: 24, palette: 'row6', tiles: [0x04, 0x05, 0x14, 0x15, 0x3c] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 7, count: 7, at: 1 } },
  ],
  poses: [
    [['s12-04', 0, 0, 16]],
    [['s24-04', 0, 0, 16]],
    [['s12-3c', 20, 20, 8, 'xy'], ['s12-3c', -12, 20, 8, 'y'], ['s12-3c', 20, -12, 8, 'x'], ['s12-3c', -12, -12, 8]],
    [['s12-3c', 16, 16, 8, 'xy'], ['s12-3c', -8, 16, 8, 'y'], ['s12-3c', 16, -8, 8, 'x'], ['s12-3c', -8, -8, 8]],
    [['s12-3c', 22, 22, 8, 'xy'], ['s12-3c', -14, 22, 8, 'y'], ['s12-3c', 22, -14, 8, 'x'], ['s12-3c', -14, -14, 8]],
    [['s12-3c', 8, 8, 8, 'xy'], ['s12-3c', 0, 8, 8, 'y'], ['s12-3c', 8, 0, 8, 'x'], ['s12-3c', 0, 0, 8]],
    [['s24-3c', 16, 16, 8, 'xy'], ['s24-3c', -8, 16, 8, 'y'], ['s24-3c', 16, -8, 8, 'x'], ['s24-3c', -8, -8, 8]],
    [['s24-3c', 20, 20, 8, 'xy'], ['s24-3c', -12, 20, 8, 'y'], ['s24-3c', 20, -12, 8, 'x'], ['s24-3c', -12, -12, 8]],
    [['s24-3c', 22, 22, 8, 'xy'], ['s24-3c', -14, 22, 8, 'y'], ['s24-3c', 22, -14, 8, 'x'], ['s24-3c', -14, -14, 8]],
    [['s24-3c', 8, 8, 8, 'xy'], ['s24-3c', 0, 8, 8, 'y'], ['s24-3c', 8, 0, 8, 'x'], ['s24-3c', 0, 0, 8]],
    [['s12-3c', -490, 22, 8, 'xy'], ['s12-3c', -14, 22, 8, 'y'], ['s12-3c', -490, -14, 8, 'x'], ['s12-3c', -14, -14, 8]],
    [['s12-3c', -492, 20, 8, 'xy'], ['s12-3c', -12, 20, 8, 'y'], ['s12-3c', -492, -12, 8, 'x'], ['s12-3c', -12, -12, 8]],
    [['s24-3c', -492, 20, 8, 'xy'], ['s24-3c', -12, 20, 8, 'y'], ['s24-3c', -492, -12, 8, 'x'], ['s24-3c', -12, -12, 8]],
    [['s24-3c', -490, 22, 8, 'xy'], ['s24-3c', -14, 22, 8, 'y'], ['s24-3c', -490, -14, 8, 'x'], ['s24-3c', -14, -14, 8]],
  ],
  animations: [],
  screens: ['screen-079', 'screen-080', 'screen-311', 'screen-086', 'screen-092', 'screen-065', 'screen-088'],
};

export { OCTOROK_STONE };
