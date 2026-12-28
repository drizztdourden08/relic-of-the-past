/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const LANDMINE: CharacterTargetSpec = {
  id: 'target-landmine',
  name: 'Land Mine',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0xd4 },
  ],
  cells: [
    { from: 'streamed', sheet: 1, high: true, palette: 'row2', tiles: [0x30] },
  ],
  palettes: [
    { id: 'row2', row: 2, label: 'Row 2', followsGame: true, source: { table: 'spriteMain', first: 15, count: 15, at: 1 } },
  ],
  poses: [
    [['h1-30', 0, 4, 8], ['h1-30', 8, 4, 8, 'x']],
  ],
  animations: [],
  screens: ['screen-034', 'screen-057'],
};

export { LANDMINE };
