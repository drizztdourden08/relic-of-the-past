/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const DARK_KEESE: CharacterTargetSpec = {
  id: 'target-dark-keese',
  name: 'Dark World Keese',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x6f },
  ],
  cells: [
    { from: 'sheet', sheet: 36, palette: 'row4', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15,
    ] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s36-04', 0, 0, 16]],
    [['s36-02', 0, 0, 16]],
    [['s36-00', 0, 0, 16]],
  ],
  animations: [
    [[2, 4], [1, 4]],
  ],
  screens: ['screen-379', 'screen-146', 'screen-153'],
};

export { DARK_KEESE };
