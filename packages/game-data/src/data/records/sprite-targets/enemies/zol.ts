/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const ZOL: CharacterTargetSpec = {
  id: 'target-zol',
  name: 'Zol',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x8f },
  ],
  cells: [
    { from: 'sheet', sheet: 32, palette: 'row5', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15, 0x20, 0x30,
    ] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 49, count: 7, at: 1 } },
  ],
  poses: [
    [['s32-02', 0, 0, 16]],
    [['s32-04', 0, 0, 16]],
    [['s32-02', 0, 0, 16, 'x']],
    [['s32-04', 0, 0, 16, 'x']],
    [['s32-20', 0, 8, 8], ['s32-30', 8, 8, 8]],
    [['s32-30', 0, 8, 8, 'x'], ['s32-20', 8, 8, 8, 'x']],
    [['s32-00', 0, 0, 16]],
  ],
  animations: [
    [[0, 8], [1, 8]],
    [[2, 8], [3, 8]],
    [[4, 16], [5, 16]],
  ],
  screens: [
    'screen-317', 'screen-328', 'screen-329', 'screen-335', 'screen-346', 'screen-347', 'screen-349', 'screen-358',
    'screen-359', 'screen-366', 'screen-389', 'screen-398',
  ],
};

export { ZOL };
