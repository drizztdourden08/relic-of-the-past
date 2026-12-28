/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const GIBDO: CharacterTargetSpec = {
  id: 'target-gibdo',
  name: 'Gibdo',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x8b },
  ],
  cells: [
    { from: 'sheet', sheet: 35, palette: 'row6', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x08, 0x09, 0x0a, 0x0b, 0x0c, 0x0d, 0x0e, 0x0f, 0x10, 0x11, 0x12, 0x13,
      0x14, 0x15, 0x16, 0x17, 0x18, 0x19, 0x1a, 0x1b, 0x1c, 0x1d, 0x1e, 0x1f, 0x20, 0x21, 0x22, 0x23, 0x24, 0x25, 0x30, 0x31,
      0x32, 0x33, 0x34, 0x35,
    ] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 77, count: 7, at: 1 } },
  ],
  poses: [
    [['s35-02', 0, -8, 16, 'x'], ['s35-0e', 0, 1, 16, 'x']],
    [['s35-04', 0, -9, 16], ['s35-20', 0, 0, 16]],
    [['s35-02', 0, -8, 16], ['s35-0e', 0, 0, 16]],
    [['s35-00', 0, -9, 16], ['s35-0a', 0, 0, 16]],
    [['s35-04', 0, -8, 16], ['s35-20', 0, 1, 16, 'x']],
    [['s35-02', 0, -9, 16], ['s35-0c', 0, 0, 16]],
    [['s35-02', 0, -9, 16, 'x'], ['s35-0c', 0, 0, 16, 'x']],
    [['s35-00', 0, -8, 16], ['s35-0a', 0, 1, 16, 'x']],
    [['s35-08', 0, -9, 16, 'x'], ['s35-24', 0, 0, 16, 'x']],
    [['s35-06', 0, -9, 16, 'x'], ['s35-22', 0, 0, 16, 'x']],
    [['s35-06', 0, -9, 16], ['s35-22', 0, 0, 16]],
  ],
  animations: [
    [[5, 15], [2, 15]],
    [[1, 15], [4, 15]],
    [[6, 15], [0, 15]],
    [[3, 15], [7, 15]],
    [[0, 23], [8, 8]],
  ],
  screens: ['screen-351', 'screen-361', 'screen-370', 'screen-372', 'screen-383', 'screen-397', 'screen-409'],
};

export { GIBDO };
