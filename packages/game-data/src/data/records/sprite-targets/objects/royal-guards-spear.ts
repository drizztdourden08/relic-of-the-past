/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const ROYAL_GUARDS_SPEAR: CharacterTargetSpec = {
  id: 'target-royal-guards-spear',
  name: 'Royal Guard\'s Spear',
  kind: 'object',
  partOf: ['target-royal-guard'],
  cast: [
    { by: 'scene', scene: 'credits', entry: 0 },
  ],
  cells: [
    { from: 'sheet', sheet: 53, palette: 'row3', tiles: [0x2a, 0x3a] },
  ],
  palettes: [
    { id: 'row3', row: 3, label: 'Row 3', followsGame: true, source: { table: 'spriteMain', first: 30, count: 15, at: 1 } },
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s53-2a', 0, 0, 8], ['s53-3a', 0, 8, 8]],
  ],
  animations: [],
  screens: [],
};

export { ROYAL_GUARDS_SPEAR };
