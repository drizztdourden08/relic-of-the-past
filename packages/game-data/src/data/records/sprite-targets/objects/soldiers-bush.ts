/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const SOLDIERS_BUSH: CharacterTargetSpec = {
  id: 'target-soldiers-bush',
  name: 'Soldiers\' Bush',
  kind: 'object',
  partOf: ['target-bush-archer', 'target-bush-javelin-soldier'],
  cast: [
    { by: 'sprite', spriteType: 0x47 },
    { by: 'sprite', spriteType: 0x49 },
  ],
  cells: [
    { from: 'sheet', sheet: 70, palette: 'row1', tiles: [0x20, 0x21, 0x30, 0x31] },
    { from: 'sheet', sheet: 72, palette: 'row1', tiles: [0x20, 0x21, 0x30, 0x31] },
  ],
  palettes: [
    { id: 'row1', row: 1, label: 'Row 1', followsGame: true, source: { table: 'spriteMain', first: 0, count: 15, at: 1 } },
    { id: 'row3', row: 3, label: 'Row 3', followsGame: true, source: { table: 'spriteMain', first: 30, count: 15, at: 1 } },
    {
      id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 21, count: 7, at: 1 },
      more: [{ table: 'sword', first: 3, count: 3, at: 9 }, { table: 'shield', first: 4, count: 4, at: 12 }],
    },
  ],
  poses: [
    [['s72-20', 0, 8, 16]],
    [['s72-20', 0, 8, 16, 'x']],
    [['s70-20', 0, 8, 16]],
    [['s70-20', 0, 8, 16, 'x']],
  ],
  animations: [
    [[0, 4], [1, 4]],
    [[2, 4], [3, 4]],
  ],
  screens: ['screen-065', 'screen-062', 'screen-073', 'screen-066', 'screen-074'],
};

export { SOLDIERS_BUSH };
