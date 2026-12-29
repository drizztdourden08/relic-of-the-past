/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const DIGGING_MAN: CharacterTargetSpec = {
  id: 'target-digging-man',
  name: 'Digging Game Man',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0xd5 },
  ],
  cells: [
    { from: 'sheet', sheet: 42, palette: 'row5', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15,
    ] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 35, count: 7, at: 1 } },
  ],
  poses: [
    [['s42-00', 0, -8, 16], ['s42-02', 0, 0, 16]],
    [['s42-00', -1, -7, 16], ['s42-04', -1, 0, 16]],
  ],
  animations: [
    [[0, 5], [1, 5]],
  ],
  screens: ['screen-249'],
};

export { DIGGING_MAN };
