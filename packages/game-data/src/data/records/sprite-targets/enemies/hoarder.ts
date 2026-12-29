/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const HOARDER: CharacterTargetSpec = {
  id: 'target-hoarder',
  name: 'Hoarder',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x17 },
  ],
  cells: [
    { from: 'sheet', sheet: 17, palette: 'row5', tiles: [0x26, 0x27, 0x28, 0x29, 0x36, 0x37, 0x38, 0x39] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 21, count: 7, at: 1 } },
  ],
  poses: [
    [['s17-28', 0, 0, 16]],
    [['s17-26', 0, 0, 16]],
    [['s17-26', 0, 0, 16, 'x']],
  ],
  animations: [
    [[1, 2], [0, 2], [2, 2], [0, 2]],
  ],
  screens: ['screen-028', 'screen-051', 'screen-052', 'screen-074'],
};

export { HOARDER };
