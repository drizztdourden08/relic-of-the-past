/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const CASTLE_GUARD: CharacterTargetSpec = {
  id: 'target-castle-guard',
  name: 'Castle Guard',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x3f },
  ],
  cells: [
    { from: 'sheet', sheet: 73, palette: 'row6', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x0e, 0x0f, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15, 0x16, 0x17, 0x1e, 0x1f,
      0x24, 0x25, 0x34, 0x35,
    ] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 70, count: 7, at: 1 } },
  ],
  poses: [
    [['s73-02', 0, -9, 16, 'x'], ['s73-0e', 0, 0, 16, 'x']],
    [['s73-00', 0, -10, 16], ['s73-06', 4, 0, 16, 'x']],
    [['s73-04', 0, -9, 16], ['s73-24', 4, 0, 16, 'x'], ['s73-24', -4, 0, 16]],
    [['s73-02', 0, -9, 16], ['s73-0e', 0, 0, 16]],
  ],
  animations: [
    [[1, 120], [0, 120]],
    [[0, 120], [2, 120]],
    [[3, 96], [2, 32]],
  ],
  screens: ['screen-062', 'screen-064', 'screen-072'],
};

export { CASTLE_GUARD };
