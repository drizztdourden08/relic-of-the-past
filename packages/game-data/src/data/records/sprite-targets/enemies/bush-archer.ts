/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const BUSH_ARCHER: CharacterTargetSpec = {
  id: 'target-bush-archer',
  name: 'Bush Archer',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x47 },
  ],
  cells: [
    { from: 'sheet', sheet: 72, palette: 'row5', tiles: [
      0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x08, 0x09, 0x0c, 0x0d, 0x0e, 0x0f, 0x12, 0x13, 0x14, 0x15, 0x16, 0x17, 0x18, 0x19,
      0x1c, 0x1d, 0x1e, 0x1f, 0x22, 0x23, 0x32, 0x33,
    ] },
    { from: 'sheet', sheet: 73, palette: 'row5', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15,
    ] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 21, count: 7, at: 1 } },
  ],
  poses: [
    [['s73-00', 0, -8, 16], ['s72-03', 4, 0, 16], ['s72-02', -4, 0, 16]],
    [['s73-02', 0, -8, 16], ['s72-0e', 0, 0, 16]],
    [['s73-00', 0, -8, 16], ['s72-0c', 4, 0, 16], ['s72-02', -4, 0, 16]],
    [['s73-02', 0, -8, 16, 'x'], ['s72-0e', 0, 0, 16, 'x']],
    [['s73-02', 0, -8, 16], ['s72-08', 0, 0, 16]],
    [['s73-04', 0, -8, 16], ['s72-06', 4, 0, 16], ['s72-22', -4, 0, 16]],
    [['s73-00', 0, 0, 16, 'x']],
    [['s73-02', 0, -8, 16, 'x'], ['s72-08', 0, 0, 16, 'x']],
    [['s73-04', 0, -8, 16], ['s72-06', 4, 0, 16], ['s72-05', -4, 0, 16]],
  ],
  animations: [],
  screens: ['screen-065', 'screen-073', 'screen-066', 'screen-074'],
};

export { BUSH_ARCHER };
