/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const BUNNY_BEAM: CharacterTargetSpec = {
  id: 'target-bunny-beam',
  name: 'Bunny Beam',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0xd1 },
  ],
  cells: [
    { from: 'common', palette: 'row1', tiles: [0x91, 0xd7] },
  ],
  palettes: [
    { id: 'row1', row: 1, label: 'Row 1', followsGame: true, source: { table: 'spriteMain', first: 0, count: 15, at: 1 } },
  ],
  poses: [
    [['c-d7', 4, 2, 8], ['c-d7', 3, -3, 8], ['c-d7', 9, 1, 8], ['c-d7', -1, 3, 8], ['c-d7', 5, 7, 8]],
    [['c-91', 4, 2, 8], ['c-91', 5, -3, 8], ['c-91', -1, 1, 8], ['c-91', 9, 3, 8], ['c-91', 3, 7, 8]],
    [['c-d7', 4, 2, 8], ['c-d7', 1, -3, 8], ['c-d7', 9, -1, 8], ['c-d7', -1, 5, 8], ['c-d7', 7, 7, 8]],
    [['c-91', 4, 2, 8], ['c-91', 0, -2, 8], ['c-91', 8, -2, 8], ['c-91', 0, 6, 8], ['c-91', 8, 6, 8]],
    [['c-d7', 4, 2, 8], ['c-d7', 4, -3, 8], ['c-d7', -1, 2, 8], ['c-d7', 9, 2, 8], ['c-d7', 4, 7, 8]],
    [['c-91', 4, 2, 8], ['c-91', 7, -3, 8], ['c-91', -1, -1, 8], ['c-91', 9, 5, 8], ['c-91', 1, 7, 8]],
  ],
  animations: [
    [[3, 2], [5, 2], [1, 2], [4, 2], [0, 2], [2, 2]],
  ],
  screens: [
    'screen-326', 'screen-336', 'screen-338', 'screen-355', 'screen-357', 'screen-359', 'screen-361', 'screen-372',
    'screen-386', 'screen-397', 'screen-398', 'screen-400',
  ],
};

export { BUNNY_BEAM };
