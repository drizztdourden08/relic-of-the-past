/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const ARMOS_KNIGHTS_SHADOW: CharacterTargetSpec = {
  id: 'target-armos-knights-shadow',
  name: 'Armos Knights\' Shadow',
  kind: 'object',
  partOf: ['target-armos-knights'],
  cast: [
    { by: 'sprite', spriteType: 0x53 },
  ],
  cells: [
    { from: 'sheet', sheet: 29, palette: 'row2', tiles: [0x24, 0x25, 0x34, 0x35] },
  ],
  palettes: [
    { id: 'row2', row: 2, label: 'Row 2', followsGame: true, everyRow: true, source: { table: 'spriteMain', first: 15, count: 15, at: 1 } },
  ],
  poses: [
    [['s29-24', -8, 12, 16], ['s29-24', 8, 12, 16, 'x']],
    [['s29-24', -6, 31, 16], ['s29-24', 6, 31, 16, 'x']],
    [['s29-24', -7, 26, 16], ['s29-24', 7, 26, 16, 'x']],
    [['s29-24', -4, 44, 16], ['s29-24', 4, 44, 16, 'x']],
    [['s29-24', -5, 40, 16], ['s29-24', 5, 40, 16, 'x']],
  ],
  animations: [
    [[1, 12], [2, 4], [0, 6], [2, 4]],
  ],
  screens: ['screen-333', 'screen-151'],
};

export { ARMOS_KNIGHTS_SHADOW };
