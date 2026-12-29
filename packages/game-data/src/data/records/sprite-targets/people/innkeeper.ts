/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const INNKEEPER: CharacterTargetSpec = {
  id: 'target-innkeeper',
  name: 'Innkeeper',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x35 },
    { by: 'scene', scene: 'credits', entry: 12 },
  ],
  cells: [
    { from: 'sheet', sheet: 52, palette: 'row3', tiles: [0x26, 0x37] },
    { from: 'sheet', sheet: 80, palette: 'row3', tiles: [0x04, 0x05, 0x0a, 0x0b, 0x14, 0x15, 0x1a, 0x1b] },
  ],
  palettes: [
    { id: 'row3', row: 3, label: 'Row 3', followsGame: true, source: { table: 'spriteMain', first: 30, count: 15, at: 1 } },
  ],
  poses: [
    [['s80-04', 0, -8, 16], ['s80-0a', 0, 0, 16]],
    [['s52-26', 0, 8, 8], ['s80-04', 3, 0, 16], ['s80-0a', 3, 8, 16, 'x']],
    [['s52-37', 0, 8, 8], ['s80-04', 3, 0, 16], ['s80-0a', 3, 8, 16, 'x']],
  ],
  animations: [],
  screens: ['screen-202'],
};

export { INNKEEPER };
