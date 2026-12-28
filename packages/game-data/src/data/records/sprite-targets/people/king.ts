/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const KING: CharacterTargetSpec = {
  id: 'target-king',
  name: 'King of Hyrule',
  kind: 'character',
  cast: [
    { by: 'scene', scene: 'credits', entry: 0 },
  ],
  cells: [
    { from: 'sheet', sheet: 53, palette: 'row5', tiles: [0x0e, 0x0f, 0x1e, 0x1f, 0x2b, 0x2e, 0x2f, 0x3b, 0x3e, 0x3f] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 21, count: 7, at: 1 } },
  ],
  poses: [
    [
      ['s53-2b', 0, 17, 8], ['s53-3b', 0, 25, 8], ['s53-0e', 3, 0, 16], ['s53-0e', 19, 0, 16, 'x'], ['s53-2e', 3, 16, 16],
      ['s53-2e', 19, 16, 16, 'x'],
    ],
  ],
  animations: [],
  screens: [],
};

export { KING };
