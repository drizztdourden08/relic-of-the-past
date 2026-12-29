/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const KEESE: CharacterTargetSpec = {
  id: 'target-keese',
  name: 'Keese',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x6f },
  ],
  cells: [
    { from: 'sheet', sheet: 28, palette: 'row4', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15,
    ] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s28-04', 0, 0, 16]],
    [['s28-00', 0, 0, 16]],
    [['s28-02', 0, 0, 16]],
  ],
  animations: [
    [[1, 4], [2, 4]],
  ],
  screens: [
    'screen-102', 'screen-107', 'screen-112', 'screen-192', 'screen-193', 'screen-191', 'screen-490', 'screen-190',
    'screen-489',
  ],
};

export { KEESE };
