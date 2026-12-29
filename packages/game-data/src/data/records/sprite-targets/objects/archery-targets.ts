/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const ARCHERY_TARGETS: CharacterTargetSpec = {
  id: 'target-archery-targets',
  name: 'Archery Targets',
  kind: 'object',
  cast: [
    { by: 'sprite', spriteType: 0x65 },
  ],
  cells: [
    { from: 'sheet', sheet: 75, palette: 'row6', tiles: [0x04, 0x05, 0x14, 0x15, 0x24, 0x25, 0x34, 0x35] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 119, count: 7, at: 1 } },
  ],
  poses: [
    [['s75-24', 0, 3, 16]],
    [['s75-04', 0, -3, 16, 'x']],
    [['s75-04', 0, -3, 16]],
  ],
  animations: [
    [[2, 32], [1, 32]],
  ],
  screens: ['screen-469'],
};

export { ARCHERY_TARGETS };
