/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const ROYAL_GUARD: CharacterTargetSpec = {
  id: 'target-royal-guard',
  name: 'Royal Guard',
  kind: 'character',
  cast: [
    { by: 'scene', scene: 'credits', entry: 0 },
  ],
  cells: [
    { from: 'sheet', sheet: 53, palette: 'row3', tiles: [0x24, 0x25, 0x26, 0x27, 0x2a, 0x34, 0x35, 0x36, 0x37, 0x3a] },
  ],
  palettes: [
    { id: 'row3', row: 3, label: 'Row 3', followsGame: true, source: { table: 'spriteMain', first: 30, count: 15, at: 1 } },
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s53-2a', 1, 4, 8], ['s53-3a', 1, 12, 8], ['s53-26', 4, 0, 16], ['s53-24', 0, 9, 16], ['s53-24', 8, 9, 16, 'x']],
  ],
  animations: [],
  screens: [],
};

export { ROYAL_GUARD };
