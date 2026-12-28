/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const APPLE: CharacterTargetSpec = {
  id: 'target-apple',
  name: 'Apple',
  kind: 'object',
  cast: [
    { by: 'sprite', spriteType: 0xac },
  ],
  cells: [
    { from: 'common', palette: 'row1', tiles: [0xe5, 0xe6, 0xf5, 0xf6] },
  ],
  palettes: [
    { id: 'row1', row: 1, label: 'Row 1', followsGame: true, source: { table: 'spriteMain', first: 0, count: 15, at: 1 } },
  ],
  poses: [
    [['c-e5', 0, 0, 16]],
  ],
  animations: [],
  screens: ['screen-078', 'screen-062'],
};

export { APPLE };
