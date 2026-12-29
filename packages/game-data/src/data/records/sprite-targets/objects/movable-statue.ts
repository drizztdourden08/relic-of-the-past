/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const MOVABLE_STATUE: CharacterTargetSpec = {
  id: 'target-movable-statue',
  name: 'Movable Statue',
  kind: 'object',
  cast: [
    { by: 'sprite', spriteType: 0x1c },
  ],
  cells: [
    { from: 'sheet', sheet: 82, palette: 'row6', tiles: [0x00, 0x01, 0x02, 0x10, 0x11] },
    { from: 'sheet', sheet: 83, palette: 'row6', tiles: [0x00, 0x01, 0x02, 0x10, 0x11] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteMisc', first: 70, count: 7, at: 9 } },
  ],
  poses: [
    [['s82-02', 0, -8, 8], ['s82-02', 8, -8, 8, 'x'], ['s82-00', 0, 0, 16]],
    [['s83-02', 0, -8, 8], ['s83-02', 8, -8, 8, 'x'], ['s83-00', 0, 0, 16]],
  ],
  animations: [],
  screens: ['screen-331', 'screen-340', 'screen-344', 'screen-362', 'screen-370', 'screen-385', 'screen-390', 'screen-443'],
};

export { MOVABLE_STATUE };
