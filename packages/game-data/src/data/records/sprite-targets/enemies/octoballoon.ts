/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const OCTOBALLOON: CharacterTargetSpec = {
  id: 'target-octoballoon',
  name: 'Octoballoon',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x0f },
  ],
  cells: [
    { from: 'sheet', sheet: 12, palette: 'row6', tiles: [0x06, 0x07, 0x0c, 0x0d, 0x16, 0x17, 0x1c, 0x1d, 0x2c, 0x2d] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 7, count: 7, at: 1 } },
  ],
  poses: [
    [['s12-1c', 4, 4, 16, 'x'], ['s12-1c', -4, 4, 16], ['s12-0c', 4, -4, 16, 'x'], ['s12-0c', -4, -4, 16]],
    [['s12-06', 4, 4, 16, 'xy'], ['s12-06', -4, 4, 16, 'y'], ['s12-06', 4, -4, 16, 'x'], ['s12-06', -4, -4, 16]],
    [['s12-06', 8, 8, 16, 'xy'], ['s12-06', -8, 8, 16, 'y'], ['s12-06', 8, -8, 16, 'x'], ['s12-06', -8, -8, 16]],
  ],
  animations: [],
  screens: ['screen-098'],
};

export { OCTOBALLOON };
