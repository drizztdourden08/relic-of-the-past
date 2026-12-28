/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const FAIRY: CharacterTargetSpec = {
  id: 'target-fairy',
  name: 'Fairy',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0xe3 },
    { by: 'scene', scene: 'credits', entry: 10 },
  ],
  cells: [
    { from: 'common', palette: 'row4', tiles: [0xea, 0xeb, 0xec, 0xed, 0xfa, 0xfb, 0xfc, 0xfd] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['c-ea', 0, 0, 16]],
    [['c-ec', 0, 0, 16]],
    [['c-ea', 0, 0, 16, 'x']],
    [['c-ec', 0, 0, 16, 'x']],
  ],
  animations: [
    [[0, 8], [1, 8]],
    [[2, 8], [3, 8]],
  ],
  screens: [
    'screen-333', 'screen-344', 'screen-458', 'screen-367', 'screen-375', 'screen-136', 'screen-140', 'screen-142',
    'screen-428', 'screen-226', 'screen-180', 'screen-194',
  ],
};

export { FAIRY };
