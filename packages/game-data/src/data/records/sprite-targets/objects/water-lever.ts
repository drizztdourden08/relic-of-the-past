/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const WATER_LEVER: CharacterTargetSpec = {
  id: 'target-water-lever',
  name: 'Water Lever',
  kind: 'object',
  cast: [
    { by: 'sprite', spriteType: 0x21 },
  ],
  cells: [
    { from: 'sheet', sheet: 83, palette: 'row0', tiles: [
      0x0a, 0x0b, 0x0c, 0x0d, 0x1a, 0x1b, 0x1c, 0x1d, 0x22, 0x2a, 0x2b, 0x31, 0x3a, 0x3b,
    ] },
  ],
  palettes: [
    { id: 'row0', row: 0, label: 'Row 0', followsGame: true, source: { table: 'dungeonBg', first: 90, count: 7, at: 9 } },
  ],
  poses: [
    [['s83-1c', 4, 20, 8], ['s83-1d', 4, 12, 8], ['s83-0a', 0, 0, 16]],
    [['s83-1c', 1, 19, 8], ['s83-1d', 1, 11, 8], ['s83-0a', 0, 0, 16]],
    [['s83-1c', 2, 19, 8], ['s83-1d', 2, 11, 8], ['s83-0a', 0, 0, 16]],
    [['s83-1c', 3, 20, 8], ['s83-1d', 3, 12, 8], ['s83-0a', 0, 0, 16]],
    [['s83-22', 4, 3, 8], ['s83-0c', -6, 4, 8], ['s83-0d', -4, 4, 8], ['s83-0a', 0, 0, 16]],
    [['s83-1d', 3, 12, 8], ['s83-1c', 3, 20, 8], ['s83-0a', 0, 0, 16]],
    [['s83-0c', -8, 4, 8], ['s83-0d', -4, 4, 8], ['s83-0a', 0, 0, 16]],
    [['s83-2a', -8, 8, 8], ['s83-2b', 0, 8, 8], ['s83-3a', -8, 16, 8], ['s83-3b', 0, 16, 8], ['s83-0a', 0, 0, 16]],
    [['s83-0c', -12, 4, 8], ['s83-0d', -4, 4, 8], ['s83-0a', 0, 0, 16]],
    [['s83-0c', -10, 4, 8], ['s83-0d', -4, 4, 8], ['s83-0a', 0, 0, 16]],
    [['s83-31', 4, 3, 8], ['s83-0c', -6, 4, 8], ['s83-0d', -4, 4, 8], ['s83-0a', 0, 0, 16]],
  ],
  animations: [
    [[1, 4], [2, 4], [3, 4], [0, 4]],
  ],
  screens: ['screen-347', 'screen-349', 'screen-389'],
};

export { WATER_LEVER };
