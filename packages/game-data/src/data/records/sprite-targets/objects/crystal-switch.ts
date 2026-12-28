/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const CRYSTAL_SWITCH: CharacterTargetSpec = {
  id: 'target-crystal-switch',
  name: 'Crystal Switch',
  kind: 'object',
  cast: [
    { by: 'sprite', spriteType: 0x1e },
  ],
  cells: [
    { from: 'sheet', sheet: 82, palette: 'row1', tiles: [0x24, 0x25, 0x34, 0x35] },
    { from: 'sheet', sheet: 83, palette: 'row1', tiles: [0x24, 0x25, 0x34, 0x35] },
  ],
  palettes: [
    { id: 'row1', row: 1, label: 'Row 1', followsGame: true, source: { table: 'spriteMain', first: 0, count: 15, at: 1 } },
    { id: 'row2', row: 2, label: 'Row 2', followsGame: true, source: { table: 'spriteMain', first: 15, count: 15, at: 1 } },
  ],
  poses: [
    [['s82-24', 0, 0, 16]],
    [['s83-24', 0, 0, 16]],
  ],
  animations: [],
  screens: [
    'screen-322', 'screen-317', 'screen-326', 'screen-332', 'screen-335', 'screen-343', 'screen-344', 'screen-111',
    'screen-347', 'screen-355', 'screen-356', 'screen-374',
  ],
};

export { CRYSTAL_SWITCH };
