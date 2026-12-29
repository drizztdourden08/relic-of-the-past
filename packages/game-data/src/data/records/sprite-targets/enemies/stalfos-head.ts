/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const STALFOS_HEAD: CharacterTargetSpec = {
  id: 'target-stalfos-head',
  name: 'Stalfos Head',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x02 },
  ],
  cells: [
    { from: 'sheet', sheet: 31, palette: 'row5', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15,
    ] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 70, count: 7, at: 1 } },
  ],
  poses: [
    [['s31-02', 0, 0, 16]],
    [['s31-00', 0, 0, 16]],
    [['s31-04', 0, 0, 16]],
    [['s31-02', 0, 0, 16, 'x']],
  ],
  animations: [
    [[1, 8], [0, 8], [2, 8], [3, 8]],
  ],
  screens: ['screen-321'],
};

export { STALFOS_HEAD };
