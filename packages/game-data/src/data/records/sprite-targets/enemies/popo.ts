/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const POPO: CharacterTargetSpec = {
  id: 'target-popo',
  name: 'Popo',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x4e },
    { by: 'sprite', spriteType: 0x4f },
  ],
  cells: [
    { from: 'sheet', sheet: 44, palette: 'row4', tiles: [0x00, 0x01, 0x02, 0x03, 0x10, 0x11, 0x12, 0x13] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s44-00', 0, 0, 16]],
    [['s44-02', 0, 0, 16]],
    [['s44-00', 0, 0, 16, 'x']],
    [['s44-02', 0, 0, 16, 'x']],
  ],
  animations: [
    [[0, 8], [1, 8], [2, 8], [3, 8]],
  ],
  screens: [
    'screen-121', 'screen-141', 'screen-424', 'screen-147', 'screen-445', 'screen-154', 'screen-138', 'screen-145',
    'screen-149', 'screen-152',
  ],
};

export { POPO };
